import { spawnSync } from "node:child_process";
if (!process.env.npm_execpath)
  throw new Error("Run this through pnpm build:release.");
const result = spawnSync(
  process.execPath,
  [process.env.npm_execpath, "run", "build"],
  { stdio: "inherit", env: { ...process.env, VITE_PUBLIC_INDEXING: "true" } },
);
process.exit(result.status ?? 1);
