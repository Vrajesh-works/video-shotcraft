// Remotion CLI (Studio / render export) bundling config: kept consistent with the @proj/@demos strategy in vite.config.ts.
// With no film project linked it falls back to the proj-stub implementation; symlinks:false makes symlinks resolve by
// their virtual path, so bare imports land in this project node_modules (avoiding two copies of react/remotion).
import { existsSync } from "node:fs";
import path from "node:path";
import { Config } from "@remotion/cli/config";

const proj = path.resolve(
  process.cwd(),
  existsSync(path.resolve(process.cwd(), "proj", "workbench.ts")) ? "proj" : "proj-stub",
);

Config.overrideWebpackConfig((c) => ({
  ...c,
  resolve: {
    ...c.resolve,
    symlinks: false,
    alias: {
      ...(c.resolve?.alias ?? {}),
      "@proj": proj,
      "@demos": path.resolve(process.cwd(), "demosrc"),
    },
  },
}));

// Same settings as template/remotion.config.ts: jpeg frames, ANGLE GL (three/WebGL shots need it), concurrency 4
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setChromiumOpenGlRenderer("angle");
Config.setConcurrency(4);
