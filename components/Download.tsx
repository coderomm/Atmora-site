"use client";
import { track } from "@/lib/track";
import { Apple } from "./Icons";
/** The Download button. Only shown once there is a release: before that /download leads nowhere. */
export const Download = ({ from }: { from: string }) => <a className="btn" href="/download" onClick={() => track("download_clicked", { from })}><Apple />Download Tumblesky</a>;
