// 07_shawarma staging: the six heroes on the wet sidewalk of the shawarma avenue — post-battle tired, the idea, the walk, the feast, the boom.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const LINE: [string, number][] = [   // the tired line-up on the wet sidewalk, shawarma shop behind (x -5..2.5)
  ['ironman', -2.2], ['captain', -1.25], ['thor', -0.35], ['hulk', 0.55], ['groot', 1.5], ['spiderman', 2.45],
];
const WHO = LINE.map((l) => l[0]);
const X = LINE.map((l) => l[1]);
/** the rest of the team (featured hero excluded) at their line positions */
const rest = (skip: number, z = 8.2, act: any = 'idle', expr: any = 'neutral'): PersonP[] =>
  LINE.filter((_, i) => i !== skip).map(([w, x]) => ({who: w as any, p: [x, 0, z] as V3, act, expr, gaze: 'cam'} as PersonP));
const one = (i: number, z = 8.2) => ({who: WHO[i] as any, p: [X[i], 0, z] as V3, gaze: 'cam'} as PersonP);

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'hook':    P.push(...rest(-1, 8.2, 'tired', 'happy')); break;                     // just saved New York — exhausted grins
    case 'eat':     P.push({...one(0), ...seq(lf, [[0, 'think', 'smirk'], [18, 'think', 'grin']])} as PersonP, ...rest(0)); break;
    case 'wreck':   P.push(...rest(-1, 8.2, 'slump', 'tired')); break;                     // midtown is a parking lot
    case 'tony':    P.push({...one(0), ...seq(lf, [[0, 'think', 'smirk'], [22, 'eureka', 'grin']])} as PersonP, ...rest(0)); break;
    case 'walk':    P.push(...LINE.slice(0, 3).map(([w, x]) => ({who: w as any, p: [x, 0, 13.5] as V3, act: 'walk', expr: 'happy', gaze: 'cam'} as PersonP))); break;   // the front three crossing the wet street
    case 'silent':  P.push(...LINE.map(([w, x], i) => ({who: w as any, p: [x, 0, 8.2] as V3,
                      act: i === 4 ? 'idle' : 'slump', expr: i === 5 ? 'happy' : i === 4 || i === 2 ? 'closed' : 'tired', gaze: 'cam'} as PersonP))); break;
    case 'wanted':  P.push({...one(0), ...seq(lf, [[0, 'lookSide', 'neutral'], [26, 'proud', 'proud']])} as PersonP, ...rest(0, 8.2, 'lookSide', 'neutral')); break;
    case 'yousee':  P.push({...one(4), act: 'point', expr: 'smug'} as PersonP, ...rest(4)); break;
    case 'boom':    P.push(...rest(-1, 8.2, 'idle', 'happy')); break;                      // the neon sign over their heads
    case 'eighty':  P.push({...one(0), act: 'present', expr: 'smug'} as PersonP, ...rest(0)); break;
    case 'dayafter':P.push({...one(2), ...seq(lf, [[0, 'talk', 'surprised'], [40, 'talk', 'smirk']])} as PersonP, ...rest(2)); break;
    case 'beard':   P.push({...one(1), act: 'think', expr: 'smirk'} as PersonP, ...rest(1)); break;   // hand over the jaw
    case 'sting':   P.push(...LINE.map(([w, x], i) => ({who: w as any, p: [x, 0, 8.2] as V3,
                      act: ['proud', 'present', 'present', 'flex', 'cheer', 'bounce'][i] as any,
                      expr: ['proud', 'proud', 'smug', 'grin', 'happy', 'grin'][i] as any, gaze: 'cam'} as PersonP))); break;
  }
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 21.5 + f / 30 / 120, nStoryCars: K.length};
}
