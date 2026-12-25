"use client";
import { useEffect, useRef } from "react";
import { useSky } from "./Sky";

/** What sits behind the windows: stars, northern lights, blizzard fog and distant lightning. */
export function Behind({ page = false }: { page?: boolean }) {
  const { season } = useSky();
  return (
    <div className="behind" data-page={page || undefined} aria-hidden>
      <i className="stars" /><i className="fog" /><i className="bolt" />
      {season === "aurora" && <Lights />}
    </div>
  );
}

const CURTAINS = [
  { y: .60, h: .62, from: "rgba(70,240,160,", to: "rgba(60,150,220,", a: .75, k: 1 },
  { y: .46, h: .52, from: "rgba(110,245,190,", to: "rgba(150,110,240,", a: .6, k: 1.7 },
  { y: .74, h: .50, from: "rgba(60,220,190,", to: "rgba(80,120,230,", a: .42, k: 2.3 },
];

/** Rippling curtains of light, drawn small and softened by scaling up. */
function Lights() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current!, c = cv.getContext("2d")!, W = cv.width = 300, H = cv.height = 130;
    const strips = CURTAINS.map(q => { const e = document.createElement("canvas"); e.width = 1; e.height = 64; const x = e.getContext("2d")!, g = x.createLinearGradient(0, 0, 0, 64); g.addColorStop(0, q.to + "0)"); g.addColorStop(.45, q.to + ".38)"); g.addColorStop(.86, q.from + ".95)"); g.addColorStop(1, q.from + "0)"); x.fillStyle = g; x.fillRect(0, 0, 1, 64); return e; });
    const draw = (t: number) => {
      c.clearRect(0, 0, W, H); c.globalCompositeOperation = "lighter";
      CURTAINS.forEach((q, n) => {
        for (let x = 0; x < W; x++) {
          const u = x / W * 6.283 * q.k, bend = Math.sin(u * .8 + t * .32 + n * 2) * .11 + Math.sin(u * 1.9 - t * .22 + n) * .055;
          const ray = .5 + .28 * Math.sin(u * 7 + t * .9 + Math.sin(u * 2 + t * .4) * 3) + .22 * Math.sin(u * 17 - t * 1.3 + n), wide = .5 + .5 * Math.sin(u * .6 + t * .27 + n * 1.7);
          const h = H * q.h * (.65 + .35 * ray); c.globalAlpha = q.a * (.22 + .78 * wide) * (.35 + .65 * ray); c.drawImage(strips[n], x, H * (q.y + bend) - h, 1.6, h);
        }
      });
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { draw(4); return; }
    let id = 0, on = true, last = 0;
    const io = new IntersectionObserver(([e]) => { on = e.isIntersecting; }); io.observe(cv);
    const loop = (now: number) => { id = requestAnimationFrame(loop); if (on && now - last > 30) { last = now; draw(now / 1000); } };
    id = requestAnimationFrame(loop);
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, []);
  return <canvas className="lights" ref={ref} />;
}
