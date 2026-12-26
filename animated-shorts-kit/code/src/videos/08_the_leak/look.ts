// 08_the_leak look: 5 light worlds on the TOD clock — night avenue (blue night rig), the three interiors
// (workshop practicals via INTERIORS per shot), the golden-dusk premiere street. Night via MOOD 1 on the avenue shots.
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [[0, 'day'], [3.58, 'workshop'], [18.28, 'day'], [20.34, 'workshop'], [29.31, 'golden']];
export const LAMP = '#fff0dc';   // neutral practicals (09 doc: warm-orange lamps read sepia in grey rooms)

type InteriorSpec = {centre: [number, number]; pool: [number, number, number]; lamp: [number, number, number];
  lampPt: [number, number, number]; cool: [number, number, number]; warm: [number, number, number]};

const BOARDROOM: InteriorSpec = {centre: [64, -3.2], pool: [64, 0, -3.2], lamp: [64, 4.2, -3.2], lampPt: [64, 3.9, -3.2],
  cool: [64, 2.6, 4.0], warm: [61, 2.6, -2.6]};
const ARCHIVE: InteriorSpec = {centre: [90, -4.6], pool: [90, 0, -4.6], lamp: [90, 3.3, -5.0], lampPt: [90, 1.5, -5.2],
  cool: [93.2, 1.3, -2.5], warm: [87, 1.8, -4.2]};
const HALL: InteriorSpec = {centre: [112, -2.0], pool: [112, 0, -3.0], lamp: [112, 6.4, -4.0], lampPt: [112, 2.6, -6.5],
  cool: [112, 2.2, -8.4], warm: [112, 3.0, 1.0]};

/** engine v3.1 (08): several interiors, keyed by shot name */
export const INTERIORS: Record<string, InteriorSpec> = {
  hero: BOARDROOM, boss: BOARDROOM, phones: BOARDROOM, caves: BOARDROOM,
  shelf: ARCHIVE,
  con: HALL, who: HALL,
};
// single-room engine field (unused here — INTERIORS above wins per shot)
export const INTERIOR = {shots: [] as string[], centre: [0, 0] as [number, number], pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number], lampPt: [0, 2.25, 0] as [number, number, number], cool: [0, 2.2, 0] as [number, number, number], warm: [0, 2.7, 0] as [number, number, number]};

/** the legacy grocery lamp glows hover mid-air in down-axis avenue views - this world does not use them */
export const FXLAMPS = false;

/** blue night key only on the avenue shots (hook + fire); interiors/premiere run the warm/golden rigs */
export const MOOD = (f: number) => { const t = f / 30; return (t < 3.55 || (t >= 18.26 && t < 20.32)) ? 1 : 0; };
