// 08_the_leak staging: five worlds — the actor at the studio tower, the boardroom, the empty archive,
// the comic-con crowd, the burning internet night, the premiere queue. Positions respect the solids
// (nobody stands inside the table / shelves / seats).
import {TOTAL, shotAt, type V3} from '../../engine/core/clock';
import {autoGaze, carOn} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import './cast';   // registers reyn / exec / suit1 / suit2 (user-approved new characters)
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {people: PersonP[]; carts: CartP[]; extra: string[]; cars: CarP[]; meters: MeterP[]; things: Things; clock: number; nStoryCars: number};

const SCREEN: V3 = [112, 3.6, -9.6];                 // the comic-con screen everyone gazes at
const TOWER: V3 = [6.25, 12, 1.5];                   // the studio tower the hook looks up at
const POSTER: V3 = [-23.5, 2.0, 4.2];                // the premiere poster window the queue reaches for
const SUITS: [string, number, number][] = [['suit1', 59.0, -5.3], ['suit2', 69.0, -5.3]];   // modern suits flanking the boss
const QUEUE: [string, number][] = [['woman', -20.3], ['man', -19.4], ['youngwoman', -18.5], ['grandma', -17.6], ['kid', -16.7]];
// the comic-con crowd: heroes flank the aisle (never inside the seat blocks), fans fill the aisle —
// the center corridor (x ~111.5..113.5, the camera-to-screen line) stays empty
const CROWD: [string, number, number][] = [
  ['groot', 107.8, -1.9], ['hulk', 108.2, -3.0], ['spiderman', 115.8, -3.0],
  ['shopper2', 109.4, 0.3], ['teen', 110.4, 0.9], ['kid', 110.0, 1.8],
  ['man', 115.8, 0.3], ['youngwoman', 116.3, 1.3],
  ['gamer', 114.8, 0.8],
];
const crowd = (who: string): PersonP[] => CROWD.filter(([w]) => w !== who)
  .map(([w, x, z]) => ({who: w as any, p: [x, 0, z] as V3, act: 'cheer', expr: 'happy', gaze: SCREEN} as PersonP));

export function stage(f: number): Stage {
  const s = shotAt(f), lf = s.lf, P: PersonP[] = [], K: CarP[] = [], Mt: MeterP[] = [];
  switch (s.name) {
    case 'hook':   P.push({who: 'reyn', p: [6, 0, 8.2], act: 'idle', expr: 'smirk', gaze: TOWER} as PersonP,
                    {who: 'redhero', p: [6.3, 0, 9.6], act: 'cross', gaze: TOWER} as PersonP); break;
    case 'hero':   P.push({who: 'reyn', p: [64, 0, -1.1], ...seq(lf, [[0, 'present', 'grin'], [55, 'talk', 'grin']])} as PersonP,
                    {who: 'redhero', p: [64.4, 0, -2.2], act: 'cross', gaze: [64, 1.6, -5.9]} as PersonP,
                    {who: 'exec', p: [64, 0, -5.9], act: 'idle', expr: 'neutral', gaze: [64, 1.6, -1.1]} as PersonP,
                    ...SUITS.map(([w, x, z]) => ({who: w as any, p: [x, 0, z] as V3, act: 'idle', expr: 'neutral', gaze: [64, 1.6, -1.1]} as PersonP))); break;
    case 'boss':   P.push({who: 'exec', p: [64, 0, -5.9], act: 'proud', expr: 'smug', gaze: [64, 1.6, -1.1]} as PersonP,
                    {who: 'redhero', p: [64.4, 0, -2.2], act: 'cross', gaze: [64, 1.7, -5.9]} as PersonP,
                    ...SUITS.map(([w, x, z]) => ({who: w as any, p: [x, 0, z] as V3, act: 'lookSide', expr: 'neutral'} as PersonP)),
                    {who: 'reyn', p: [64, 0, -1.1], act: 'idle', expr: 'neutral', gaze: [64, 1.7, -5.9]} as PersonP); break;
    case 'shelf':  break;   // the archive: nobody — the reel glowing in the dark is the whole shot
    case 'con':    P.push(...crowd('gamer'), {who: 'gamer', p: [114.8, 0, 0.8], act: 'cheer', expr: 'happy', gaze: SCREEN} as PersonP,
                    {who: 'ironman', p: [112.2, 0, -1.5], act: 'cheer', gaze: SCREEN} as PersonP,
                    {who: 'captain', p: [110.9, 0, -3.4], act: 'cheer', gaze: SCREEN} as PersonP,
                    {who: 'thor', p: [113.3, 0, -2.9], act: 'cheer', gaze: SCREEN} as PersonP,
                    {who: 'redhero', p: [112.6, 0, -1.2], act: 'proud', gaze: SCREEN} as PersonP); break;
    case 'fire':   P.push({who: 'redhero', p: [4.5, 0, 6.8], act: 'point', gaze: [0.5, 6.4, 10.2]} as PersonP,
                    {who: 'youngwoman', p: [10 - 0.028 * lf, 0, 6.9], act: 'walk', expr: 'happy', bg: true} as PersonP,
                    {who: 'man', p: [-14 + 0.03 * lf, 0, 6.7], act: 'walk', expr: 'neutral', bg: true} as PersonP); break;
    case 'phones': P.push({who: 'exec', p: [64, 0, -5.9], act: 'slump', expr: 'surprised', gaze: [64, 1.2, -3.8]} as PersonP,
                    {who: 'redhero', p: [67.3, 0, -2.4], act: 'cross', gaze: [64, 1.2, -3.8]} as PersonP,
                    ...SUITS.map(([w, x, z]) => ({who: w as any, p: [x, 0, z] as V3, act: 'lookSide', expr: 'surprised', gaze: [64, 1.2, -3.8]} as PersonP)),
                    {who: 'reyn', p: [66.9, 0, -1.3], act: 'point', expr: 'smirk', gaze: [64, 1.7, -5.9]} as PersonP); break;
    case 'who':    P.push(...crowd('gamer'), {who: 'gamer', p: [114.8, 0, 0.8], act: 'point', expr: 'surprised', gaze: 'cam'} as PersonP,
                    {who: 'redhero', p: [112.6, 0, -1.2], act: 'proud', gaze: SCREEN} as PersonP); break;
    case 'caves':  P.push({who: 'exec', p: [64, 0, -5.9], act: 'present', expr: 'proud', gaze: [64, 1.4, -3.4]} as PersonP,
                    {who: 'redhero', p: [67.3, 0, -2.4], act: 'cheer', gaze: [64, 1.4, -3.4]} as PersonP,
                    ...SUITS.map(([w, x, z]) => ({who: w as any, p: [x, 0, z] as V3, act: 'idle', expr: 'neutral', gaze: [64, 1.4, -3.4]} as PersonP)),
                    {who: 'reyn', p: [66.9, 0, -1.3], act: 'idle', expr: 'grin', gaze: [64, 1.4, -3.4]} as PersonP); break;
    case 'opens':  P.push({who: 'reyn', p: [-23.5, 0, 6.8], act: 'proud', expr: 'grin', gaze: 'cam'} as PersonP,
                    {who: 'redhero', p: [-22.3, 0, 7.0], act: 'proud', gaze: 'cam'} as PersonP,
                    ...QUEUE.map(([w, x]) => ({who: w as any, p: [x, 0, 6.4] as V3, act: 'cheer', expr: 'happy', gaze: [-23.5, 1.7, 6.8]} as PersonP))); break;
    case 'yousee': P.push(
                    {who: 'woman', p: [-20.3, 0, 6.4], act: 'point', expr: 'happy', gaze: POSTER} as PersonP,
                    {who: 'man', p: [-19.4, 0, 6.4], act: 'point', expr: 'grin', gaze: POSTER} as PersonP,
                    {who: 'youngwoman', p: [-18.5, 0, 6.4], act: 'cheer', expr: 'happy', gaze: POSTER} as PersonP,
                    {who: 'grandma', p: [-17.6, 0, 6.4], act: 'point', expr: 'happy', gaze: POSTER} as PersonP,
                    {who: 'kid', p: [-16.7, 0, 6.4], act: 'bounce', expr: 'happy', gaze: POSTER} as PersonP); break;
    case 'confess':P.push({who: 'reyn', p: [-23.5, 0, 6.9], ...seq(lf, [[0, 'talk', 'smirk'], [50, 'think', 'smirk']])} as PersonP); break;
    case 'sting':  P.push({who: 'reyn', p: [-23.5, 0, 6.9], act: 'idle', expr: 'grin', gaze: 'cam'} as PersonP,
                    {who: 'redhero', p: [-21.3, 0, 8.2], act: 'cross', gaze: 'cam'} as PersonP); break;
  }
  if (s.name === 'fire') K.push(carOn([[0, -30, 15.6], [62, 8, 15.6]], lf, '#e8b234'));   // the taxi crossing the deep background (F4)
  autoGaze(P, Mt);
  return {people: P, carts: [], extra: [], cars: K, meters: Mt, things: {}, clock: 21.5 + f / 30 / 120, nStoryCars: K.length};
}
