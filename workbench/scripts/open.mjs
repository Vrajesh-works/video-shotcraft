#!/usr/bin/env node
// One-step open of the workbench after delivery: link the film project -> generate indexes -> start the dev server -> open the browser and import automatically.
//
//   node scripts/open.mjs <film project dir> [--port 5198] [--no-open] [--no-import]
//   node scripts/open.mjs                # no directory given: reuse the project linked last time
//
// Film project dir = the level that holds package.json / remotion.config.ts, with the source in <dir>/src (or <dir>/remotion/src).
// The project must provide a src/workbench.ts manifest (structure in references/workbench.md) for split-and-import to work; without a manifest it still opens,
// but the Media tab has no "Import film" button.
// The links and the Windows file-copy fallback are machine-local products and are not committed.
//
// dev server management: the server this script starts records its pid in .dev.pid. The @proj alias is fixed when the vite config loads,
// so "a project dir was given = relink" must restart the server, and only a process whose identity was verified as ours is restarted; when the port is held by another
// server (for example a manual npm run dev) it fails with an error instead of pretending "just refresh".
import { spawn, spawnSync } from "node:child_process";
import {
  existsSync, lstatSync, openSync, readFileSync, readdirSync, readlinkSync, unlinkSync, writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { linkDir } from "./link.mjs";
import { syncProjectPublic } from "./public-assets.mjs";

const wb = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const flag = (k) => args.includes(`--${k}`);
const opt = (k, d) => { const i = args.indexOf(`--${k}`); return i >= 0 ? args[i + 1] : d; };
const PORT = Number(opt("port", "5198"));
const positional = args.filter((a, i) => !a.startsWith("--") && !(i > 0 && args[i - 1] === "--port"));

const isLink = (p) => { try { return lstatSync(p).isSymbolicLink(); } catch { return false; } };
const rmLink = (p) => { if (isLink(p)) unlinkSync(p); };
const log = (s) => console.log(`[workbench] ${s}`);
const die = (s, code = 1) => { console.error(`[workbench] ${s}`); process.exit(code); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// -- 1. Locate the film project --
const relink = !!positional[0];
let projectDir = relink ? resolve(positional[0]) : null;
const projLink = join(wb, "proj");
if (!relink) {
  if (!isLink(projLink)) die("Usage: node scripts/open.mjs <film project dir> (a directory is required the first time)", 2);
  projectDir = dirname(resolve(wb, readlinkSync(projLink)));
  if (existsSync(join(projectDir, "..", "package.json")) && !existsSync(join(projectDir, "package.json"))) projectDir = dirname(projectDir);
  log(`Reusing the project linked last time: ${projectDir}`);
} else {
  if (!existsSync(projectDir)) die(`Project directory does not exist: ${projectDir}`, 2);
  const candidates = [join(projectDir, "src"), join(projectDir, "remotion", "src")];
  const srcDir = candidates.find((d) => existsSync(d) && readdirSync(d).some((f) => /^(Root|index|entry|workbench)\.tsx?$/.test(f)));
  if (!srcDir) die(`No Remotion source directory found under ${projectDir} (src/ or remotion/src/ must contain Root.tsx / index.ts)`, 2);
  const projRoot = dirname(srcDir); // the level holding package.json / public
  const publicSrc = join(projRoot, "public");

  // -- 2. Link src -> proj, public/* -> public/* --
  if (existsSync(projLink) && !isLink(projLink)) die("proj is a real file/directory and is kept, not overwritten; move it away first, then link the project.", 2);
  const n = syncProjectPublic(publicSrc, join(wb, "public"), join(wb, ".public-copies.json"), log);
  rmLink(projLink);
  linkDir(srcDir, projLink);
  log(`Linked ${srcDir} -> proj, ${n} public/ items`);
  const manifest = ["workbench.ts", "workbench.tsx"].some((f) => existsSync(join(srcDir, f)));
  if (!manifest) log("Warning: the project has no src/workbench.ts manifest: the workbench opens, but this film cannot be split and imported (see references/workbench.md for how to write one)");
}

// -- 3. Dependencies and indexes --
if (!existsSync(join(wb, "node_modules"))) {
  log("First use, installing dependencies...");
  // On Windows npm is npm.cmd and has to be started through a shell
  const r = process.platform === "win32"
    ? spawnSync("npm install --ignore-scripts", { cwd: wb, stdio: "inherit", shell: true })
    : spawnSync("npm", ["install", "--ignore-scripts"], { cwd: wb, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}
{
  const r = spawnSync(process.execPath, [join(wb, "scripts", "gen-index.mjs")], { cwd: wb, stdio: "inherit" });
  if (r.status !== 0) process.exit(r.status ?? 1);
}

// -- 4. dev server --
const url = `http://localhost:${PORT}/`;
const alive = async () => { try { const r = await fetch(url, { signal: AbortSignal.timeout(1500) }); return r.ok; } catch { return false; } };
const viteBin = join(wb, "node_modules", "vite", "bin", "vite.js");
const pidFile = join(wb, ".dev.pid");
const readPid = () => { try { const n = Number(readFileSync(pidFile, "utf8").trim()); return Number.isInteger(n) && n > 1 ? n : null; } catch { return null; } };
const pidAlive = (pid) => { try { process.kill(pid, 0); return true; } catch { return false; } };
/** Process identity check: the command line must be this workbench vite with the same port; pids get reused by the system, so merely being "alive" does not count */
const isOurVite = (pid) => {
  // Windows has no ps: query the process command line with PowerShell
  const r = process.platform === "win32"
    ? spawnSync("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command",
      `(Get-CimInstance Win32_Process -Filter "ProcessId=${pid}").CommandLine`], { encoding: "utf8" })
    : spawnSync("ps", ["-o", "command=", "-p", String(pid)], { encoding: "utf8" });
  if (r.status !== 0) return false;
  const cmd = r.stdout.trim();
  return cmd.includes(viteBin) && cmd.includes(`--port ${PORT}`);
};

let managed = null; // pid of our own server (identity verified)
{
  const pid = readPid();
  if (pid !== null) {
    if (!pidAlive(pid)) { unlinkSync(pidFile); log(`Process ${pid} in .dev.pid is gone, cleaning up`); }
    else if (!isOurVite(pid)) { unlinkSync(pidFile); log(`Process ${pid} in .dev.pid is not this workbench vite (the pid may have been reused), ignoring and cleaning up`); }
    else managed = pid;
  }
}

if (relink) {
  // Relink: the @proj alias is fixed when the vite config loads, so restart only our own server
  if (managed) {
    try { process.kill(managed); log(`Restarting the dev server (old pid ${managed})`); } catch { /* just exited */ }
    unlinkSync(pidFile);
    const t0 = Date.now();
    while ((await alive()) && Date.now() - t0 < 10_000) await sleep(300);
  }
  if (await alive()) {
    die(
      `Port ${PORT} is held by a dev server this script did not start (for example a manual npm run dev). ` +
        `Its @proj alias was fixed when it started, so a refresh will not load the new project. Stop it and rerun, or add --port <another port>.`,
    );
  }
}

if (await alive()) {
  log(`The dev server is already running at ${url} (indexes were regenerated; just refresh the browser)`);
} else {
  const logFile = join(wb, ".dev.log");
  const fd = openSync(logFile, "a");
  const child = spawn(process.execPath, [viteBin, "--port", String(PORT), "--strictPort"], {
    cwd: wb, detached: true, stdio: ["ignore", fd, fd],
  });
  child.unref();
  writeFileSync(pidFile, String(child.pid));
  log(`Starting the dev server (pid ${child.pid}, log ${logFile})...`);
  const t0 = Date.now();
  while (!(await alive())) {
    if (Date.now() - t0 > 90_000) die(`The dev server did not come up within 90s, see ${logFile}`);
    if (!pidAlive(child.pid)) die(`The dev server exited right after starting (is port ${PORT} taken?), see ${logFile}`);
    await sleep(500);
  }
  log(`Dev server ready: ${url}`);
}

// -- 5. Open the browser (?import=project: when the save is not this version of the film, import automatically from the manifest) --
const openUrl = url + (flag("no-import") ? "" : "?import=project");
if (!flag("no-open")) {
  const cmd = process.platform === "darwin" ? "open" : process.platform === "win32" ? "start" : "xdg-open";
  spawn(cmd, [openUrl], { stdio: "ignore", detached: true, shell: process.platform === "win32" }).unref();
}
console.log(`\nWorkbench: ${openUrl}\nStop the dev server: kill $(cat ${pidFile})\n`);
