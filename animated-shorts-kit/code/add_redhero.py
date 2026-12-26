#!/usr/bin/env python3
"""Add 'redhero' — the movie's star (masked red mercenary) — to the engine hero pack (user request 2026-12-07)."""
p = 'src/engine/chars/heroes.ts'
s = open(p).read()
n = 0
def rep(old, new):
    global s, n
    assert old in s, f'NOT FOUND: {old[:70]!r}'
    s = s.replace(old, new, 1)
    n += 1

rep("export type HeroId = 'ironman' | 'spiderman' | 'hulk' | 'thor' | 'groot' | 'captain';",
    "export type HeroId = 'ironman' | 'spiderman' | 'hulk' | 'thor' | 'groot' | 'captain' | 'redhero';")
rep("export const HERO_IDS: HeroId[] = ['ironman', 'spiderman', 'hulk', 'thor', 'groot', 'captain'];",
    "export const HERO_IDS: HeroId[] = ['ironman', 'spiderman', 'hulk', 'thor', 'groot', 'captain', 'redhero'];")
rep("export const MASKED: string[] = ['ironman', 'spiderman'];",
    "export const MASKED: string[] = ['ironman', 'spiderman', 'redhero'];")
rep("const CA_BLUE = '#2f4d8f', CA_RED = '#b02a30', CA_WHITE = '#f4efe6';",
    "const CA_BLUE = '#2f4d8f', CA_RED = '#b02a30', CA_WHITE = '#f4efe6';\n" +
    "const RH_RED = '#c22a30', RH_DEEP = '#8e1a20', RH_DARK = '#23202a', RH_LENS = '#f4f0ea';   // the leaked movie's star (08_the_leak)")
rep("  captain:  {skin: '#f2d6bd', hair: '#7a4a2a', hairStyle: 'part', outfit: 'suit', main: CA_BLUE, second: CA_WHITE, accent: CA_RED, limbCol: CA_BLUE, armCol: CA_BLUE, scale: 1.02, shoe: '#74402a'},\n};",
    "  captain:  {skin: '#f2d6bd', hair: '#7a4a2a', hairStyle: 'part', outfit: 'suit', main: CA_BLUE, second: CA_WHITE, accent: CA_RED, limbCol: CA_BLUE, armCol: CA_BLUE, scale: 1.02, shoe: '#74402a'},\n" +
    "  redhero:  {skin: RH_RED, hair: RH_RED, hairStyle: 'part', outfit: 'suit', main: RH_RED, second: RH_DARK, accent: RH_DARK, limbCol: RH_RED, armCol: RH_RED, scale: 0.99, shoe: RH_DARK},\n};")
rep("  captain:   {w: 1.02, h: 0.98, jaw: 0.07, sq: 2.3, sk: -0.02, lean: 0.0, tilt: 0.0},       // honest ball\n};",
    "  captain:   {w: 1.02, h: 0.98, jaw: 0.07, sq: 2.3, sk: -0.02, lean: 0.0, tilt: 0.0},       // honest ball\n" +
    "  redhero:   {w: 1.01, h: 0.99, jaw: 0.04, sq: 2.2, sk: 0.02, lean: 0.01, tilt: -0.06},     // slim, chin up\n};")

head = '''
const redheroHead: HeadFn = (g, view, rx, ry, io) => {
  // full red mask + a dark thief-band across the eye zone, white lenses inside, seam lines down the crown
  const sd = view === 'side';
  if (view === 'back') { g.beginPath(); ell(g, 0, 0, rx * 1.02, ry * 1.0); fi(g, RH_RED, io, 0.012);
    ln(g, [[0, -ry * 0.98], [0, -ry * 0.2]], 0.005, 'rgba(60,10,14,.5)'); return; }
  g.beginPath(); ell(g, 0, 0, rx * 1.03, ry * 1.01); fi(g, RH_RED, io, 0.012);   // the mask
  // dark band across the eyes (front: full band; side: front slice)
  g.beginPath();
  if (sd) { g.moveTo(rx * 0.05, -ry * 0.42); g.lineTo(rx * 0.98, -ry * 0.3); g.lineTo(rx * 0.96, ry * 0.14); g.lineTo(rx * 0.05, ry * 0.1); g.closePath(); }
  else { g.moveTo(-rx * 0.98, -ry * 0.32); g.quadraticCurveTo(0, -ry * 0.5, rx * 0.98, -ry * 0.32);
    g.lineTo(rx * 0.94, ry * 0.14); g.quadraticCurveTo(0, ry * 0.3, -rx * 0.94, ry * 0.14); g.closePath(); }
  fi(g, RH_DARK, io, 0.011);
  // white lenses with ink rims
  for (const sg of sd ? [1] : [-1, 1]) {
    g.save(); g.translate(sd ? rx * 0.42 : sg * rx * 0.38, -ry * 0.09); g.rotate(sd ? 0.12 : -sg * 0.14);
    g.beginPath(); g.moveTo(-0.03, -0.045); g.quadraticCurveTo(0.035, -0.052, 0.032, 0.006); g.quadraticCurveTo(0.028, 0.042, -0.022, 0.034);
    g.quadraticCurveTo(-0.048, 0.008, -0.03, -0.045); g.closePath(); fi(g, RH_LENS, io, 0.01); g.restore();
  }
  // crown seams + a stitched brow nick (rude-mouth mercenary, not a web-slinger)
  ln(g, [[0, -ry * 1.0], [0, -ry * 0.42]], 0.005, 'rgba(60,10,14,.55)');
  if (!sd) for (const x of [-rx * 0.5, rx * 0.5]) ln(g, [[x, -ry * 0.92], [x * 0.82, -ry * 0.44]], 0.0045, 'rgba(60,10,14,.45)');
  if (view === 'front') ln(g, [[-rx * 0.16, -ry * 0.46], [rx * 0.1, -ry * 0.42]], 0.007, RH_DEEP);
};

const redheroBody: BodyFn = (g, view, top, bot, io) => {
  const sd = view === 'side', fx = sd ? 0.09 : 0;
  // chest strap diagonally across the red torso
  ln(g, [[fx - 0.15, top + 0.04], [fx + 0.14, top + 0.3]], 0.022, RH_DARK);
  ln(g, [[fx - 0.15, top + 0.04], [fx + 0.14, top + 0.3]], 0.005, io.ink);
  // utility belt with two pouches
  ln(g, [[-0.5, -0.02], [0.5, -0.02]], 0.026, RH_DARK); ln(g, [[-0.5, -0.02], [0.5, -0.02]], 0.006, io.ink);
  g.beginPath(); g.rect(fx - 0.12, top + 0.4, 0.09, 0.1); fi(g, RH_DARK, io, 0.008);
  g.beginPath(); g.rect(fx + 0.05, top + 0.41, 0.075, 0.085); fi(g, RH_DARK, io, 0.008);
  // thigh strap + shin guard hint (side shows one, front both legs)
  for (const sg of sd ? [1] : [-1, 1]) { ln(g, [[sg * 0.09, top + 0.55], [sg * 0.11, top + 0.66]], 0.014, RH_DARK); }
};
'''
rep("export const HERO_HEAD: Record<HeroId, HeadFn> = {ironman: ironmanHead, spiderman: spidermanHead, hulk: hulkHead, thor: thorHead, groot: grootHead, captain: captainHead};",
    head + "\nexport const HERO_HEAD: Record<HeroId, HeadFn> = {ironman: ironmanHead, spiderman: spidermanHead, hulk: hulkHead, thor: thorHead, groot: grootHead, captain: captainHead, redhero: redheroHead};")
rep("export const HERO_BODY: Record<HeroId, BodyFn> = {ironman: ironmanBody, spiderman: spidermanBody, hulk: hulkBody, thor: thorBody, groot: grootBody, captain: captainBody};",
    "export const HERO_BODY: Record<HeroId, BodyFn> = {ironman: ironmanBody, spiderman: spidermanBody, hulk: hulkBody, thor: thorBody, groot: grootBody, captain: captainBody, redhero: redheroBody};")

open(p, 'w').write(s)
print(f'redhero added to the hero pack: {n} edits')
