"use client";
import { useEffect } from "react";
import type { Season } from "@/lib/weather";
import { useSky } from "./Sky";
/** Turns this page's own weather to match what it's about. */
export function SetSky({ id }: { id: Season }) { const { pick } = useSky(); useEffect(() => pick(id), [id, pick]); return null; }
