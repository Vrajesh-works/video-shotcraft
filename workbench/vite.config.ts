import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync, cpSync } from "node:fs";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { defineConfig, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import type { ExportError } from "./src/export-errors";

// @proj = external film project source (linked on this machine through the workbench/proj symlink, not committed; scripts/open.mjs creates the link).
// When nothing is linked it falls back to the proj-stub implementation: the project still builds and runs, and the Media tab shows a hint on how to connect one.
// @demos = the repo demos/ folder (through the relative symlink demosrc, committed): the demo source of every shot card is used directly as the motion library.
// preserveSymlinks makes both resolve by virtual path, so their bare 'react'/'remotion' imports
// land in this project node_modules (avoiding two instances); src/proj.d.ts keeps tsc from checking the external source.
const root = fileURLToPath(new URL(".", import.meta.url));
// A linked project without a src/workbench.ts manifest also falls back to the stub (the workbench imports only the single module @proj/workbench)
const proj = existsSync(path.join(root, "proj", "workbench.ts")) ? "proj" : "proj-stub";

/** Film export: the dev server starts the Remotion CLI to render,
 *  the frontend POSTs the project JSON to /api/export and polls GET /api/export/:id for progress. */
type ExportJob = {
  status: "running" | "done" | "error";
  progress: number; // 0..1
  output: string; // output path relative to workbench
  lastLine: string;
  logTail: string[];
  error?: ExportError;
};

const renderExportPlugin = (): Plugin => {
  const jobs = new Map<string, ExportJob>();
  const stripAnsi = (s: string) => s.replace(/\x1b\[[0-9;]*[A-Za-z]/g, "");

  return {
    name: "wb-render-export",
    configureServer(server) {
      // Delete the props file as soon as each job ends (success / failure / synchronous failure); leftovers from earlier runs are cleaned at startup
      const exportsDir = path.join(root, "exports");
      if (existsSync(exportsDir)) {
        for (const f of readdirSync(exportsDir)) {
          if (/^\.props-[a-z0-9]+\.json$/.test(f)) rmSync(path.join(exportsDir, f), { force: true });
        }
      }
      server.middlewares.use("/api/export", (req, res) => {
        const send = (code: number, body: unknown) => {
          res.statusCode = code;
          res.setHeader("Content-Type", "application/json");
          res.end(JSON.stringify(body));
        };
        const sub = (req.url ?? "/").split("?")[0];

        // POST /api/export: submit a render
        if (req.method === "POST" && (sub === "/" || sub === "")) {
          if ([...jobs.values()].some((j) => j.status === "running")) {
            send(409, { error: { code: "alreadyRunning" } satisfies ExportError });
            return;
          }
          let raw = "";
          req.on("data", (c) => (raw += c));
          req.on("end", () => {
            let project: { name?: string };
            try {
              project = JSON.parse(raw).project;
              if (!project) throw new Error("no project");
            } catch {
              send(400, { error: { code: "invalidProject" } satisfies ExportError });
              return;
            }
            const id = Date.now().toString(36);
            const outDir = path.join(root, "exports");
            mkdirSync(outDir, { recursive: true });
            const stamp = new Date().toISOString().slice(0, 19).replace(/[:T]/g, "-");
            const safeName =
              (project.name ?? "project").replace(/[^\p{L}\p{N}_·-]+/gu, "_").slice(0, 40) || "project";
            const output = `exports/${safeName}-${stamp}.mp4`;
            const propsFile = path.join(outDir, `.props-${id}.json`);
            writeFileSync(propsFile, JSON.stringify({ project, renderExact: true }));
            const dropProps = () => rmSync(propsFile, { force: true });

            const job: ExportJob = {
              status: "running",
              progress: 0,
              output,
              lastLine: "",
              logTail: [],
            };
            jobs.set(id, job);

            const onChunk = (buf: Buffer) => {
              const lines = stripAnsi(buf.toString()).split(/[\r\n]+/).filter((l) => l.trim());
              for (const line of lines) {
                job.lastLine = line.trim();
                job.logTail = [...job.logTail, line.trim()].slice(-40);
                // Remotion CLI progress looks like "Rendered 123/5544"; take the last a/b
                const m = [...line.matchAll(/(\d+)\/(\d+)/g)].pop();
                if (m && Number(m[2]) > 0) job.progress = Number(m[1]) / Number(m[2]);
              }
            };

            // The Remotion static server refuses to serve symlinks by default (an lstat that finds a symlink is always a 404),
            // and public/ is full of symlinks to the film project / repo media library, so before rendering dereference and sync it into
            // a real directory and point --public-dir at it.
            const renderPublic = path.join(root, ".render-public");
            // Windows has no rsync: use fs.cpSync for the same "dereferencing sync" (dereference expands symlinks)
            const syncErr = (() => {
              try {
                rmSync(renderPublic, { recursive: true, force: true });
                mkdirSync(renderPublic, { recursive: true });
                cpSync(path.join(root, "public"), renderPublic, {
                  recursive: true,
                  dereference: true,
                  // An explicit filter keeps cpSync on its JS path, which reports broken symlinks instead of skipping them silently
                  filter: () => true,
                });
                return null;
              } catch (e) {
                return e instanceof Error ? e.message : String(e);
              }
            })();
            if (syncErr) {
              dropProps();
              job.status = "error";
              job.lastLine = syncErr;
              job.error = { code: "syncFailed", details: syncErr };
              send(500, { error: job.error });
              return;
            }
            {
              // On Windows .bin/remotion is a shell script and spawning it directly gives ENOENT;
              // go through node plus the JS entry of the CLI, which is reliable across platforms.
              const cliEntry = path.join(root, "node_modules", "@remotion", "cli", "remotion-cli.js");
              const child = spawn(
                process.execPath,
                [
                  cliEntry,
                  "render",
                  "src/remotion/index.ts",
                  "Main",
                  output,
                  `--props=${propsFile}`,
                  `--public-dir=${renderPublic}`,
                ],
                { cwd: root },
              );
              child.on("error", (e: Error) => {
                dropProps();
                job.status = "error";
                job.lastLine = e.message;
                job.error = { code: "spawnFailed", details: e.message };
              });
              child.stdout.on("data", onChunk);
              child.stderr.on("data", onChunk);
              child.on("close", (code) => {
                dropProps(); // the Remotion CLI has already read the props at startup, so they are not needed after success or failure
                if (job.error?.code === "spawnFailed") return;
                job.status = code === 0 ? "done" : "error";
                if (code === 0) job.progress = 1;
                else {
                  // Put the most informative error line in the UI (lastLine is often the tail of a stack trace)
                  const err = job.logTail.find((l) => l.includes("Error"));
                  if (err) job.lastLine = err;
                  job.error = { code: "renderFailed", details: job.lastLine || undefined };
                }
              });
            }
            send(200, { id });
          });
          return;
        }

        // GET /api/export/:id: query progress
        const m = sub.match(/^\/([a-z0-9]+)(\/reveal)?$/);
        const job = m ? jobs.get(m[1]) : undefined;
        if (!job) {
          send(404, { error: { code: "notFound" } satisfies ExportError });
          return;
        }
        // POST /api/export/:id/reveal: show the film in Finder
        if (req.method === "POST" && m![2]) {
          if (process.platform === "darwin") spawn("open", ["-R", path.join(root, job.output)]);
          send(200, { ok: true });
          return;
        }
        send(200, job);
      });
    },
  };
};

export default defineConfig({
  plugins: [react(), renderExportPlugin()],
  // 5198: fixed port (strict) so the URL printed by open.mjs is always valid
  server: { port: 5198, strictPort: true },
  resolve: {
    preserveSymlinks: true,
    alias: { "@proj": path.join(root, proj), "@demos": path.join(root, "demosrc") },
  },
  // External project / demo source arrives through symlinks, so dependency pre-bundling must recognise their bare imports
  optimizeDeps: { include: ["react", "react-dom", "remotion", "@remotion/motion-blur"] },
});
