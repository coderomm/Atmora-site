import fs from "node:fs";
import path from "node:path";
import { SITE } from "./site-url";
export { SITE };
export const NAME = "Tumblesky";
export const SUMMARY = "Tumblesky is a Mac app that brings nine kinds of weather to your desktop, and lets you play with it. Petals land on your windows, fireflies come to your mouse. Pay once.";
/** When the pages' words last changed, for search engines. */
export const UPDATED = "2026-12-26";
/** Set by the app's release script. Until the first release there is nothing to download. */
export function release(): { version: string; file: string } | null {
  const f = path.join(process.cwd(), "release.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}
export const EMAIL = "mail.coderom@gmail.com";
