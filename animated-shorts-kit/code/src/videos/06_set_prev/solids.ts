// TEMPLATE solids for the checkers + gate waivers. Night-city: storefront boxes, towers, lamp posts.
type Box = [number, number, number, number, number, number, string];
export const SOLIDS: Box[] = [
  [-42, 42, 0, 4.6, 4.0, 4.3, 'near storefronts'],
  [-42, 42, 0, 4.6, 21.9, 22.2, 'far storefronts'],
  [-33.5, 34, 0, 30, -3.5, 3.5, 'near towers'],
  [-28, 34, 0, 42, 14.5, 21.5, 'far towers'],
];
export const LOGIC_SOLIDS: Box[] = SOLIDS.slice(0, 2);
export const GATE_WAIVERS: {key: string; kind: string; why: string}[] = [];
