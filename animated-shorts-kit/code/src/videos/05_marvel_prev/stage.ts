// 05_marvel_prev: the six MARVEL heroes standing on the downtown sidewalk, facing camera.
// Draft for the character sheet - NOT a story. Every hero keeps the cast's flat cut-out style.
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const LINE: [string, number][] = [   // hero, x position (z ~5, sidewalk in front of the grocery)
  ['ironman', -2.2], ['captain', -1.25], ['thor', -0.35], ['hulk', 0.55], ['groot', 1.5], ['spiderman', 2.45],
];

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], C: CartP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  const exprOf: Record<string, any> = {ironman: 'proud', captain: 'proud', thor: 'smug', hulk: 'smirk', groot: 'happy', spiderman: 'happy'};
  const actOf: Record<string, any> = {ironman: 'proud', captain: 'idle', thor: 'present', hulk: 'flex', groot: 'idle', spiderman: 'bounce'};
  for (const [who, x] of LINE) {
    let act: any = 'idle', expr: any = exprOf[who];
    if (s.name === 'group') act = actOf[who];                      // final shot: everyone strikes their pose
    else if (s.name === who) act = actOf[who];                    // their own close-up: pose + expression
    P.push({who: who as any, p: [x, 0, 8.2] as V3, act, expr, gaze: 'cam'});
  }
  autoGaze(P, Mt);
  return {people: P, carts: C, extra: [], cars: K, meters: Mt, things: {}, clock: 9 + f / 30 / 120, nStoryCars: K.length};
}
