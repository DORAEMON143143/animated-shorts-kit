// 08_the_leak cast: NEW characters approved by the user (creativity allowed for the story's leads).
// Registered into the shared rig at load — the same Look/Shape language as the engine cast, so lighting,
// poses, gaze and the framing solver all treat them like any library character.
//  reyn  — the actor (the star): dark swept hair, RED jacket (he fought for the red-suited hero), no hat.
//  exec  — the studio boss: silver hair, glasses, heavy charcoal power-suit, looms over reyn.
//  suit1 / suit2 — modern boardroom suits (the 1930s fedora extras would be an anachronism here).
import {LOOKS, SHAPES} from '../../engine/chars/charparts';

const LOOK = LOOKS as Record<string, any>, SHAPE = SHAPES as Record<string, any>;

LOOK.reyn = {skin: '#f0d2b6', hair: '#241a14', hairStyle: 'slick', outfit: 'suit', main: '#b02a30', second: '#f4ead6',
  accent: '#241a14', pants: '#2c2c34', scale: 1.0, shoe: '#1a1618'};
SHAPE.reyn = {w: 1.0, h: 1.0, jaw: 0.05, sq: 2.25, sk: 0.02, lean: -0.01, tilt: 0.05};   // narrow ball, chin up

LOOK.exec = {skin: '#f4dcc6', hair: '#b8b4b0', hairStyle: 'part', outfit: 'suit', main: '#3a3f4a', second: '#f4ead6',
  accent: '#d9a23a', pants: '#343945', glasses: true, wide: 1.16, scale: 1.05, shoe: '#1a1618'};
SHAPE.exec = {w: 1.08, h: 0.95, jaw: 0.14, sq: 2.45, sk: 0.0, lean: 0.02, tilt: -0.1};   // heavy square jaw

LOOK.suit1 = {skin: '#8a5a3c', hair: '#1e1612', hairStyle: 'part', outfit: 'suit', main: '#2e3c62', second: '#f4ead6',
  accent: '#8a2a2a', pants: '#26324e', scale: 1.0, shoe: '#16161c'};
SHAPE.suit1 = {w: 1.02, h: 0.97, jaw: 0.08, sq: 2.3, sk: 0.0, lean: 0.0, tilt: 0.08};

LOOK.suit2 = {skin: '#fbeadb', hair: '#3a2a22', hairStyle: 'bob', outfit: 'suit', main: '#5a5866', second: '#f4ead6',
  accent: '#2f6f73', pants: '#4a4a58', scale: 0.98, shoe: '#2a1d1a'};
SHAPE.suit2 = {w: 1.0, h: 0.98, jaw: -0.02, sq: 2.15, sk: -0.02, lean: -0.014, tilt: 0.1};

export const LEAD = 'reyn', BOSS = 'exec';
