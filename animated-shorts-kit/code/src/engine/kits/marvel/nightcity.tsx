// MARVEL kit "nightcity": a modern glass-tower avenue at night after rain — the flat-toon world's city set.
// Same cross-section as the 1930s downtown (near facades 4.12 | sidewalk | parking | lanes | far side 22) so the cast,
// camera solver and staging all work unchanged. Surfaces use Poly Haven CC0 photo textures (phMat) and the glass towers are
// real reflective glass (MeshPhysical + night HDRI env). Wet asphalt = photo asphalt + additive light streaks mirrored
// toward the viewer (Spider-Verse style). Marvel flavour: STARK tower, BUGLE globe, neon shawarma / comics / ramen shops.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {lookColor, lookToon} from '../../look/look';
import {usePH, phMat, Prop, type PH} from '../../look/ph';
import {drawAsphalt, drawSidewalk} from '../../look/draw';

const INK = '#241726', FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement, rep = false) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; if (rep) t.wrapS = t.wrapT = THREE.RepeatWrapping; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const toon = lookToon;

// ---------------- layout: same cross-section as downtown/townData ----------------
const NEAR_Z = 4.12, FAR_Z = 22.0, CURB_N = 8.3, CURB_F = 18.15, DEPTH = 7;
const GF = 4.6, FLH = 3.3;
type Shop = {x0: number; x1: number; side: 1 | -1; floors: number; sign: string; col: string; glass: number; tower?: number};
const SHOPS: Shop[] = [   // near side (facade faces +z, camera side)
  {x0: -42, x1: -34.5, side: 1, floors: 3, sign: 'LAUNDROMAT', col: '#2f6f73', glass: 0},
  {x0: -34.5, x1: -27, side: 1, floors: 9, sign: 'DAILY BUGLE', col: '#8c8f9a', glass: 2, tower: 30},
  {x0: -27, x1: -20, side: 1, floors: 2, sign: 'COMICS', col: '#b02a30', glass: 3},
  {x0: -20, x1: -12.5, side: 1, floors: 2, sign: 'RAMEN', col: '#c8432a', glass: 4},
  {x0: -12.5, x1: -5, side: 1, floors: 3, sign: 'PHARMACY', col: '#2a5f9a', glass: 5},
  {x0: -5, x1: 2.5, side: 1, floors: 2, sign: 'SHAWARMA', col: '#d9a23a', glass: 6},
  {x0: 2.5, x1: 10, side: 1, floors: 8, sign: 'STARK', col: '#b02229', glass: 7, tower: 26},
  {x0: 10, x1: 17.5, side: 1, floors: 2, sign: 'PIZZA', col: '#c8432a', glass: 0},
  {x0: 17.5, x1: 25, side: 1, floors: 3, sign: 'BODEGA 24HR', col: '#3f9a8c', glass: 1},
  {x0: 25, x1: 32.5, side: 1, floors: 2, sign: 'RECORDS', col: '#8a3a5a', glass: 2},
  {x0: 32.5, x1: 42, side: 1, floors: 6, sign: 'ARCADE', col: '#5b7fb5', glass: 3, tower: 21},
  {x0: -34.5, x1: -27, side: -1, floors: 4, sign: 'NOODLE BAR', col: '#d0532f', glass: 4},
  {x0: -27, x1: -19.5, side: -1, floors: 12, sign: 'ROXXON', col: '#4d5a6e', glass: 5, tower: 42},
  {x0: -19.5, x1: -12, side: -1, floors: 2, sign: 'DINER', col: '#c8432a', glass: 6},
  {x0: -12, x1: -4.5, side: -1, floors: 5, sign: 'BANK', col: '#3d4a66', glass: 7},
  {x0: -4.5, x1: 3, side: -1, floors: 3, sign: 'COFFEE', col: '#7a3b22', glass: 0},
  {x0: 3, x1: 10.5, side: -1, floors: 2, sign: 'FLOWERS', col: '#3f6a4a', glass: 1},
  {x0: 10.5, x1: 18, side: -1, floors: 10, sign: 'HOTEL', col: '#8c8f9a', glass: 2, tower: 34},
  {x0: 18, x1: 25.5, side: -1, floors: 2, sign: 'BOOKS', col: '#2f6f73', glass: 3},
  {x0: 25.5, x1: 33, side: -1, floors: 7, sign: 'GYM', col: '#b02a30', glass: 4, tower: 23},
  {x0: 33, x1: 42, side: -1, floors: 3, sign: 'ELECTRONICS', col: '#2a5f9a', glass: 5},
];
const LAMPS_N = [-33.75, -24.75, -15.75, -6.75, 15.75, 24.75, 33.75];
const LAMPS_F = [-29.25, -20.25, -11.25, 15.75, 24.75, 33.75];   // -2.25 / 6.75 removed: they sit where wide-shot cameras land

// ---------------- atlas painting ----------------
type UVR = [number, number, number, number];
const AW = 2048;
const px2uv = (x: number, y: number, w: number, h: number): UVR => [x / AW, 1 - (y + h) / AW, (x + w) / AW, 1 - y / AW];
const signSlot = (i: number) => px2uv((i % 4) * 512, Math.floor(i / 4) * 160, 512, 160);
const dispSlot = (i: number) => px2uv((i % 2) * 1024, 640 + Math.floor(i / 2) * 400, 1024, 400);

const NEON = ['#ff5a4a', '#ffd24a', '#4ae0ff', '#8affde'];
const hueOf = (i: number) => NEON[Math.floor(R(17 + i * 3)() * 4)];
function paintNeon() {   // sign slots 512x160: neon text on dark, glow-stroked
  const c = cv(AW, AW), g = c.getContext('2d')!;
  SHOPS.forEach((u, i) => {
    const x = (i % 4) * 512, y = Math.floor(i / 4) * 160, rnd = R(17 + i * 3);
    g.fillStyle = '#0c1020'; g.fillRect(x, y, 512, 160);
    const hue = hueOf(i);
    g.textAlign = 'center'; g.textBaseline = 'middle';
    let fs = 96; g.font = `900 ${fs}px ${FONT}`; while (g.measureText(u.sign).width > 460) { fs -= 3; g.font = `900 ${fs}px ${FONT}`; }
    for (const [w, col] of [[16, 'rgba(255,255,255,.14)'], [8, hue], [3, '#ffffff']] as [number, string][]) {
      g.lineWidth = w; g.strokeStyle = col; g.save(); g.shadowColor = hue; g.shadowBlur = w * 2; g.strokeText(u.sign, x + 256, y + 84); g.restore();
    }
    g.fillStyle = '#fff'; g.fillText(u.sign, x + 256, y + 84);
  });
  return tex(c);
}
function paintGlass() {   // 8 display slots 1024x400: lit modern shop interiors + diagonal window reflection
  const c = cv(AW, AW), g = c.getContext('2d')!;
  const goods: ((x: number, y: number, r: () => number) => void)[] = [
    (x, y, r) => { for (let k = 0; k < 12; k++) { g.fillStyle = ['#d0532f', '#f2b234', '#3f8a86', '#e8483a', '#5b7fb5'][k % 5]; g.fillRect(x + 60 + (k % 4) * 225, y + 150 + Math.floor(k / 4) * 90, 170, 60); } },
    (x, y, r) => { for (let k = 0; k < 8; k++) { g.save(); g.translate(x + 110 + k * 115, y + 190); g.rotate((r() - 0.5) * 0.2); g.fillStyle = '#efe6d0'; g.fillRect(-38, -70, 76, 120); g.fillStyle = '#241726'; g.fillRect(-26, -52, 52, 12); g.fillRect(-26, -30, 52, 8); g.restore(); } },
    (x, y, r) => { g.fillStyle = '#241726'; for (let k = 0; k < 5; k++) { g.fillRect(x + 90 + k * 180, y + 130, 90, 190); g.fillStyle = ['#d0532f', '#ffd24a', '#4ae0ff', '#8affde', '#e8483a'][k]; g.fillRect(x + 104 + k * 180, y + 150, 62, 90); g.fillStyle = '#241726'; } },
    (x, y, r) => { for (let k = 0; k < 6; k++) { g.fillStyle = '#f2e3c0'; g.fillRect(x + 80 + k * 165, y + 300, 120, 10); g.fillStyle = ['#b8742a', '#c8432a', '#2f6f73', '#7a2f1c'][k % 4]; g.beginPath(); g.ellipse(x + 140 + k * 165, y + 240, 46, 26, 0, Math.PI, 0); g.fill(); g.fillRect(x + 94 + k * 165, y + 240, 92, 62); } },
    (x, y, r) => { for (let k = 0; k < 3; k++) { g.fillStyle = '#241726'; g.fillRect(x + 130 + k * 280, y + 120, 200, 230); g.fillStyle = '#4ae0ff'; g.fillRect(x + 150 + k * 280, y + 150, 40, 90); g.fillStyle = '#ff5a4a'; g.fillRect(x + 210 + k * 280, y + 180, 90, 30); g.fillStyle = '#ffd24a'; g.fillRect(x + 210 + k * 280, y + 240, 90, 60); } },
    (x, y, r) => { g.fillStyle = '#3a2a1a'; g.fillRect(x + 200, y + 140, 300, 200); g.fillStyle = '#c89a5a'; g.fillRect(x + 220, y + 170, 260, 30); g.fillStyle = '#e8483a'; g.beginPath(); g.ellipse(x + 350, y + 300, 90, 40, 0, 0, 7); g.fill(); g.fillStyle = '#f2e3c0'; g.beginPath(); g.ellipse(x + 350, y + 265, 26, 40, 0, 0, 7); g.fill(); },
    (x, y, r) => { for (let k = 0; k < 10; k++) { g.fillStyle = ['#2f4f6a', '#8a3a5a', '#3f6a4a', '#2a5f9a', '#c8432a'][k % 5]; g.beginPath(); g.moveTo(x + 70 + k * 90, y + 300); g.lineTo(x + 90 + k * 90, y + 160); g.lineTo(x + 120 + k * 90, y + 160); g.lineTo(x + 100 + k * 90, y + 300); g.closePath(); g.fill(); } },
    (x, y, r) => { for (let k = 0; k < 9; k++) { const cx2 = x + 100 + k * 100, cy2 = y + 150 + (k % 3) * 70; g.fillStyle = ['#d0532f', '#f2b234', '#3f8a86', '#e8483a', '#5b7fb5'][k % 5]; g.beginPath(); g.arc(cx2, cy2, 32, 0, 7); g.fill(); g.fillStyle = '#f2e3c0'; g.fillRect(cx2 - 26, cy2 + 32, 52, 70); } },
  ];
  for (let i = 0; i < 8; i++) { const x = (i % 2) * 1024, y = 640 + Math.floor(i / 2) * 400, rnd = R(31 + i * 9);
    const gr = g.createLinearGradient(0, y, 0, y + 400); gr.addColorStop(0, '#26201c'); gr.addColorStop(0.5, '#4a3a28'); gr.addColorStop(1, '#2a2018');
    g.fillStyle = gr; g.fillRect(x, y, 1024, 400);
    g.fillStyle = 'rgba(255,214,140,.30)'; g.beginPath(); g.ellipse(x + 512, y + 40, 430, 90, 0, 0, 7); g.fill();   // ceiling light pool
    goods[i](x, y, rnd);
    g.fillStyle = '#241726'; g.fillRect(x, y + 336, 1024, 64);   // dark base / counter
    g.fillStyle = 'rgba(180,200,255,.16)'; g.beginPath(); g.moveTo(x + 700, y); g.lineTo(x + 780, y); g.lineTo(x + 420, y + 400); g.lineTo(x + 340, y + 400); g.closePath(); g.fill();
    g.fillStyle = 'rgba(255,255,255,.08)'; g.beginPath(); g.moveTo(x + 860, y); g.lineTo(x + 900, y); g.lineTo(x + 560, y + 400); g.lineTo(x + 520, y + 400); g.closePath(); g.fill();
  }
  return tex(c);
}
function paintWindows() {   // tower curtain wall: one 3.3 x 3.3 m bay, emissive lit windows on near-black glass
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(97);
  g.fillStyle = '#060a14'; g.fillRect(0, 0, 256, 256);
  g.strokeStyle = 'rgba(140,160,200,.28)'; g.lineWidth = 3; g.strokeRect(6, 6, 244, 244);
  for (let fy = 0; fy < 2; fy++) for (let fx = 0; fx < 2; fx++) {
    const x = 24 + fx * 118, y = 30 + fy * 118, k = rnd();
    if (k < 0.42) continue;   // dark window
    const col = k < 0.8 ? '#ffd9a0' : k < 0.92 ? '#bfe4ff' : '#ffffff';
    g.fillStyle = col; g.globalAlpha = k < 0.6 ? 0.55 : 0.85; g.fillRect(x, y, 86, 74); g.globalAlpha = 1;
    g.fillStyle = 'rgba(6,10,20,.55)'; for (let l = 0; l < 3; l++) g.fillRect(x, y + 18 + l * 20, 86, 7);   // blinds/curtains
  }
  return tex(c, true);
}
function paintSky() {   // night sky: indigo gradient, moon, stars, two hazy skyline layers with lit windows
  const c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(5);
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#050912'); gr.addColorStop(0.55, '#0d1830'); gr.addColorStop(0.85, '#1c2f52'); gr.addColorStop(1, '#2b4070');
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  const glow = g.createLinearGradient(0, 300, 0, 512); glow.addColorStop(0, 'rgba(0,0,0,0)'); glow.addColorStop(0.75, 'rgba(255,150,70,.10)'); glow.addColorStop(1, 'rgba(255,170,90,.16)');
  g.fillStyle = glow; g.fillRect(0, 0, 2048, 512);
  for (let i = 0; i < 130; i++) { const x = rnd() * 2048, y = rnd() * 300, s = rnd() * 1.6; g.fillStyle = rnd() < 0.2 ? '#cfe0ff' : '#ffffff'; g.globalAlpha = 0.25 + rnd() * 0.6; g.fillRect(x, y, s, s); }
  g.globalAlpha = 1;
  { const mx = 900, my = 84; g.fillStyle = '#f4f0e0'; g.beginPath(); g.arc(mx, my, 11, 0, 7); g.fill();
    g.fillStyle = '#c8c4b2'; for (const [dx, dy, r] of [[-4, -2, 3], [3, 3, 2], [1, -4, 1.5]] as [number, number, number][]) { g.beginPath(); g.arc(mx + dx, my + dy, r, 0, 7); g.fill(); }
    const halo = g.createRadialGradient(mx, my, 8, mx, my, 45); halo.addColorStop(0, 'rgba(244,240,224,.3)'); halo.addColorStop(1, 'rgba(244,240,224,0)'); g.fillStyle = halo; g.beginPath(); g.arc(mx, my, 45, 0, 7); g.fill(); }
  const layers: [number, number, string, number][] = [[0.5, 320, '#0a1226', 0], [1, 360, '#111f3c', 1]];
  for (const [a, top, col, lit] of layers) { let x = 0; g.fillStyle = col;
    while (x < 2048) { const w = 26 + rnd() * 64, h = (60 + rnd() * 150) * a + (rnd() < 0.14 ? 110 : 0);
      g.fillRect(x, top + 160 - h, w, h);
      if (lit) { g.fillStyle = 'rgba(255,200,130,.5)'; for (let k = 0; k < h / 22 && k < 8; k++) for (let j = 0; j < w / 16; j++) if (rnd() < 0.16) g.fillRect(x + 6 + j * 16, top + 160 - h + 8 + k * 22, 3, 5); }
      if (rnd() < 0.18) { g.fillStyle = '#ff4a4a'; g.fillRect(x + w / 2 - 1, top + 160 - h - 3, 2, 2); }   // rooftop beacon
      g.fillStyle = col; x += w + rnd() * 8; } }
  return tex(c, true);
}
function paintGoldenSky() {   // golden-dusk sky for the premiere beats: lavender -> peach glow, deep sun haze, skyline in haze
  const c = cv(2048, 512), g = c.getContext('2d')!, rnd = R(9);
  const gr = g.createLinearGradient(0, 0, 0, 512);
  gr.addColorStop(0, '#3f52b0'); gr.addColorStop(0.38, '#7a74c0'); gr.addColorStop(0.62, '#d08aa4');
  gr.addColorStop(0.78, '#f6a070'); gr.addColorStop(0.88, '#ffc884'); gr.addColorStop(1, '#eaa888');
  g.fillStyle = gr; g.fillRect(0, 0, 2048, 512);
  { const gl = g.createRadialGradient(660, 400, 10, 660, 400, 330);   // low sun bloom behind the skyline
    gl.addColorStop(0, 'rgba(255,236,190,.95)'); gl.addColorStop(0.35, 'rgba(255,214,150,.45)'); gl.addColorStop(1, 'rgba(255,200,130,0)');
    g.fillStyle = gl; g.fillRect(0, 0, 2048, 512); }
  g.fillStyle = 'rgba(255,214,186,.9)';
  for (let i = 0; i < 6; i++) { const x = rnd() * 2048, y = 40 + rnd() * 160, w = 130 + rnd() * 260; g.globalAlpha = 0.10 + rnd() * 0.12;
    g.beginPath(); g.ellipse(x, y, w, 16 + rnd() * 14, 0, 0, 7); g.fill(); }
  g.globalAlpha = 1;
  const layers: [number, number, string, number][] = [[0.5, 330, '#5a5480', 0], [1, 365, '#6e5a80', 1]];
  for (const [a, top, col, lit] of layers) { let x = 0; g.fillStyle = col;
    while (x < 2048) { const w = 26 + rnd() * 64, h = (60 + rnd() * 150) * a + (rnd() < 0.14 ? 110 : 0);
      g.fillRect(x, top + 160 - h, w, h);
      if (lit) { g.fillStyle = 'rgba(255,220,170,.55)'; for (let k = 0; k < h / 22 && k < 8; k++) for (let j = 0; j < w / 16; j++) if (rnd() < 0.2) g.fillRect(x + 6 + j * 16, top + 160 - h + 8 + k * 22, 3, 5); }
      if (rnd() < 0.18) { g.fillStyle = '#ff6a4a'; g.fillRect(x + w / 2 - 1, top + 160 - h - 3, 2, 2); }
      g.fillStyle = col; x += w + rnd() * 8; } }
  return tex(c, true);
}
/** the sky dome (night or golden-dusk) — a component so a story can switch the sky per shot group */
function makeSky(night: boolean) {
  const t = night ? paintSky() : paintGoldenSky();
  const grp = new THREE.Group();
  const sky = new THREE.Mesh(new THREE.CylinderGeometry(190, 190, 150, 48, 1, true), new THREE.MeshBasicMaterial({map: t, side: THREE.BackSide, fog: false}));
  sky.position.set(0, 55, 10); t.repeat.set(2, 1);
  const cap = new THREE.Mesh(new THREE.CircleGeometry(190, 32), new THREE.MeshBasicMaterial({color: night ? '#050912' : '#3f52b0', side: THREE.DoubleSide, fog: false}));
  cap.rotation.x = Math.PI / 2; cap.position.set(0, 130, 10);
  grp.add(sky, cap); return grp;
}
function streakTex() {   // wet-asphalt reflection: soft smear, fades out toward the viewer AND at the side edges
  const c = cv(128, 256), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(0.18, 'rgba(255,255,255,.9)'); gr.addColorStop(0.55, 'rgba(255,255,255,.4)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 256);
  const side = g.createLinearGradient(0, 0, 128, 0); side.addColorStop(0, 'rgba(0,0,0,1)'); side.addColorStop(0.25, 'rgba(0,0,0,0)'); side.addColorStop(0.75, 'rgba(0,0,0,0)'); side.addColorStop(1, 'rgba(0,0,0,1)');
  g.globalCompositeOperation = 'destination-out'; g.fillStyle = side; g.fillRect(0, 0, 128, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}

// ---------------- geometry builder (same helpers as downtown/town) ----------------
type Bucket = THREE.BufferGeometry[];
const _m = new THREE.Matrix4(), _q = new THREE.Quaternion(), _e = new THREE.Euler(), _c = new THREE.Color();
const BOX = new THREE.BoxGeometry(1, 1, 1), PLANE = new THREE.PlaneGeometry(1, 1);
function fin(g: THREE.BufferGeometry, col: string, uvMode: 'world' | 'keep', mat: THREE.Matrix4, uvr?: UVR, uvScale: [number, number] = [1, 1]) {
  let c = g.index ? g.toNonIndexed() : g; c.applyMatrix4(mat);
  const n = c.attributes.position.count, P = c.attributes.position, N = c.attributes.normal, colA = new Float32Array(n * 3); _c.copy(lookColor(col));
  for (let i = 0; i < n; i++) colA.set([_c.r, _c.g, _c.b], i * 3);
  c.setAttribute('color', new THREE.BufferAttribute(colA, 3));
  const uv = c.attributes.uv as THREE.BufferAttribute;
  if (uvMode === 'world') for (let i = 0; i < n; i++) { const nx = Math.abs(N.getX(i)), ny = Math.abs(N.getY(i)); const x = P.getX(i), y = P.getY(i), z = P.getZ(i);
    if (ny > 0.7) uv.setXY(i, x / uvScale[0], z / uvScale[1]); else if (nx > 0.7) uv.setXY(i, z / uvScale[0], y / uvScale[1]); else uv.setXY(i, x / uvScale[0], y / uvScale[1]); }
  else if (uvr) for (let i = 0; i < n; i++) uv.setXY(i, uvr[0] + uv.getX(i) * (uvr[2] - uvr[0]), uvr[1] + uv.getY(i) * (uvr[3] - uvr[1]));
  return c;
}
class Build {
  B: Record<string, Bucket> = {}; base = new THREE.Matrix4();
  at(p: [number, number, number], s: [number, number, number], r: [number, number, number] = [0, 0, 0]) { _m.compose(new THREE.Vector3(...p), _q.setFromEuler(_e.set(...r)), new THREE.Vector3(...s)); return this.base.clone().multiply(_m); }
  push(k: string, g: THREE.BufferGeometry) { (this.B[k] ??= []).push(g); }
  box(k: string, col: string, p: [number, number, number], s: [number, number, number], r?: [number, number, number], uvs?: [number, number]) { this.push(k, fin(BOX, col, 'world', this.at(p, s, r), undefined, uvs)); }
  quad(k: string, uvr: UVR, p: [number, number, number], s: [number, number], r?: [number, number, number], col = '#ffffff') { this.push(k, fin(PLANE, col, 'keep', this.at(p, [s[0], s[1], 1], r), uvr)); }
}

/** one modern storefront: concrete plinth, metal piers (photo), lit display glass, neon band above; low block or tower above */
function storefront(b: Build, u: Shop, si: number, gi: number) {
  const w = u.x1 - u.x0, cx = (u.x0 + u.x1) / 2, H = GF + (u.floors - 1) * FLH + 0.5, th = u.tower ?? 0;
  b.base = new THREE.Matrix4().makeTranslation(cx, 0, u.side === 1 ? NEAR_Z : FAR_Z); if (u.side === -1) b.base.multiply(new THREE.Matrix4().makeRotationY(Math.PI));
  // concrete plinth + flat metal-clad piers between the glass
  b.box('conc', '#c9cdd6', [0, 0.28, -0.1], [w, 0.56, 0.2]);
  for (const s of [-1, 1]) b.box('metal', '#9fb6c8', [s * (w / 2 - 0.3), 2.3, 0], [0.6, 4.0, 0.3]);
  b.box('metal', '#9fb6c8', [0, 4.35, 0], [w - 0.6, 0.5, 0.34]);   // sign band base
  // lit display glass + door mullion
  const glassW = w - 1.4;
  b.quad('glass', dispSlot(gi), [0, 1.98, 0.02], [glassW, 3.3]);
  b.box('col', '#241726', [0, 1.1, 0.03], [0.1, 2.2, 0.02]);
  b.box('metal', '#9fb6c8', [0, 3.66, 0.06], [glassW, 0.16, 0.16]);
  // the neon sign (bright canvas) + its coloured underglow strip (in frame from medium shots up)
  b.quad('neon', signSlot(si), [0, 4.02, 0.19], [Math.min(w - 0.8, 5.4), 1.18]);
  b.quad('glow', [0, 0, 1, 1], [0, 3.42, 0.2], [Math.min(w - 1.2, 4.4), 0.12], undefined, hueOf(si));
  // neon tube along the window head: the shop's colour spills into close-up frames
  b.quad('tube', [0, 0, 1, 1], [0, 3.3, 0.1], [glassW - 0.4, 0.07], undefined, hueOf(si));
  // upper floors: concrete block floors (towers continue above in their own material)
  if (!th) {
    b.box('wall', '#aab2c2', [0, (GF + H) / 2, -DEPTH / 2], [w, H - GF, DEPTH]);
    for (let k = 1; k < u.floors; k++) { const y = GF + (k - 1) * FLH + 1.9;
      const n = Math.max(1, Math.floor((w - 1) / 1.7));
      for (let i = 0; i < n; i++) { const x = -w / 2 + 0.85 + (w - 1.7) * ((i + 0.5) / n); b.quad('win', [0, 0, 1, 1], [x, y, 0.02], [1.25, 1.8]); } }
    b.box('conc', '#98a2b2', [0, H + 0.2, -0.4], [w + 0.2, 0.45, 1.2]);   // parapet
  } else {
    b.box('conc', '#b0b8c6', [0, GF + 0.55, -DEPTH / 2], [w - 0.4, 1.1, DEPTH - 0.6]);   // shoulder the tower sits on
  }
  return H;
}

// ---------------- materials + world build ----------------
export type Mats = {ph: PH | null; out: THREE.Object3D[]};
export const useMats = (): Mats => {
  const ph = usePH();
  return useMemo(() => ({ph, out: build(ph)}), [ph]);
};
function build(ph: PH | null): THREE.Object3D[] {
  const b = new Build();
  const towers: {x: number; z: number; w: number; d: number; h: number; col: string; sign?: string}[] = [];
  SHOPS.forEach((u, i) => {
    storefront(b, u, i % 12, u.glass);
    if (u.tower) towers.push({x: (u.x0 + u.x1) / 2, z: (u.side === 1 ? NEAR_Z : FAR_Z) - DEPTH / 2 - 0.4, w: u.x1 - u.x0 - 1.2, d: DEPTH - 1.2, h: u.tower, col: u.col, sign: u.tower >= 42 ? u.sign : undefined});
  });
  // ground: sidewalks (photo concrete), curbs, wet asphalt (photo), zebra, dashes
  const g = (k: string, col: string, x0: number, x1: number, z0: number, z1: number, y: number, h: number, uvs?: [number, number]) => b.box(k, col, [(x0 + x1) / 2, y - h / 2, (z0 + z1) / 2], [x1 - x0, h, z1 - z0], undefined, uvs);
  g('walk', '#ffffff', -46, 46, 4.25, CURB_N, 0, 0.06, [1.4, 1.4]); g('walk', '#ffffff', -46, 46, CURB_F, 22.2, 0, 0.06, [1.4, 1.4]);
  g('col', '#8e96a4', -46, 46, CURB_N - 0.15, CURB_N + 0.15, 0.02, 0.18); g('col', '#8e96a4', -46, 46, CURB_F - 0.15, CURB_F + 0.15, 0.02, 0.18);
  g('street', '#ffffff', -80, 80, CURB_N, CURB_F, -0.03, 0.06, [3, 3]);
  for (const s of [-1, 1]) { g('street', '#ffffff', s > 0 ? 46 : -52, s > 0 ? 52 : -46, -60, 80, -0.03, 0.06, [3, 3]); g('walk', '#ffffff', s > 0 ? 52 : -66, s > 0 ? 66 : -52, -60, 80, -0.01, 0.06, [1.4, 1.4]); }
  g('col', '#2b3340', -300, 300, -300, 300, -0.12, 0.05);
  for (let x = -44; x < 44; x += 4) g('col', '#d8dce2', x, x + 2.2, 13.0, 13.1, 0.003, 0.01);   // centre dashes
  for (let i = 0; i < 7; i++) g('col', '#e6e9ee', -1.2, 1.2, 8.9 + i * 0.62, 9.3 + i * 0.62, 0.004, 0.012);   // zebra by the STARK block
  for (let x = -36; x <= 36; x += 4.5) g('col', '#e6e9ee', x - 0.04, x + 0.04, CURB_N + 0.15, 10.5, 0.003, 0.01);
  b.box('col', '#1c2432', [9.2, 0.012, 12.4], [0.9, 0.026, 0.9]);   // manhole
  for (const x of LAMPS_N) b.box('col', '#3a4450', [x, 0.5, 7.85], [0.24, 1.0, 0.24]);   // lamp bases (model covers them)
  // buckets -> merged meshes
  const out: THREE.Object3D[] = [];
  const neonT = paintNeon(), glassT = paintGlass(), winT = paintWindows(), stT = streakTex();
  const MATS: Record<string, THREE.Material> = {
    conc: ph ? phMat(ph, 'concrete_panels', 2, 2, '#c6ccd8', {vertexColors: true}, 0.8) : toon({vertexColors: true}),
    metal: ph ? phMat(ph, 'blue_metal_plate', 2, 1, '#a8c0d2', {vertexColors: true}, 0.9) : toon({vertexColors: true}),
    walk: ph ? phMat(ph, 'concrete_pavement', 3, 3, '#8a8390', {vertexColors: true}, 0.6) : toon({map: drawSidewalk(), vertexColors: true}),
    street: ph ? phMat(ph, 'clean_asphalt', 3, 3, '#4a4450', {vertexColors: true}, 1.0) : toon({map: drawAsphalt('#4a4450'), vertexColors: true}),
    wall: toon({vertexColors: true}),
    col: toon({vertexColors: true}),
    glass: new THREE.MeshBasicMaterial({map: glassT, color: new THREE.Color(0.9, 0.92, 1.0)}),
    neon: new THREE.MeshBasicMaterial({map: neonT}),
    win: new THREE.MeshBasicMaterial({map: winT, color: new THREE.Color(0.75, 0.85, 1.1)}),
    glow: new THREE.MeshBasicMaterial({color: new THREE.Color(2.2, 1.5, 0.9), transparent: true, opacity: 0.9, blending: THREE.AdditiveBlending, depthWrite: false, fog: false}),
    tube: new THREE.MeshBasicMaterial({color: new THREE.Color(1.6, 1.6, 1.6), transparent: true, opacity: 0.95, fog: false}),
    pool: new THREE.MeshBasicMaterial({color: new THREE.Color(1.3, 1.0, 0.6), transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, fog: false}),
  };
  // night: photo albedo is lifted to a day-level mean by phMat; scale it back down so the blue night key leaves a dark street
  MATS.street.color.multiplyScalar(0.3); MATS.walk.color.multiplyScalar(0.42); MATS.conc.color.multiplyScalar(0.6); MATS.metal.color.multiplyScalar(0.55);
  for (const [k, list] of Object.entries(b.B)) { const geo = mergeGeometries(list.map((x) => { x.deleteAttribute('uv1'); return x; }))!; const m = new THREE.Mesh(geo, MATS[k]);
    m.castShadow = ['conc', 'metal', 'wall', 'col'].includes(k); m.receiveShadow = !['glass', 'neon', 'win', 'glow', 'tube'].includes(k); m.frustumCulled = false; out.push(m); }
  // ---- glass towers: real reflections (MeshPhysical + night HDRI env) with emissive lit-window map ----
  towers.forEach((t, i) => {
    const win = winT.clone(); win.repeat.set(Math.max(1, Math.round(t.w / 4.4)), Math.max(1, Math.round(t.h / 4.4)));
    const tint = new THREE.Color(t.col).lerp(new THREE.Color('#ffffff'), 0.35).multiply(new THREE.Color('#2a3348'));
    const mat = ph ? new THREE.MeshPhysicalMaterial({color: tint, roughness: 0.15, metalness: 0.55, envMap: ph.env, envMapIntensity: 2.0,
      emissive: '#ffffff', emissiveMap: win, emissiveIntensity: 2.3}) : new THREE.MeshBasicMaterial({map: win});
    const m = new THREE.Mesh(new THREE.BoxGeometry(t.w, t.h, t.d), mat);
    m.position.set(t.x, t.h / 2 + GF, t.z); m.castShadow = false; m.receiveShadow = false; m.frustumCulled = false; out.push(m);
    // vertical neon strip down the street-facing tower edge (night-city signature)
    const strip = new THREE.Mesh(new THREE.BoxGeometry(0.25, t.h * 0.82, 0.25), new THREE.MeshBasicMaterial({color: new THREE.Color(t.h >= 42 ? 0.5 : 1.4, t.h >= 42 ? 1.6 : 0.55, t.h >= 42 ? 2.2 : 1.1)}));
    strip.position.set(t.x - t.w / 2 + 0.35, GF + t.h * 0.5, t.z + t.d / 2 + 0.15); strip.frustumCulled = false; out.push(strip);
    if (t.h >= 34) { const bc = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({color: '#ff4444'})); bc.position.set(t.x, t.h + GF + 0.35, t.z); out.push(bc); }
    if (t.sign === 'ROXXON') {   // rooftop neon on the tallest tower
      const c = cv(1024, 256), g2 = c.getContext('2d')!;
      g2.fillStyle = 'rgba(10,14,28,.4)'; g2.fillRect(0, 0, 1024, 256);
      g2.font = `900 170px ${FONT}`; g2.textAlign = 'center'; g2.textBaseline = 'middle';
      g2.lineWidth = 22; g2.strokeStyle = '#4ae0ff'; g2.shadowColor = '#4ae0ff'; g2.shadowBlur = 36; g2.strokeText('ROXXON', 512, 132); g2.fillStyle = '#fff'; g2.fillText('ROXXON', 512, 132);
      const sg = new THREE.Mesh(new THREE.PlaneGeometry(9, 2.3), new THREE.MeshBasicMaterial({map: tex(c), transparent: true, depthWrite: false, fog: false}));
      sg.position.set(t.x, t.h + GF + 1.5, t.z + t.d / 2 + 0.05); out.push(sg);
    }
  });
  // the STARK rooftop sign on the near-side red tower
  { const t = towers.find((x) => x.x > 0 && x.x < 10)!;
    const c = cv(1024, 256), g2 = c.getContext('2d')!;
    g2.fillStyle = 'rgba(10,14,28,.4)'; g2.fillRect(0, 0, 1024, 256);
    g2.font = `900 190px ${FONT}`; g2.textAlign = 'center'; g2.textBaseline = 'middle';
    g2.lineWidth = 26; g2.strokeStyle = '#ffd24a'; g2.shadowColor = '#ffd24a'; g2.shadowBlur = 40; g2.strokeText('STARK', 512, 132); g2.fillStyle = '#fff'; g2.fillText('STARK', 512, 132);
    const sg = new THREE.Mesh(new THREE.PlaneGeometry(10, 2.5), new THREE.MeshBasicMaterial({map: tex(c), transparent: true, depthWrite: false, fog: false}));
    sg.position.set(t.x, t.h + GF + 1.6, t.z + t.d / 2 + 0.05); out.push(sg); }
  // the Daily Bugle globe on the near-side BUGLE block
  { const gc = new THREE.Mesh(new THREE.SphereGeometry(0.85, 18, 14), new THREE.MeshBasicMaterial({color: '#e8edf4'})); gc.position.set(-31, 9.4, 5.6); out.push(gc);
    const band = new THREE.Mesh(new THREE.TorusGeometry(0.87, 0.045, 8, 40), new THREE.MeshBasicMaterial({color: '#b02a30'})); band.rotation.x = Math.PI / 2; band.position.set(-31, 9.4, 5.6); out.push(band); }
  // ---- wet-asphalt reflections: additive streaks mirrored toward the viewer ----
  // warm shop light pooling on the wet sidewalk (reads as spill from the lit glass)
  SHOPS.filter((u) => u.side === 1).forEach((u, j) => {
    const m = new THREE.Mesh(PLANE, new THREE.MeshBasicMaterial({color: new THREE.Color('#ffd9a8').lerp(new THREE.Color(hueOf(SHOPS.indexOf(u))), 0.35), transparent: true, opacity: 0.09, blending: THREE.AdditiveBlending, depthWrite: false, fog: false}));
    m.rotation.x = -Math.PI / 2; m.position.set((u.x0 + u.x1) / 2, 0.028, NEAR_Z + 1.0); m.scale.set(u.x1 - u.x0 - 1.6, 2.4, 1); m.renderOrder = 2; m.frustumCulled = false; out.push(m);
  });
  const streaks: {x: number; z: number; to: number; w: number; len: number; col: string; op: number}[] = [];
  SHOPS.filter((u) => u.side === 1).forEach((u) => streaks.push({x: (u.x0 + u.x1) / 2, z: NEAR_Z + 0.4, to: 1, w: Math.min((u.x1 - u.x0) * 0.85, 3.8), len: 10.5, col: hueOf(SHOPS.indexOf(u)), op: 0.55}));
  SHOPS.filter((u) => u.side === 1).forEach((u) => streaks.push({x: (u.x0 + u.x1) / 2, z: NEAR_Z + 0.4, to: 1, w: Math.min((u.x1 - u.x0) * 0.5, 2.2), len: 7.5, col: '#ffcf8a', op: 0.4}));
  SHOPS.filter((u) => u.side === -1).forEach((u) => streaks.push({x: (u.x0 + u.x1) / 2, z: FAR_Z - 0.4, to: -1, w: Math.min((u.x1 - u.x0) * 0.85, 3.8), len: 8.5, col: hueOf(SHOPS.indexOf(u)), op: 0.5}));
  for (const x of LAMPS_N) streaks.push({x, z: 8.0, to: 1, w: 1.7, len: 5.2, col: '#cfe2ff', op: 0.85});
  for (const x of LAMPS_F) streaks.push({x, z: 18.1, to: -1, w: 1.6, len: 4.4, col: '#cfe2ff', op: 0.65});
  towers.filter((t) => t.h > 20 && t.z < NEAR_Z + 6).forEach((t) => streaks.push({x: t.x, z: NEAR_Z + 1.4, to: 1, w: Math.min(t.w, 6), len: 9.5, col: '#ffd9a0', op: 0.28}));
  for (const s of streaks) {
    const mat = new THREE.MeshBasicMaterial({color: s.col, alphaMap: stT, transparent: true, opacity: s.op, blending: THREE.AdditiveBlending, depthWrite: false, fog: false});
    const m = new THREE.Mesh(PLANE, mat);
    m.rotation.x = -Math.PI / 2; m.rotation.z = s.to > 0 ? 0 : Math.PI;   // bright end at the facade, smear toward the viewer
    m.position.set(s.x, 0.025, s.z + (s.to > 0 ? s.len / 2 : -s.len / 2));
    m.scale.set(s.w, s.len, 1); m.renderOrder = 3; m.frustumCulled = false; out.push(m);
  }
  // ---- night sky dome (built in the component: night or golden-dusk per the story) ----
  return out;
}

// ---------------- the component ----------------
/** the set: static merged world + Poly Haven props (modern lamps / bench / covered cars). golden: dusk sky for premiere beats */
export const MarvelCity: React.FC<{m: Mats; f?: number; golden?: boolean}> = ({m, golden}) => {
  const lamps = useMemo(() => {
    const pos: [number, number, number][] = [];
    for (const x of LAMPS_N) pos.push([x, 0, 7.85]);
    for (const x of LAMPS_F) pos.push([x, 0, 18.4]);
    return pos;
  }, []);
  const sky = useMemo(() => makeSky(golden !== false), [golden]);
  return (<>
    {m.out.map((o, i) => <primitive key={i} object={o} />)}
    <primitive object={sky} />
    {m.ph && <>
      {lamps.map((p, i) => <LampP key={i} ph={m.ph!} p={p} side={i < LAMPS_N.length ? 1 : -1} />)}
      <Prop ph={m.ph} n="painted_wooden_bench" p={[-3.4, 0, 6.15]} s={1} ry={Math.PI / 2 + 0.06} />
      <Prop ph={m.ph} n="covered_car" p={[13.6, 0, 16.95]} s={1} ry={Math.PI} />
      <Prop ph={m.ph} n="covered_car" p={[-5.2, 0, 16.95]} s={1} ry={Math.PI} />
    </>}
  </>);
};
const lampGlowMat = () => new THREE.MeshBasicMaterial({color: new THREE.Color(1.5, 1.35, 1.05), transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false});
/** a modern street lamp (Poly Haven model) + its lit head glow sphere */
const LampP: React.FC<{ph: PH; p: [number, number, number]; side: 1 | -1}> = ({ph, p, side}) => {
  const glow = useMemo(() => lampGlowMat(), []);
  return (<>
    <Prop ph={ph} n="street_lamp_01" p={p} s={0.92} ry={side > 0 ? 0 : Math.PI} />
    <mesh position={[p[0] + side * 0.24, 3.62, p[2]]} material={glow} renderOrder={2}><sphereGeometry args={[0.34, 10, 8]} /></mesh>
  </>);
};
