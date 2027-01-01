import { spawnSync } from "node:child_process";

const npm = process.env.npm_execpath;
if (!npm) throw new Error("Run this build with npm run build.");

const target =
  process.env.WORKERS_CI === "1" ? "build:cloudflare" : "build:next";
const { error, signal, status } = spawnSync(
  process.execPath,
  [npm, "run", target],
  {
    stdio: "inherit",
  },
);

if (error) throw error;
if (signal) throw new Error(`${target} was interrupted by ${signal}.`);
process.exitCode = status;
