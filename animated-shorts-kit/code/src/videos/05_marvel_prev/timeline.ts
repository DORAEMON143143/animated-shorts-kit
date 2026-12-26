// PREVIEW timeline for 05_marvel_prev (character sheet, no voice). Fake words; identity timing.
export const FPS = 30;
export const OLD_TOTAL = 120;
export const WORDS: [string, number, number][] = [['Marvel', 0.2, 0.5], ['hero', 0.5, 0.8], ['preview', 0.8, 1.2]];
export const CAPS: [number, number][] = [];   // no captions on a character sheet
export const SHOT_START: Record<string, number> = {lineup: 0, ironman: 15, spiderman: 30, hulk: 45, thor: 60, groot: 75, captain: 90, group: 105};
export const SHOT_REAL: Record<string, number> = {lineup: 0.0, ironman: 0.5, spiderman: 1.0, hulk: 1.5, thor: 2.0, groot: 2.5, captain: 3.0, group: 3.5};
export const WORDS_REAL = WORDS;
export const END_REAL = 4.0;
export const VOICE_END = 4.0;
export const WARP: [number, number][] = [[0, 0], [4, 4]];
export const warp = (t: number) => t;
