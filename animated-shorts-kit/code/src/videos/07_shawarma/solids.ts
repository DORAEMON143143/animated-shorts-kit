// 07_shawarma solids: night-city avenue — accurate tower boxes (towers only where they actually stand) + storefront rows.
type Box = [number, number, number, number, number, number, string];
const T = (x0: number, x1: number, h: number, zc: number, n: string): Box => [x0, x1, 0, h, zc - 2.9, zc + 2.9, n];
export const SOLIDS: Box[] = [
  [-42, 42, 0, 4.6, 4.0, 4.3, 'near storefronts'],
  [-42, 42, 0, 4.6, 21.9, 22.2, 'far storefronts'],
  T(-33.9, -27.6, 34.6, 0.22, 'BUGLE tower'),   // near side, behind the facades
  T(3.1, 8.8, 30.6, 0.22, 'STARK tower'),
  T(33.1, 40.8, 25.6, 0.22, 'ARCADE tower'),
  T(-26.4, -20.2, 46.6, 18.1, 'ROXXON tower'),  // far side, across the street
  T(11.1, 17.2, 38.6, 18.1, 'HOTEL tower'),
  T(26.1, 32.2, 27.6, 18.1, 'GYM tower'),
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.slice(0, 2);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
