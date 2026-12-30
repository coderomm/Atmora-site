import type { ReactNode } from "react";
import { ON_SALE } from "./plans";
import Link from "next/link";
/** What every guide is made of. Facts about other apps were checked on CHECKED, from the pages linked beside them. */
export const CHECKED = "26 December 2026";
export type Group = "How to" | "Compare" | "Alternatives";
export type Guide = {
  slug: string; group: Group; title: string; short: string; description: string; image: string;
  /** First published and last changed, as 2026-12-26. */
  date: string; updated: string;
  body: ReactNode;
  /** Plain text, shown at the end of the page and given to search engines word for word. */
  faq: { q: string; a: string }[];
  /** Slugs of the two to four guides worth reading next. */
  related: string[];
};
export const Out = ({ to, children }: { to: string; children: ReactNode }) => <a href={to} target="_blank" rel="noopener">{children}</a>;
// On a phone each row becomes a small block with its column names beside the values (see .table in globals.css).
// The roles keep it a table for screen readers there.
export const Table = ({ head, rows }: { head: string[]; rows: ReactNode[][] }) => (
  <div className="table" role="region" aria-label="Comparison table" tabIndex={0}><table role="table"><thead role="rowgroup"><tr role="row">{head.map(h => <th key={h} scope="col" role="columnheader">{h}</th>)}</tr></thead>
    <tbody role="rowgroup">{rows.map((r, i) => <tr key={i} role="row">{r.map((c, k) => k ? <td key={k} role="cell" data-label={head[k]}><span>{c}</span></td> : <th key={k} scope="row" role="rowheader">{c}</th>)}</tr>)}</tbody></table></div>);
export const Soon = () => <p className="aside">Tumblesky is made by us{ON_SALE ? ". You pay once, and there’s no subscription." : ", and it’s coming soon: you can’t buy or download it yet."} <Link href="/#pricing">See the plans</Link>.</p>;
/** A real picture of Tumblesky from public/media, with its size so the page doesn't jump. */
export const Shot = ({ src, alt, w, h, children }: { src: string; alt: string; w: number; h: number; children?: ReactNode }) => (
  <figure className="shot"><img src={`/media/${src}`} alt={alt} width={w} height={h} loading="lazy" />{children && <figcaption>{children}</figcaption>}</figure>);
