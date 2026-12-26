// 08_the_leak camera: POV drama per DYNAMIC_WORLD_RULES F2 — a low-angle hook up at the studio tower,
// a whip into the boardroom, a dolly along the archive shelf, a ground-level push at the flaring screen,
// a drone crane down the neon avenue, KICKS on the number slams, paparazzi FLASHES, a crane-up reveal at the end.
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {SHOT_REAL as R, T} from '../../engine/core/clock';

export const PROPS: Props = {
  stark: [[6.25, 20, 1.5], [7, 14, 2.6]],            // the STARK tower seen above the street wall (sign included)
  notower: [[66.6, 1.35, -3.25], [0.4, 0.35, 0.35]],  // the NO memo tower on the boardroom table
  phones: [[63.9, 1.0, -3.8], [1.2, 0.12, 0.6]],    // the ringing-phone pile on the table
  greenlit: [[64, 1.55, -3.4], [0.8, 0.4, 0.2]],     // the GREENLIT slam panel
  shelfA: [[86.2, 1.5, -5.3], 0.55],                 // the far archive shelf (dolly start)
  reel: [[90, 1.18, -5.2], 0.3],                     // the glowing test reel
  screen: [[112, 3.5, -9.55], [2.2, 1.4, 0.1]],      // the comic-con screen (framed part — the full screen overflows)
  marquee: [[-23.5, 5.8, 4.52], [3.45, 1.0, 0.2]],    // the PREMIERE TONIGHT marquee
  money: [[-23.5, 7.9, 4.5], [2.6, 0.7, 0.2]],      // the $132,000,000 slam board (box covers the rotated corners)
  avenue: [[0, 2, 14], [5, 1.8, 3]],                  // the neon avenue axis (the drone crane's subject)
};

export const TAKES: Take[] = [
  {name: 'hook', why: 'LOW ANGLE: the actor tiny below the looming studio tower', keys: [
    K(R.hook, ['prop:stark', 'reyn'], 'FS', 80, -13, 46, {settle: [0.05, 0.4], push: 1.05, occOK: true, dof: 5})]},
  {name: 'hero', why: 'the whip-pan lands here: the actor pitching at the long table', keys: [
    K(R.hero, 'reyn', 'MS', 8, 6, 40, {settle: [0.05, 0.35], push: 1.08})]},
  {name: 'boss', why: 'off-center MCU: the boss and his whole argument — the NO tower', keys: [
    K(R.boss, 'exec', 'MCU', -4, 5, 38, {sx: 0.18, settle: [0.05, 0.3]})]},
  {name: 'shelf', why: 'dolly along the archive shelves to the glowing reel', keys: [
    K(R.shelf, 'prop:shelfA', 'MS', 8, 4, 42, {why: 'dolly along the shelf row'}),
    K(R.shelf + 1.7, 'prop:reel', 'WS', -6, 3, 38, {move: 'dolly', push: 1.05, why: 'the reel nobody released'})]},
  {name: 'con', why: 'GROUND LEVEL up through the crowd at the flaring screen', keys: [
    K(R.con, ['prop:screen', 'ironman', 'captain', 'thor', 'redhero'], 'MS', 0, -4, 46, {settle: [0.06, 0.35]})]},
  {name: 'fire', why: 'drone crane down the neon avenue as the counters climb', keys: [
    K(R.fire, 'pos:0,4,10,5', 'WS', -95, 18, 50, {crane: -10, settle: [0.05, 0.4]})]},
  {name: 'phones', why: 'the boss buried under ringing phones, strobes through the window', keys: [
    K(R.phones, ['exec', 'prop:phones'], 'FS', -6, 10, 44, {sx: -0.12, settle: [0.05, 0.3]})]},
  {name: 'who', why: 'the crowd member turns: wait — WHO leaked it?', keys: [
    K(R.who, 'gamer', 'MCU', 2, 4, 38, {push: 1.06})]},
  {name: 'caves', why: 'the boss stamps it — the GREENLIT slam', keys: [
    K(R.caves, 'exec', 'MCU', 6, 5, 38, {settle: [0.05, 0.3]}),
    K(R.caves + 1.2, 'prop:greenlit', 'MCU', 4, 12, 36, {move: 'dolly', push: 1.1})]},
  {name: 'opens', why: 'the premiere: red carpet, marquee bulbs, then the number SLAM (3/4 from the street)', keys: [
    K(R.opens, ['prop:marquee', 'reyn', 'redhero'], 'FS', 48, 6, 44, {settle: [0.05, 0.35], occOK: true}),
    K(R.opens + 1.5, 'prop:money', 'MCU', 26, -6, 40, {move: 'dolly', push: 1.03, occOK: true, dof: 3})]},
  {name: 'yousee', why: 'the queue outside the window — the audience that settles the argument', keys: [
    K(R.yousee, ['woman', 'youngwoman', 'man', 'grandma', 'kid'], 'FS', 25, 6, 46, {settle: [0.05, 0.35], arc: 8})]},
  {name: 'confess', why: 'a decade later on the carpet, then the crane-up reveal', keys: [
    K(R.confess, 'reyn', 'MCU', -6, 2, 38, {settle: [0.04, 0.3], push: 1.05}),
    K(R.confess + 1.7, 'prop:marquee', 'FS', 20, 4, 42, {move: 'pan', occOK: true, why: 'crane up to the marquee burning above him'})]},
  {name: 'sting', why: 'the confession — his smile the last thing lit', keys: [
    K(R.sting, 'reyn', 'MCU', -6, 2, 36, {settle: [0.04, 0.3], push: 1.1, dof: 26})]},
];

// F3 motion energy: kicks on the number slams and the greenlight (z = small fov punch fraction)
export const KICKS: Kick[] = [
  {t: T('hook', 'leaked'), a: 0.35, z: 0.02},
  {t: T('phones', 'million'), a: 0.4, z: 0.022},
  {t: T('phones', 'five'), a: 0.45, z: 0.022},
  {t: T('phones', 'ringing'), a: 0.5, z: 0.025},
  {t: T('caves', 'caves'), a: 0.5, z: 0.03},
  {t: T('opens', 'million'), a: 0.9, z: 0.05},
];
// F5: whips into the interior cuts (the energy the reference gets from dissolves)
export const WHIPS: Whip[] = [
  {t: R.hero + 0.04, s: 1.0},    // the whip into the boardroom
  {t: R.con + 0.02, s: -0.85},  // the whip into the hall as the footage appears
];
// F3: phone strobes through the boardroom window + paparazzi flashes at the premiere
export const FLASHES: Flash[] = [
  {t: R.phones + 0.4, a: 0.4}, {t: R.phones + 1.1, a: 0.45}, {t: R.phones + 1.8, a: 0.4}, {t: R.phones + 2.5, a: 0.5},
  {t: R.opens + 0.4, a: 0.5}, {t: R.opens + 1.0, a: 0.6}, {t: R.opens + 1.6, a: 0.5}, {t: R.opens + 2.2, a: 0.6}, {t: R.opens + 2.8, a: 0.5},
];
