import type { ReactNode } from "react";
/** Simple drawings for the install page. They show where to look, and aren't meant to pass for screenshots. */
const Win = ({ x, y, w, h, children }: { x: number; y: number; w: number; h: number; children?: ReactNode }) => (
  <g transform={`translate(${x} ${y})`}><rect width={w} height={h} rx="12" fill="#FFFDF8" stroke="#22357A" strokeOpacity=".12" /><circle cx="14" cy="14" r="4" fill="#F0736A" /><circle cx="27" cy="14" r="4" fill="#F3BE4F" /><circle cx="40" cy="14" r="4" fill="#63C466" />{children}</g>);
const App = ({ x, y, s = 60, name = true }: { x: number; y: number; s?: number; name?: boolean }) => (
  <g><image href="/brand/icon.svg" x={x} y={y} width={s} height={s} />{name && <text x={x + s / 2} y={y + s + 16} textAnchor="middle" fontSize="13" fontWeight="700">Tumblesky</text>}</g>);
const Snow = ({ at }: { at: [number, number, number][] }) => <g fill="#fff">{at.map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} />)}</g>;
const Pic = ({ sky, children }: { sky: string; children: ReactNode }) => <svg className="pic" viewBox="0 0 280 180" style={{ background: sky }} fill="#2B2A3A" aria-hidden>{children}</svg>;
const BLUE = "linear-gradient(#5E78C4, #A9B8E6)", ROSE = "linear-gradient(#8A86D0, #F2B9C9)", GOLD = "linear-gradient(#E9A36B, #FBE3C4)", NIGHT = "linear-gradient(#22357A, #7F92D2)";

export const DownloadPic = () => <Pic sky={BLUE}><Win x={36} y={26} w={208} h={128}>
  <rect x="56" y="7" width="138" height="14" rx="7" fill="#2B2A3A" fillOpacity=".08" /><line x2="208" y1="28" y2="28" stroke="#22357A" strokeOpacity=".1" />
  <App x={74} y={36} s={44} name={false} /><rect x="44" y="90" width="104" height="26" rx="13" fill="#F2884B" /><text x="96" y="107.500" textAnchor="middle" fontSize="12.500" fontWeight="800" fill="#3A1606">Download</text>
  <g transform="translate(164 40)" fill="none" stroke="#3F5BA9" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><path d="M12 0v28M1 18l11 11 11-11M-2 42h28" /></g></Win></Pic>;
export const MovePic = () => <Pic sky={ROSE}><Win x={22} y={22} w={236} h={136}>
  <App x={20} y={42} /><g fill="none" stroke="#F2884B" strokeWidth="4.500" strokeLinecap="round" strokeLinejoin="round"><path d="M96 72h36M121 61l12 11-12 11" /></g>
  <g transform="translate(152 46)"><path d="M0 9a7 7 0 0 1 7-7h15l7 8h26a7 7 0 0 1 7 7v28a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7Z" fill="#7FA6E8" /><path d="M0 19h62v26a7 7 0 0 1-7 7H7a7 7 0 0 1-7-7Z" fill="#9CBDF3" /><path d="M31 25 21 45M31 25l10 20M24.500 38.500h13" fill="none" stroke="#4A70BC" strokeWidth="3" strokeLinecap="round" /></g>
  <text x="183" y="118" textAnchor="middle" fontSize="13" fontWeight="700">Applications</text></Win></Pic>;
export const OpenPic = () => <Pic sky={GOLD}><Win x={46} y={16} w={188} h={148}>
  <App x={68} y={30} s={52} name={false} /><text x="94" y="101" textAnchor="middle" fontSize="13.500" fontWeight="800">Say hello to Tumblesky</text>
  <g>{[0, 1, 2, 3].map(i => <circle key={i} cx={76 + i * 12} cy="124" r="3" fill={i ? "#2B2A3A" : "#F2884B"} fillOpacity={i ? .2 : 1} />)}</g><rect x="130" y="113" width="46" height="22" rx="8" fill="#F2884B" /><text x="153" y="128" textAnchor="middle" fontSize="11.500" fontWeight="800" fill="#3A1606">Next</text></Win></Pic>;
export const MenuPic = () => <Pic sky={BLUE}><rect width="280" height="28" fill="#FFFDF8" fillOpacity=".92" />
  <circle cx="130" cy="14" r="12" fill="#F2884B" fillOpacity=".35" /><image href="/brand/menu-leaf.png" x="121" y="5" width="18" height="18" />
  <g fill="none" stroke="#2B2A3A" strokeWidth="2" strokeLinecap="round"><path d="M160 12.500a9 9 0 0 1 12 0M163 16a5 5 0 0 1 6 0M166 19.500h.01" /><rect x="185" y="9" width="18" height="10" rx="3" /><path d="M188.500 13v2M192 13v2" /></g><text x="266" y="18.500" textAnchor="end" fontSize="12.500" fontWeight="700">9:41</text>
  <g transform="translate(106 34)"><rect width="156" height="128" rx="11" fill="#FFFDF8" stroke="#22357A" strokeOpacity=".12" /><g fontSize="12.500" fontWeight="600"><text x="14" y="23">Snow</text><text x="14" y="43">Sakura</text><text x="14" y="63">Rain</text></g><line x1="12" x2="144" y1="74" y2="74" stroke="#22357A" strokeOpacity=".15" />
    <rect x="6" y="81" width="144" height="22" rx="7" fill="#3F5BA9" /><text x="14" y="96.500" fontSize="12.500" fontWeight="700" fill="#fff">Unlock Tumblesky…</text><text x="14" y="119" fontSize="12.500" fontWeight="600">Settings…</text></g></Pic>;
export const KeyPic = () => <Pic sky={NIGHT}><Snow at={[[30, 30, 3], [70, 14, 2], [120, 22, 3], [176, 12, 2.500], [226, 26, 3], [256, 70, 2.500], [16, 90, 2.500], [262, 128, 3], [22, 146, 2]]} />
  <Win x={36} y={46} w={208} h={98}><text x="104" y="18.500" textAnchor="middle" fontSize="11.500" fontWeight="700">Unlock Tumblesky</text>
    <rect x="16" y="44" width="112" height="28" rx="8" fill="#fff" stroke="#3F5BA9" strokeWidth="2" /><g fill="#2B2A3A">{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <circle key={i} cx={29 + i * 10.500} cy="58" r="2.800" />)}</g>
    <rect x="136" y="44" width="58" height="28" rx="9" fill="#F2884B" /><text x="165" y="62.500" textAnchor="middle" fontSize="12.500" fontWeight="800" fill="#3A1606">Unlock</text></Win>
  <path d="M40 48c2-10 14-13 26-11 10-6 26-5 36-1 14-5 32-4 42 1 14-5 34-5 44 0 16-3 44-1 52 11-60 4-140 4-200 0Z" fill="#fff" /></Pic>;

export const Step = ({ n, title, pic, children }: { n: number; title: string; pic: ReactNode; children: ReactNode }) => <li>{pic}<div><h2><b aria-hidden>{n}</b>{title}</h2>{children}</div></li>;
