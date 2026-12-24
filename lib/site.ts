import fs from "node:fs";
import path from "node:path";
/** The site's address, in one place. Change it here if the site moves. */
export const SITE = "https://atmora.omsharma.tech";
export const NAME = "Tumblesky";
export const SUMMARY = "Tumblesky is a Mac app that brings nine kinds of weather to your desktop. Snow piles up on your windows, rain splashes off them, and fireworks open where you click.";
/** When the pages' words last changed, for search engines. */
export const UPDATED = "2026-12-25";
/** Set by the app's release script. Until the first release there is nothing to download. */
export function release(): { version: string; file: string } | null {
  const f = path.join(process.cwd(), "release.json");
  return fs.existsSync(f) ? JSON.parse(fs.readFileSync(f, "utf8")) : null;
}
export const EMAIL = "mail.coderom@gmail.com";
