// 08_the_leak solids: night avenue (07's set) + the three interior rooms. People and camera subjects
// always stand OUTSIDE these boxes (see stage.ts / takes.ts PROPS).
type Box = [number, number, number, number, number, number, string];
const T = (x0: number, x1: number, h: number, zc: number, n: string): Box => [x0, x1, 0, h, zc - 2.9, zc + 2.9, n];
export const SOLIDS: Box[] = [
  // ---- the night avenue (same as 07) ----
  [-42, 42, 0, 4.6, 4.0, 4.3, 'near storefronts'],
  [-42, 42, 0, 4.6, 21.9, 22.2, 'far storefronts'],
  T(-33.9, -27.6, 34.6, 0.22, 'BUGLE tower'),
  T(3.1, 8.8, 30.6, 0.22, 'STARK tower'),
  T(33.1, 40.8, 25.6, 0.22, 'ARCADE tower'),
  T(-26.4, -20.2, 46.6, 18.1, 'ROXXON tower'),
  T(11.1, 17.2, 38.6, 18.1, 'HOTEL tower'),
  T(26.1, 32.2, 27.6, 18.1, 'GYM tower'),
  [-26.7, -20.3, 4.9, 6.7, 4.3, 4.7, 'theater marquee'],
  // ---- the studio boardroom (x 56..72, z -8..5) ----
  [56, 72, 0, 4.4, -8.3, -7.7, 'boardroom back wall'],
  [55.7, 56.3, 0, 4.4, -8.3, 5.3, 'boardroom left wall'],
  [71.7, 72.3, 0, 4.4, -8.3, 5.3, 'boardroom right wall'],
  [56, 62.5, 0, 4.4, 4.7, 5.3, 'boardroom front wall L'],
  [65.5, 72, 0, 4.4, 4.7, 5.3, 'boardroom front wall R'],
  [60, 68, 0, 0.79, -4.6, -2.4, 'boardroom table'],
  // ---- the archive bay (x 84..96, z -7..4) ----
  [84, 96, 0, 3.6, -7.3, -6.7, 'archive back wall'],
  [83.7, 84.3, 0, 3.6, -7.3, 4.3, 'archive left wall'],
  [95.7, 96.3, 0, 3.6, -7.3, 4.3, 'archive right wall'],
  [84, 88, 0, 3.6, 3.7, 4.3, 'archive front wall L'],
  [92, 96, 0, 3.6, 3.7, 4.3, 'archive front wall R'],
  [84.9, 87.5, 0, 2.6, -6.35, -5.45, 'archive shelf A'],
  [88.72, 91.32, 0, 2.6, -6.35, -5.45, 'archive shelf B'],
  [92.54, 95.14, 0, 2.6, -6.35, -5.45, 'archive shelf C'],
  [91.85, 94.55, 0, 0.8, -3.05, -1.75, 'archive desk'],
  // ---- the comic-con hall (x 100..124, z -10..6) ----
  [100, 124, 0, 7, -10.3, -9.7, 'hall back wall'],
  [99.7, 100.3, 0, 7, -10.3, 6.3, 'hall left wall'],
  [123.7, 124.3, 0, 7, -10.3, 6.3, 'hall right wall'],
  [100, 106, 0, 7, 5.7, 6.3, 'hall front wall L'],
  [118, 124, 0, 7, 5.7, 6.3, 'hall front wall R'],
  [101.3, 106.7, 0, 1.3, -6.4, 2.2, 'hall seats L'],
  [117.3, 122.7, 0, 1.3, -6.4, 2.2, 'hall seats R'],
];
// nobody walks through anything: staging is static, so only the avenue storefronts matter for logic
export const LOGIC_SOLIDS: Box[] = SOLIDS.slice(0, 2);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
