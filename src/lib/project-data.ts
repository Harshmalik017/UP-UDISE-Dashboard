import fs from "node:fs";
import path from "node:path";
import { gunzipSync } from "node:zlib";

export function readProjectData(...segments: string[]): string {
  const bundle = process.env.DASHBOARD_DATA_BUNDLE;
  if (bundle) {
    return gunzipSync(
      fs.readFileSync(`${path.join(bundle, ...segments)}.gz`),
    ).toString("utf8");
  }
  return fs.readFileSync(path.join(process.cwd(), "data", ...segments), "utf8");
}
