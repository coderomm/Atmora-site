import fs from "node:fs";
import path from "node:path";
/** Set by the app's release script. Until the first release there is nothing to download. */
export function release(): { version: string; file: string } | null {
  const f = path.join(process.cwd(), "release.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}
export const EMAIL = "mail.coderom@gmail.com";
