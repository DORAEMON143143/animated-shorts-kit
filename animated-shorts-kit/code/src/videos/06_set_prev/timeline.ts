// PREVIEW timeline for 06_set_prev (Marvel night-city set draft, no voice). Fake words; identity timing.
export const FPS = 30;
export const OLD_TOTAL = 240;
export const WORDS: [string, number, number][] = [['Marvel', 0.2, 0.5], ['city', 0.5, 0.8], ['preview', 0.8, 1.2]];
export const CAPS: [number, number][] = [];   // no captions on a set preview
export const SHOT_START: Record<string, number> = {avenue: 0, ironman: 30, spiderman: 60, hulk: 90, thor: 120, groot: 150, captain: 180, group: 210};
export const SHOT_REAL: Record<string, number> = {avenue: 0.0, ironman: 1.0, spiderman: 2.0, hulk: 3.0, thor: 4.0, groot: 5.0, captain: 6.0, group: 7.0};
export const WORDS_REAL = WORDS;
export const END_REAL = 8.0;
export const VOICE_END = 8.0;
export const WARP: [number, number][] = [[0, 0], [8, 8]];
export const warp = (t: number) => t;
