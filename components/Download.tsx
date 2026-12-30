"use client";
import { track } from "@/lib/track";
/** For people who already have a key. The app comes after buying, so nothing else links to it. */
export const Download = ({ from }: { from: string }) => <a href="/download" onClick={() => track("download_clicked", { from })}>Download it again</a>;
