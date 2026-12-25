import type { Season } from "@/lib/weather";
export function SeasonIcon({ season }: { season: Season }) {
  const line = { fill: "none", stroke: "currentColor", strokeWidth: 1.9, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg viewBox="0 0 24 24" width="1em" height="1em" aria-hidden>
      {season === "winter" && <g {...line}>{[0, 60, 120].map(a => <g key={a} transform={`rotate(${a} 12 12)`}><path d="M12 3v18M9.6 4.8 12 7.2l2.4-2.4M9.6 19.2 12 16.8l2.4 2.4" /></g>)}</g>}
      {season === "blizzard" && <g {...line}><path d="M3 8.500h10.500a2.700 2.700 0 1 0-2.600-3.500M3 12.500h15a2.900 2.900 0 1 1-2.800 3.700M3 16.500h7.500a2.200 2.200 0 1 1-2.100 2.900" /></g>}
      {season === "fireflies" && <><circle cx="12" cy="12" r="3.600" fill="currentColor" /><g {...line}>{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <path key={a} transform={`rotate(${a} 12 12)`} d={a % 90 ? "M12 5.600v-.6" : "M12 5.200V3"} />)}</g></>}
      {season === "starfall" && <><path fill="currentColor" d="m8.300 9.800 1.700 3.500 3.800.5-2.800 2.700.7 3.800-3.400-1.800-3.400 1.800.7-3.800-2.800-2.700 3.800-.5Z" /><path {...line} d="M13 9.500 20.500 3M16 13l4.500-3.900M9.500 6.500 13 3.400" /></>}
      {season === "aurora" && <g {...line}><path d="M3 15.500c3-3.800 5.500 1.600 9 0s5-4 9-1.500" /><path d="M5 11V6M9 12.500V4M13 12V6.500M17 9.500V3.500" /><path d="M6 19.500c2.500-1.600 4.500.8 7 0s3.500-1.700 5.500-.8" opacity=".6" /></g>}
      {season === "fireworks" && <g {...line}>{[0, 45, 90, 135, 180, 225, 270, 315].map(a => <path key={a} transform={`rotate(${a} 12 12)`} d={a % 90 ? "M12 8.200V5.500" : "M12 7.800V3"} />)}<path d="M12 12h.01" /></g>}
      {season === "spring" && <g fill="currentColor">{[0, 72, 144, 216, 288].map(a => <path key={a} transform={`rotate(${a} 12 12)`} d="M12 11C8.8 9 8.6 4.6 10.9 2.8L12 4l1.1-1.2C15.4 4.6 15.2 9 12 11Z" />)}</g>}
      {season === "rain" && <path fill="currentColor" d="M12 2.8c3.6 4.6 6.4 7.7 6.4 11.3a6.4 6.4 0 0 1-12.8 0C5.600 10.500 8.400 7.400 12 2.800Z" />}
      {season === "autumn" && <><path fill="currentColor" d="M19.800 3.200C11 3 5.200 7 5.200 13c0 3.600 2.600 5.800 5.800 5.800 6 0 9.200-6.200 8.800-15.600Z" /><path {...line} d="M4 21c1.600-4 4.600-7.400 8.600-10" /></>}
    </svg>
  );
}
export const Apple = () => <svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden><path d="M16.400 12.700c0-2.300 1.900-3.400 2-3.500-1.100-1.600-2.800-1.800-3.400-1.800-1.400-.2-2.800.8-3.500.8s-1.900-.8-3.100-.8c-1.600 0-3.100.9-3.900 2.400-1.700 2.900-.4 7.200 1.200 9.500.8 1.200 1.700 2.400 3 2.400 1.200 0 1.700-.8 3.100-.8 1.500 0 1.900.8 3.200.8 1.300 0 2.100-1.200 2.900-2.300.9-1.300 1.300-2.600 1.300-2.700 0 0-2.800-1-2.800-4ZM14.100 5.700c.6-.8 1.100-1.900 1-3-1 0-2.100.7-2.800 1.400-.6.700-1.200 1.800-1 2.900 1.100.1 2.200-.5 2.800-1.300Z" /></svg>;
