// MARVEL hero pack — in library/characters since 2026-12-07 (user-approved 2026-12-06).
// Style = the cast's flat cut-out look: ball heads, dot eyes, ink outlines, costume = identity, dark ink outline heavier
// on the lower edge. Iron Man / Spider-Man are MASKED (their eyes are painted into the mask; the rig skips face layers).
// Thor / Hulk / Captain America keep the standard expressive face (eyes, brows, mouth all work).
export type View = 'front' | 'side' | 'back';

export type HeroId = 'ironman' | 'spiderman' | 'hulk' | 'thor' | 'groot' | 'captain' | 'redhero';
export const HERO_IDS: HeroId[] = ['ironman', 'spiderman', 'hulk', 'thor', 'groot', 'captain', 'redhero'];
export const MASKED: string[] = ['ironman', 'spiderman', 'redhero'];

export type HeroLook = {
  skin: string; hair: string; hairStyle: 'part' | 'bob' | 'bun' | 'slick' | 'kid' | 'wave';
  outfit: 'suit' | 'vest' | 'overalls' | 'dress' | 'kid';   // silhouette family only; paint is HERO_BODY
  main: string; second: string; accent: string; limbCol?: string; armCol?: string;
  bigArms?: boolean; scale?: number; headK?: number; wide?: number; shoe?: string;
};
export type HeroShape = {w: number; h: number; jaw: number; sq: number; sk: number; lean: number; tilt: number};

// ---- palette (from the real suits, muted into the kit's flat-ink family) ----
const IM_RED = '#b02229', IM_GOLD = '#c9a23c', IM_GLOW = '#cdeaff', IM_DEEP = '#8c1a20';
const SP_RED = '#bf2530', SP_BLUE = '#2a4180', SP_LENS = '#eef2f6';
const HU_SKIN = '#6da24f', HU_DARK = '#55803c', HU_PURP = '#4b3f82', HU_HAIR = '#14181c';
const TH_HAIR = '#d8a542', TH_ARMOR = '#5d6270', TH_CAPE = '#9e2130', TH_SILVER = '#c9ccd2';
const GR_BARK = '#6b4f33', GR_DARK = '#523a24', GR_MOSS = '#546b36';
const CA_BLUE = '#2f4d8f', CA_RED = '#b02a30', CA_WHITE = '#f4efe6';
const RH_RED = '#c22a30', RH_DEEP = '#8e1a20', RH_DARK = '#23202a', RH_LENS = '#f4f0ea';   // the leaked movie's star (08_the_leak)

export const HERO_LOOKS: Record<HeroId, HeroLook> = {
  ironman:  {skin: IM_RED, hair: '#141416', hairStyle: 'part', outfit: 'suit', main: IM_RED, second: IM_GOLD, accent: IM_GOLD, limbCol: IM_RED, armCol: IM_RED, wide: 1.06, shoe: IM_GOLD},
  spiderman:{skin: SP_RED, hair: SP_RED, hairStyle: 'part', outfit: 'suit', main: SP_RED, second: SP_BLUE, accent: '#101418', limbCol: SP_BLUE, armCol: SP_RED, scale: 0.98, shoe: SP_RED},
  hulk:     {skin: HU_SKIN, hair: HU_HAIR, hairStyle: 'part', outfit: 'overalls', main: HU_SKIN, second: HU_PURP, accent: HU_DARK, limbCol: HU_SKIN, armCol: HU_SKIN, bigArms: true, wide: 1.35, scale: 1.16, headK: 0.92, shoe: HU_SKIN},
  thor:     {skin: '#f2d6bd', hair: TH_HAIR, hairStyle: 'wave', outfit: 'suit', main: TH_ARMOR, second: TH_SILVER, accent: TH_CAPE, limbCol: TH_ARMOR, armCol: TH_ARMOR, wide: 1.1, scale: 1.02, shoe: TH_ARMOR},
  groot:    {skin: GR_BARK, hair: GR_MOSS, hairStyle: 'wave', outfit: 'overalls', main: GR_BARK, second: GR_MOSS, accent: GR_DARK, limbCol: GR_BARK, armCol: GR_BARK, bigArms: true, wide: 1.12, scale: 1.05, headK: 1.03, shoe: GR_DARK},
  captain:  {skin: '#f2d6bd', hair: '#7a4a2a', hairStyle: 'part', outfit: 'suit', main: CA_BLUE, second: CA_WHITE, accent: CA_RED, limbCol: CA_BLUE, armCol: CA_BLUE, scale: 1.02, shoe: '#74402a'},
  redhero:  {skin: RH_RED, hair: RH_RED, hairStyle: 'part', outfit: 'suit', main: RH_RED, second: RH_DARK, accent: RH_DARK, limbCol: RH_RED, armCol: RH_RED, scale: 0.99, shoe: RH_DARK},
};

export const HERO_SHAPES: Record<HeroId, HeroShape> = {
  ironman:   {w: 1.04, h: 0.99, jaw: 0.09, sq: 2.4, sk: 0.0, lean: 0.0, tilt: 0.0},        // square helmet
  spiderman: {w: 1.03, h: 0.97, jaw: 0.02, sq: 2.15, sk: 0.02, lean: 0.012, tilt: -0.08},   // slim round
  hulk:      {w: 1.06, h: 0.96, jaw: 0.14, sq: 2.5, sk: 0.0, lean: 0.01, tilt: 0.0},        // heavy square jaw
  thor:      {w: 1.04, h: 0.98, jaw: 0.1, sq: 2.35, sk: 0.0, lean: -0.012, tilt: 0.04},     // wide, upright
  groot:     {w: 1.0, h: 1.03, jaw: -0.04, sq: 2.05, sk: 0.0, lean: 0.014, tilt: 0.0},      // elongated
  captain:   {w: 1.02, h: 0.98, jaw: 0.07, sq: 2.3, sk: -0.02, lean: 0.0, tilt: 0.0},       // honest ball
  redhero:   {w: 1.01, h: 0.99, jaw: 0.04, sq: 2.2, sk: 0.02, lean: 0.01, tilt: -0.06},     // slim, chin up
};

// ------------------------------------------------------------------ paint helpers
type G = CanvasRenderingContext2D;
type IO = {ink: string; out: number};
const ell = (g: G, x: number, y: number, rx: number, ry: number) => g.ellipse(x, y, Math.max(rx, 1e-4), Math.max(ry, 1e-4), 0, 0, Math.PI * 2);
const fi = (g: G, col: string, io: IO, w = 0.0135) => { g.fillStyle = col; g.fill(); g.lineWidth = w; g.strokeStyle = io.ink; g.stroke(); };
const ln = (g: G, pts: [number, number][], w: number, col: string) => { g.beginPath(); g.moveTo(pts[0][0], pts[0][1]); for (const p of pts.slice(1)) g.lineTo(p[0], p[1]); g.lineWidth = w; g.strokeStyle = col; g.stroke(); };
const wobble = (g: G, pts: [number, number][], w: number, col: string) => {   // hand-drawn curve through points
  g.beginPath(); g.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) { const a = pts[i - 1], b = pts[i]; g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }
  g.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); g.lineWidth = w; g.strokeStyle = col; g.stroke();
};

// ------------------------------------------------------------------ HEAD paint (runs inside headTex, after the ball)
export type HeadFn = (g: G, view: View, rx: number, ry: number, io: IO) => void;

const ironmanHead: HeadFn = (g, view, rx, ry, io) => {
  const sd = view === 'side' ? 1 : 0;
  // helmet shell: red, slightly proud of the ball
  g.beginPath(); ell(g, 0, 0, rx * 1.05, ry * 1.02); fi(g, IM_RED, io);
  g.beginPath(); ell(g, 0, -ry * 0.45, rx * 0.94, ry * 0.5); g.fillStyle = IM_DEEP; g.fill();   // brow band
  // gold faceplate (front view full, side view the front slice)
  g.beginPath();
  if (view === 'back') { ell(g, 0, 0, rx * 0.3, ry * 0.3); fi(g, IM_GOLD, io, 0.01); return; }
  if (sd) { g.moveTo(rx * 0.1, -ry * 0.55); g.quadraticCurveTo(rx * 1.0, -ry * 0.4, rx * 0.9, ry * 0.1); g.quadraticCurveTo(rx * 0.8, ry * 0.75, rx * 0.15, ry * 0.72); g.closePath(); }
  else { g.moveTo(-rx * 0.62, -ry * 0.5); g.quadraticCurveTo(0, -ry * 0.62, rx * 0.62, -ry * 0.5); g.quadraticCurveTo(rx * 0.66, ry * 0.1, 0, ry * 0.66); g.quadraticCurveTo(-rx * 0.66, ry * 0.1, -rx * 0.62, -ry * 0.5); g.closePath(); }
  fi(g, IM_GOLD, io);
  // eye slits: glowing white-blue, angled like the suit
  for (const s of view === 'side' ? [1] : [-1, 1]) {
    g.save(); g.translate(s * rx * 0.3, -ry * 0.12); g.rotate(s * -0.28);
    g.beginPath(); ell(g, 0, 0, 0.052 * rx * 4, 0.02 * ry * 4); fi(g, IM_GLOW, io, 0.008);
    g.restore();
  }
  // mouth vent + chin seam
  ln(g, [[-rx * 0.14, ry * 0.34], [rx * 0.14, ry * 0.34]], 0.006, io.ink);
  ln(g, [[-rx * 0.1, ry * 0.44], [rx * 0.1, ry * 0.44]], 0.006, io.ink);
  if (!sd) ln(g, [[0, -ry * 0.55], [0, ry * 0.66]], 0.005, 'rgba(20,20,22,.4)');   // centre seam
};

const spidermanHead: HeadFn = (g, view, rx, ry, io) => {
  if (view === 'back') { g.beginPath(); ell(g, 0, 0, rx * 1.02, ry * 0.99); fi(g, SP_RED, io, 0.012); return; }
  g.beginPath(); ell(g, 0, 0, rx * 1.03, ry * 1.0); fi(g, SP_RED, io, 0.012);   // the mask
  // web: radial spokes from the brow bridge + cross arcs (thin, like the suit's print)
  const cx = view === 'side' ? rx * 0.45 : 0, cy = -ry * 0.28;
  g.lineWidth = 0.0042; g.strokeStyle = 'rgba(26,22,28,.6)';
  for (let i = 0; i < 9; i++) { const a = Math.PI * (0.15 + 1.2 * i / 8); g.beginPath(); g.moveTo(cx, cy); g.lineTo(cx + Math.cos(a) * rx * 1.05, cy + Math.sin(a) * ry * 1.05); g.stroke(); }
  for (const r of [0.36, 0.62, 0.88]) { g.beginPath(); g.ellipse(cx, cy, rx * r * 1.35, ry * r * 1.35, 0, Math.PI * 0.18, Math.PI * 1.02); g.stroke(); }
  // lenses: big white rounded teardrops, tilted like the suit's eyes
  for (const s of view === 'side' ? [1] : [-1, 1]) {
    g.save(); g.translate(view === 'side' ? rx * 0.28 : s * rx * 0.34, -ry * 0.06); g.rotate(view === 'side' ? 0.1 : -s * 0.22);
    g.beginPath(); g.moveTo(-0.028, -0.05); g.quadraticCurveTo(0.032, -0.058, 0.03, 0.005); g.quadraticCurveTo(0.026, 0.04, -0.02, 0.032); g.quadraticCurveTo(-0.045, 0.01, -0.028, -0.05); g.closePath();
    fi(g, SP_LENS, io, 0.011); g.lineWidth = 0.0045; g.strokeStyle = 'rgba(26,22,28,.85)'; g.stroke();
    g.restore();
  }
};

const hulkHead: HeadFn = (g, view, rx, ry, io) => {
  // green skin ball (repaint), then black mop
  g.beginPath(); ell(g, 0, 0, rx * 1.0, ry * 0.98); fi(g, HU_SKIN, io);
  if (view === 'back') { g.beginPath(); g.ellipse(0, -ry * 0.05, rx * 1.05, ry * 0.95, 0, Math.PI, Math.PI * 2); fi(g, HU_HAIR, io); return; }
  const P = () => { g.moveTo(-rx * 1.02, view === 'side' ? ry * 0.05 : -ry * 0.06); g.ellipse(0, -ry * 0.06, rx * 1.05, ry * 0.95, 0, Math.PI, Math.PI * 2); g.lineTo(rx * 0.6, -ry * 0.35); g.quadraticCurveTo(0, -ry * 0.75, -rx * 0.5, -ry * 0.42); g.closePath(); };
  g.beginPath(); P(); fi(g, HU_HAIR, io);
  wobble(g, [[-rx * 0.5, -ry * 0.42], [-rx * 0.1, -ry * 0.62], [rx * 0.45, -ry * 0.4]], 0.005, 'rgba(20,24,28,.5)');
  if (view === 'side') { g.beginPath(); ell(g, -rx * 0.18, ry * 0.1, 0.03, 0.042); fi(g, HU_DARK, io, 0.008); }
};

const thorHead: HeadFn = (g, view, rx, ry, io) => {
  // long blond hair (behind-the-ball volume + cap + side locks), short beard leaving the mouth clear
  if (view === 'front') { g.beginPath(); ell(g, 0, -ry * 0.55, rx * 1.1, ry * 0.62); fi(g, '#c99737', io); }   // mass behind
  const hair = () => {
    g.moveTo(-rx * 1.08, -ry * 0.1); g.ellipse(0, -ry * 0.08, rx * 1.07, ry * 1.04, 0, Math.PI, Math.PI * 2);
    if (view !== 'back') { g.lineTo(rx * 0.98, ry * 0.9); g.quadraticCurveTo(rx * 0.8, ry * 1.3, rx * 0.55, ry * 0.75); g.quadraticCurveTo(rx * 0.4, -ry * 0.3, rx * 0.3, -ry * 0.5);
      g.lineTo(-rx * 0.3, -ry * 0.5); g.quadraticCurveTo(-rx * 0.4, -ry * 0.3, -rx * 0.55, ry * 0.75); g.quadraticCurveTo(-rx * 0.8, ry * 1.3, -rx * 0.98, ry * 0.9); }
    g.closePath();
  };
  g.beginPath(); hair(); fi(g, TH_HAIR, io);
  if (view === 'side') { ln(g, [[rx * 0.1, -ry * 0.6], [rx * 0.5, -ry * 0.3]], 0.006, 'rgba(120,84,26,.5)'); }
  if (view === 'front') { wobble(g, [[-rx * 0.55, -ry * 0.5], [-rx * 0.2, -ry * 0.68], [rx * 0.5, -ry * 0.42]], 0.005, 'rgba(120,84,26,.45)'); }
  // beard along the jaw sides (mouth zone y 0.05..0.18 stays clear)
  if (view !== 'back') {
    g.beginPath();
    g.moveTo(-rx * 0.95, ry * 0.25); g.quadraticCurveTo(-rx * 0.75, ry * 0.85, -rx * 0.3, ry * 0.9);
    g.lineTo(-rx * 0.22, ry * 0.6); g.lineTo(-rx * 0.16, ry * 0.42); g.quadraticCurveTo(-rx * 0.55, ry * 0.35, -rx * 0.95, ry * 0.25); g.closePath(); fi(g, '#c99737', io, 0.009);
    g.beginPath();
    g.moveTo(rx * 0.95, ry * 0.25); g.quadraticCurveTo(rx * 0.75, ry * 0.85, rx * 0.3, ry * 0.9);
    g.lineTo(rx * 0.22, ry * 0.6); g.lineTo(rx * 0.16, ry * 0.42); g.quadraticCurveTo(rx * 0.55, ry * 0.35, rx * 0.95, ry * 0.25); g.closePath(); fi(g, '#c99737', io, 0.009);
    ln(g, [[-rx * 0.16, ry * 0.42], [0, ry * 0.5], [rx * 0.16, ry * 0.42]], 0.009, '#c99737');   // chin stubble hint
  }
};

const grootHead: HeadFn = (g, view, rx, ry, io) => {
  // bark ball + grain + moss tuft
  g.beginPath(); ell(g, 0, 0, rx * 1.02, ry * 1.0); fi(g, GR_BARK, io);
  wobble(g, [[-rx * 0.5, -ry * 0.8], [-rx * 0.42, -ry * 0.1], [-rx * 0.5, ry * 0.6]], 0.007, GR_DARK);
  wobble(g, [[rx * 0.55, -ry * 0.75], [rx * 0.45, -ry * 0.05], [rx * 0.55, ry * 0.65]], 0.007, GR_DARK);
  wobble(g, [[-rx * 0.12, -ry * 0.85], [-rx * 0.06, -ry * 0.1], [-rx * 0.12, ry * 0.7]], 0.005, GR_DARK);
  if (view !== 'back') { g.beginPath(); ell(g, rx * 0.2, ry * 0.2, 0.022, 0.03); fi(g, GR_DARK, io, 0.006); }   // knot
  // moss tufts on the crown
  for (const [x, r] of [[-0.35, 0.055], [0, 0.07], [0.35, 0.05]] as [number, number][]) { g.beginPath(); ell(g, x * rx, -ry * (0.95 + r), rx * r, ry * r * 1.2); fi(g, GR_MOSS, io, 0.008); }
};

const captainHead: HeadFn = (g, view, rx, ry, io) => {
  if (view === 'back') { g.beginPath(); g.ellipse(0, -ry * 0.05, rx * 1.05, ry * 0.95, 0, Math.PI, Math.PI * 2); fi(g, CA_BLUE, io); return; }
  // cowl: covers the crown down to the brow line with a widow's peak; eyes/brows/mouth stay rig-drawn
  const sd = view === 'side';
  const P = () => { g.moveTo(-rx * 1.0, -ry * 0.05); g.ellipse(0, -ry * 0.08, rx * 1.04, ry * 1.0, 0, Math.PI, Math.PI * 2);
    g.lineTo(sd ? rx * 0.7 : rx * 0.55, -ry * 0.12); g.quadraticCurveTo(sd ? rx * 0.5 : 0, -ry * 0.02, sd ? -rx * 0.4 : -rx * 0.55, -ry * 0.12); g.closePath(); };
  g.beginPath(); P(); fi(g, CA_BLUE, io);
  // the white A on the forehead (side: skip)
  if (!sd) {
    g.save(); g.translate(0, -ry * 0.52);
    g.beginPath(); g.moveTo(-0.032, 0.028); g.lineTo(-0.008, -0.03); g.lineTo(0.016, 0.028); g.lineTo(0.0, 0.028); g.moveTo(-0.022, 0.012); g.lineTo(0.012, 0.012);
    g.lineWidth = 0.009; g.strokeStyle = CA_WHITE; g.lineCap = 'round'; g.stroke(); g.restore();
    for (const s of [-1, 1]) { wobble(g, [[s * rx * 0.82, -ry * 0.35], [s * rx * 0.95, -ry * 0.3], [s * rx * 0.82, -ry * 0.25]], 0.008, CA_WHITE); }   // temple wings
  }
};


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

export const HERO_HEAD: Record<HeroId, HeadFn> = {ironman: ironmanHead, spiderman: spidermanHead, hulk: hulkHead, thor: thorHead, groot: grootHead, captain: captainHead, redhero: redheroHead};

// ------------------------------------------------------------------ BODY paint (runs inside bodyTex, clipped to the sack)
export type BodyFn = (g: G, view: View, top: number, bot: number, io: IO) => void;

const ironmanBody: BodyFn = (g, view, top, bot, io) => {
  const sd = view === 'side', fx = sd ? 0.08 : 0;
  // gold chest trapezoid + arc reactor
  g.beginPath(); g.moveTo(fx - 0.1, top + 0.02); g.lineTo(fx + 0.1, top + 0.02); g.lineTo(fx + 0.075, top + 0.26); g.lineTo(fx - 0.075, top + 0.26); g.closePath(); fi(g, IM_GOLD, io, 0.008);
  g.beginPath(); g.arc(fx, top + 0.115, 0.052, 0, 7); fi(g, IM_GOLD, io, 0.008);
  g.beginPath(); g.arc(fx, top + 0.115, 0.035, 0, 7); fi(g, IM_GLOW, io, 0.007);
  g.beginPath(); g.arc(fx, top + 0.115, 0.014, 0, 7); g.fillStyle = '#ffffff'; g.fill();
  // shoulder plates
  for (const s of sd ? [1] : [-1, 1]) { g.beginPath(); g.moveTo(fx + s * 0.13, top + 0.02); g.quadraticCurveTo(fx + s * 0.17, top + 0.08, fx + s * 0.13, top + 0.13); g.lineTo(fx + s * 0.06, top + 0.1); g.closePath(); fi(g, IM_GOLD, io, 0.007); }
  // belt + hip blocks
  ln(g, [[-0.5, -0.02], [0.5, -0.02]], 0.02, IM_GOLD); ln(g, [[-0.5, -0.02], [0.5, -0.02]], 0.006, io.ink);
  for (const x of [-0.06, 0.06]) { g.beginPath(); g.arc(fx + x, top + 0.32, 0.011, 0, 7); g.fillStyle = IM_GLOW; g.fill(); }
};

const spidermanBody: BodyFn = (g, view, top, bot, io) => {
  const sd = view === 'side', fx = sd ? 0.09 : 0;
  // sparse web print on the torso
  g.lineWidth = 0.004; g.strokeStyle = 'rgba(26,22,28,.5)';
  for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(-0.16 + fx, top + 0.05 + i * 0.075); g.quadraticCurveTo(fx, top + 0.09 + i * 0.075, 0.16 + fx, top + 0.05 + i * 0.075); g.stroke(); }
  for (const x of [-0.1, 0, 0.1]) { g.beginPath(); g.moveTo(fx + x, top + 0.03); g.lineTo(fx + x * 1.1, top + 0.3); g.stroke(); }
  // the spider emblem
  const sy = top + 0.115;
  g.beginPath(); ell(g, fx, sy, 0.016, 0.024); g.fillStyle = '#101418'; g.fill();
  g.lineWidth = 0.004; g.strokeStyle = '#101418';
  for (let k = 0; k < 4; k++) { const a = Math.PI * (0.25 + k * 0.5) + Math.PI; g.beginPath(); g.moveTo(fx, sy); g.quadraticCurveTo(fx + Math.cos(a) * 0.04, sy + Math.sin(a) * 0.04, fx + Math.cos(a) * 0.07, sy + Math.sin(a) * 0.07); g.stroke(); }
  // belt hint
  ln(g, [[-0.5, -0.02], [0.5, -0.02]], 0.012, '#101418');
};

const hulkBody: BodyFn = (g, view, top, bot, io) => {
  const sd = view === 'side', fx = sd ? 0.09 : 0;
  // bare chest: pec + ab hints (thin ink)
  wobble(g, [[fx - 0.12, top + 0.1], [fx - 0.02, top + 0.13], [fx - 0.12, top + 0.16]], 0.005, 'rgba(60,90,40,.55)');
  wobble(g, [[fx + 0.12, top + 0.1], [fx + 0.02, top + 0.13], [fx + 0.12, top + 0.16]], 0.005, 'rgba(60,90,40,.55)');
  ln(g, [[fx, top + 0.2], [fx, top + 0.35]], 0.005, 'rgba(60,90,40,.5)');
  ln(g, [[fx - 0.06, top + 0.28], [fx + 0.06, top + 0.28]], 0.005, 'rgba(60,90,40,.4)');
  // torn purple shorts: jagged waistline, jagged hem
  g.beginPath(); g.moveTo(-0.5, -0.13 + top + 0.43 * 0); g.lineTo(0.5, -0.13);
  g.save(); g.beginPath();
  g.moveTo(-0.24, top + 0.44); for (let i = 0; i <= 8; i++) { g.lineTo(-0.24 + i * 0.06, top + 0.44 + (i % 2 ? 0.025 : 0)); }
  g.lineTo(0.24, bot + 0.05); g.lineTo(-0.24, bot + 0.05); g.closePath(); fi(g, HU_PURP, io, 0.01);
  g.restore();
};

const thorBody: BodyFn = (g, view, top, bot, io) => {
  const sd = view === 'side', fx = sd ? 0.08 : 0, back = view === 'back';
  if (back) {   // the cape fills the back view
    g.fillStyle = TH_CAPE; g.fillRect(-0.5, top - 0.1, 1, bot - top + 0.15);
    for (const x of [-0.1, 0, 0.1]) ln(g, [[x * 1.4, top + 0.1], [x * 1.6, bot + 0.05]], 0.006, 'rgba(90,14,22,.45)');
    return;
  }
  // cape swaths peeking at the sides (front/side)
  g.beginPath(); g.moveTo(-0.24, top + 0.03); g.quadraticCurveTo(-0.3, 0, -0.26, bot + 0.04); g.quadraticCurveTo(-0.15, bot, -0.14, top + 0.06); g.closePath(); fi(g, TH_CAPE, io, 0.009);
  if (!sd) { g.beginPath(); g.moveTo(0.24, top + 0.03); g.quadraticCurveTo(0.3, 0, 0.26, bot + 0.04); g.quadraticCurveTo(0.15, bot, 0.14, top + 0.06); g.closePath(); fi(g, TH_CAPE, io, 0.009); }
  // armour scales
  g.lineWidth = 0.0045; g.strokeStyle = 'rgba(30,34,40,.4)';
  for (let y = top + 0.12; y < top + 0.4; y += 0.055) { g.beginPath(); g.moveTo(fx - 0.16, y); g.quadraticCurveTo(fx, y + 0.02, fx + 0.16, y); g.stroke(); }
  // chest discs + belt
  for (const s of [-1, 1]) { g.beginPath(); g.arc(fx + s * 0.09, top + 0.09, 0.032, 0, 7); fi(g, TH_SILVER, io, 0.007); }
  ln(g, [[-0.5, -0.03], [0.5, -0.03]], 0.02, '#8f959d'); ln(g, [[-0.5, -0.03], [0.5, -0.03]], 0.005, io.ink);
};

const grootBody: BodyFn = (g, view, top, bot, io) => {
  const sd = view === 'side', fx = sd ? 0.09 : 0;
  wobble(g, [[-0.14, top + 0.04], [-0.1, top + 0.3], [-0.15, bot]], 0.009, GR_DARK);
  wobble(g, [[0.12, top + 0.04], [0.08, top + 0.3], [0.13, bot]], 0.009, GR_DARK);
  wobble(g, [[fx - 0.02, top + 0.06], [fx + 0.02, top + 0.34], [fx - 0.02, bot]], 0.006, GR_DARK);
  g.beginPath(); g.arc(fx + 0.05, top + 0.2, 0.02, 0, 7); fi(g, GR_DARK, io, 0.006);
  g.beginPath(); ell(g, fx - 0.07, top + 0.28, 0.05, 0.028); fi(g, GR_MOSS, io, 0.006);
  g.beginPath(); ell(g, fx + 0.1, bot - 0.02, 0.04, 0.02); fi(g, GR_MOSS, io, 0.005);
};

const captainBody: BodyFn = (g, view, top, bot, io) => {
  const sd = view === 'side', fx = sd ? 0.09 : 0;
  // white star on the chest
  const cx = fx, cy = top + 0.1, R = 0.055;
  g.beginPath();
  for (let i = 0; i < 10; i++) { const r = i % 2 ? R * 0.42 : R, a = -Math.PI / 2 + i * Math.PI / 5; g.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); }
  g.closePath(); fi(g, CA_WHITE, io, 0.007);
  // red-white striped midsection
  ln(g, [[-0.5, -0.09], [0.5, -0.09]], 0.018, CA_WHITE); ln(g, [[-0.5, -0.072], [0.5, -0.072]], 0.018, CA_RED);
  ln(g, [[-0.5, -0.054], [0.5, -0.054]], 0.018, CA_WHITE); ln(g, [[-0.5, -0.036], [0.5, -0.036]], 0.018, CA_RED);
  for (const x of [-0.5, 0.5]) { ln(g, [[x, -0.09], [x, -0.036]], 0.004, io.ink); }
  // shoulder strap hint
  if (!sd) ln(g, [[-0.13, top + 0.02], [0.13, top + 0.02]], 0.01, 'rgba(176,42,48,.8)');
};

export const HERO_BODY: Record<HeroId, BodyFn> = {ironman: ironmanBody, spiderman: spidermanBody, hulk: hulkBody, thor: thorBody, groot: grootBody, captain: captainBody, redhero: redheroBody};
