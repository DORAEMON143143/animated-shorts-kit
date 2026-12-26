// MARVEL kit "leakworld": the interior worlds of 08_the_leak + the premiere dressing for the night avenue.
// Rooms live in their own world regions (boardroom cx 64, archive bay cx 90, comic-con hall cx 112) so the gates'
// solid boxes never cross-talk. Same flat-toon language as the night avenue: ink-outlined boxes, drawn canvas
// surfaces (wood, carpet, tin), emissive canvases for screens / windows / neon. The premiere dressing (red
// carpet, marquee with bulbs, poster, paparazzi silhouettes, the $132,000,000 slam board) mounts on the COMICS
// block of the night avenue (x -27..-20); the viral view-counter boards mount on the near facades for the fire beat.
import React, {useMemo} from 'react';
import * as THREE from 'three';
import {lookToon} from '../../look/look';
import {drawWood, drawSign, drawBulb} from '../../look/draw';
import {shotAt, T, cl, pop, SHOT_REAL} from '../../core/clock';

const FONT = '"Archivo Black", Impact, sans-serif';
const cv = (w: number, h: number) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
const tex = (c: HTMLCanvasElement) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t; };
const R = (s: number) => () => ((s = (s * 16807 + 11) % 2147483647) / 2147483647);
const toon = lookToon;
const emis = (t: THREE.Texture, k = 1) => new THREE.MeshBasicMaterial({map: t, color: new THREE.Color(k, k, k), fog: false});
const glowMat = (col: string, o: number) => new THREE.MeshBasicMaterial({color: new THREE.Color(col), transparent: true, opacity: o, blending: THREE.AdditiveBlending, depthWrite: false, fog: false});

// ---------------- canvas paintings ----------------
function paintWindow() {   // the boardroom's giant window: night skyline + one looming studio tower + lit windows
  const c = cv(1024, 256), g = c.getContext('2d')!, rnd = R(21);
  const gr = g.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#060a18'); gr.addColorStop(0.72, '#12203f'); gr.addColorStop(1, '#22345c');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 256);
  let x = 0; while (x < 1024) { const w = 40 + rnd() * 90, h = 60 + rnd() * 90; g.fillStyle = '#0a1226'; g.fillRect(x, 256 - h, w, h);
    g.fillStyle = 'rgba(255,214,150,.6)'; for (let k = 0; k < h / 16 && k < 6; k++) for (let j = 0; j < w / 14; j++) if (rnd() < 0.28) g.fillRect(x + 5 + j * 14, 256 - h + 6 + k * 16, 4, 6);
    x += w + rnd() * 10; }
  { const tx = 780, tw = 150, th = 236; g.fillStyle = '#0d1526'; g.fillRect(tx, 256 - th, tw, th);   // the looming tower
    g.fillStyle = 'rgba(255,214,150,.75)'; for (let k = 0; k < 12; k++) for (let j = 0; j < 6; j++) if (rnd() < 0.4) g.fillRect(tx + 12 + j * 23, 256 - th + 12 + k * 18, 12, 9);
    g.font = `900 44px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineWidth = 8; g.strokeStyle = '#ffd24a'; g.shadowColor = '#ffd24a'; g.shadowBlur = 18; g.strokeText('STUDIOS', tx + tw / 2, 44);
    g.fillStyle = '#fff'; g.fillText('STUDIOS', tx + tw / 2, 44); }
  const mull = g.createLinearGradient(0, 0, 1024, 0);   // window mullions
  g.fillStyle = 'rgba(40,48,66,.9)'; for (let m = 0; m <= 1024; m += 128) g.fillRect(m - 5, 0, 10, 256);
  g.fillRect(0, 124, 1024, 8); return tex(c);
}
function paintScreen() {   // the comic-con hall screen: the leaked test footage — red masked hero leaping
  const c = cv(1024, 512), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#3a0a10'); gr.addColorStop(0.6, '#5a1018'); gr.addColorStop(1, '#2a060c');
  g.fillStyle = gr; g.fillRect(0, 0, 1024, 512);
  g.fillStyle = 'rgba(255,90,90,.25)'; for (let i = 0; i < 26; i++) g.fillRect(0, i * 20, 1024, 2);   // scanlines
  // the masked hero: black eye lenses, red suit, both swords crossed on the back
  g.save(); g.translate(512, 300);
  g.fillStyle = '#c22a30'; g.beginPath(); g.ellipse(0, -60, 58, 62, 0, 0, 7); g.fill();   // head
  g.fillStyle = '#141018'; g.beginPath(); g.ellipse(-22, -64, 16, 11, -0.25, 0, 7); g.ellipse(22, -64, 16, 11, 0.25, 0, 7); g.fill();   // lenses
  g.strokeStyle = '#141018'; g.lineWidth = 9; g.beginPath(); g.moveTo(-66, -92); g.lineTo(66, -34); g.moveTo(-66, -34); g.lineTo(66, -92); g.stroke();   // blades
  g.fillStyle = '#c22a30'; g.beginPath(); g.moveTo(-46, -8); g.lineTo(46, -8); g.lineTo(30, 96); g.lineTo(-30, 96); g.closePath(); g.fill();   // torso
  g.fillStyle = '#8e1a20'; g.fillRect(-52, 96, 26, 60); g.fillRect(26, 96, 26, 60);   // legs
  g.lineWidth = 7; g.strokeStyle = '#141018'; g.strokeRect(-30, -8, 60, 104);   // belt line
  g.restore();
  g.fillStyle = 'rgba(0,0,0,.55)'; g.fillRect(286, 148, 452, 58);
  g.font = `900 38px ${FONT}`; g.textAlign = 'center';
  g.fillStyle = '#fff'; g.fillText('TEST FOOTAGE · 2:00', 512, 190);
  g.font = `900 34px ${FONT}`; g.fillStyle = 'rgba(255,255,255,.55)'; g.fillText('DO NOT RELEASE', 512, 46);
  return tex(c);
}
function paintMonitor() {   // archive bay monitor: the same red figure, small, on waveform
  const c = cv(256, 160), g = c.getContext('2d')!;
  g.fillStyle = '#0c0a12'; g.fillRect(0, 0, 256, 160);
  g.strokeStyle = '#4ae0ff'; g.lineWidth = 2; g.beginPath();
  for (let x = 0; x < 256; x += 4) g.lineTo(x, 120 - Math.abs(Math.sin(x * 0.12) * 26 * Math.sin(x * 0.03)));
  g.stroke();
  g.fillStyle = '#c22a30'; g.beginPath(); g.ellipse(190, 70, 26, 44, 0, 0, 7); g.fill();
  g.fillStyle = '#141018'; g.fillRect(178, 52, 10, 7); g.fillRect(194, 52, 10, 7);
  g.fillStyle = '#ffd24a'; g.font = `900 20px ${FONT}`; g.fillText('REEL 7', 14, 26);
  return tex(c);
}
function paintPoster() {   // premiere poster in the theater window
  const c = cv(256, 384), g = c.getContext('2d')!;
  const gr = g.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#1a0a0e'); gr.addColorStop(1, '#4a1016');
  g.fillStyle = gr; g.fillRect(0, 0, 256, 384);
  g.strokeStyle = '#ffd24a'; g.lineWidth = 6; g.strokeRect(10, 10, 236, 364);
  g.save(); g.translate(128, 210);
  g.fillStyle = '#c22a30'; g.beginPath(); g.ellipse(0, -70, 44, 48, 0, 0, 7); g.fill();
  g.fillStyle = '#141018'; g.beginPath(); g.ellipse(-16, -74, 12, 8, -0.25, 0, 7); g.ellipse(16, -74, 12, 8, 0.25, 0, 7); g.fill();
  g.fillStyle = '#c22a30'; g.beginPath(); g.moveTo(-34, -18); g.lineTo(34, -18); g.lineTo(22, 70); g.lineTo(-22, 70); g.closePath(); g.fill();
  g.fillStyle = '#8e1a20'; g.fillRect(-38, 70, 20, 44); g.fillRect(18, 70, 20, 44);
  g.restore();
  g.textAlign = 'center'; g.font = `900 44px ${FONT}`; g.fillStyle = '#ffd24a'; g.fillText('THE', 128, 70); g.fillText('HERO', 128, 118);
  g.font = `900 22px ${FONT}`; g.fillStyle = '#fff'; g.fillText('PREMIERE TONIGHT', 128, 340);
  return tex(c);
}
function paintMarquee() {   // the bulb-lit PREMIERE TONIGHT marquee over the theater
  const c = cv(1024, 200), g = c.getContext('2d')!;
  g.fillStyle = '#1a1418'; g.fillRect(0, 0, 1024, 200);
  for (let x = 18; x < 1006; x += 44) for (const y of [16, 184]) { g.fillStyle = (x / 44 + y) % 88 === 0 ? '#fff4d0' : '#ffe9a8'; g.beginPath(); g.arc(x, y, 9, 0, 7); g.fill(); }
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 96px ${FONT}`;
  g.lineWidth = 14; g.strokeStyle = '#ff5a4a'; g.shadowColor = '#ff5a4a'; g.shadowBlur = 26; g.strokeText('PREMIERE TONIGHT', 512, 100);
  g.shadowBlur = 0; g.fillStyle = '#fff'; g.fillText('PREMIERE TONIGHT', 512, 100);
  return tex(c);
}
function paintMoney() {   // the $132,000,000 slam board (canvas wide enough for the full figure)
  const c = cv(1280, 288), g = c.getContext('2d')!;
  g.fillStyle = '#10141c'; g.fillRect(0, 0, 1280, 288);
  g.strokeStyle = '#ffd24a'; g.lineWidth = 10; g.strokeRect(8, 8, 1264, 272);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 178px ${FONT}`;
  g.lineWidth = 16; g.strokeStyle = '#ffd24a'; g.shadowColor = '#ffd24a'; g.shadowBlur = 34; g.strokeText('$132,000,000', 640, 148);
  g.shadowBlur = 0; g.fillStyle = '#fff'; g.fillText('$132,000,000', 640, 148);
  return tex(c);
}
function paintCounter(txt: string, hue: string) {   // viral view-counter boards for the fire beat
  const c = cv(512, 128), g = c.getContext('2d')!;
  g.fillStyle = '#0c1020'; g.fillRect(0, 0, 512, 128);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 56px ${FONT}`;
  g.lineWidth = 10; g.strokeStyle = hue; g.shadowColor = hue; g.shadowBlur = 20; g.strokeText(txt, 256, 66);
  g.shadowBlur = 0; g.fillStyle = '#fff'; g.fillText(txt, 256, 66);
  return tex(c);
}
function paintCarpet() {   // red carpet with gold border
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(33);
  g.fillStyle = '#8e1a26'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 900; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,210,160,.05)' : 'rgba(0,0,0,.08)'; g.fillRect(rnd() * 256, rnd() * 256, 2, 2); }
  g.fillStyle = '#c8a23a'; g.fillRect(0, 0, 256, 18); g.fillRect(0, 238, 256, 18);
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function paintPaparazzi() {   // dark flat silhouette with a raised camera + tele lens (alpha cut-out)
  const c = cv(128, 256), g = c.getContext('2d')!;
  g.fillStyle = '#171220';
  g.beginPath(); g.arc(64, 56, 26, 0, 7); g.fill();                                    // head
  g.beginPath(); g.moveTo(34, 92); g.lineTo(94, 92); g.lineTo(104, 256); g.lineTo(24, 256); g.closePath(); g.fill();   // coat
  g.fillStyle = '#0d0a12'; g.fillRect(56, 128, 46, 26); g.fillRect(102, 133, 16, 16);   // camera body + lens
  g.fillStyle = '#ffd24a'; g.fillRect(60, 132, 8, 8);                                   // lit screen
  return tex(c);
}
function paintHallFloor() {   // hall concrete with wear + aisle edge (readable, not murky)
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(41);
  g.fillStyle = '#4a4048'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 500; i++) { g.fillStyle = rnd() < 0.5 ? 'rgba(255,255,255,.05)' : 'rgba(0,0,0,.10)'; g.fillRect(rnd() * 256, rnd() * 256, 3, 3); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function paintArchiveFloor() {   // archive floor: lighter grey speckle (dim room, not a black one)
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(61);
  g.fillStyle = '#5a5148'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 600; i++) { g.fillStyle = ['#645a50', '#524940', '#6c6258'][Math.floor(rnd() * 3)]; g.fillRect(rnd() * 256, rnd() * 256, 3, 3); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function paintCarpetRoom() {   // boardroom carpet: dark blue-grey speckle
  const c = cv(256, 256), g = c.getContext('2d')!, rnd = R(51);
  g.fillStyle = '#424a5e'; g.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 700; i++) { g.fillStyle = ['#4c5468', '#3a4256', '#565e72'][Math.floor(rnd() * 3)]; g.fillRect(rnd() * 256, rnd() * 256, 3, 3); }
  const t = tex(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

// ---------------- the studio boardroom (cx 64) ----------------
export const Boardroom: React.FC = () => {
  const M = useMemo(() => ({
    wall: toon({color: '#9aa2ae'}), wallDark: toon({color: '#7e8794'}), ceil: toon({color: '#b8bcc6'}),
    floor: toon({map: paintCarpetRoom()}), wood: toon({map: drawWood('#6b4a32', {planks: 7})}),
    chair: toon({color: '#3a3f4a'}), paper: toon({color: '#f2eee6'}), phone: toon({color: '#e8e2d4'}), phoneRed: toon({color: '#c8342a'}), phoneInk: toon({color: '#241726'}),
    phoneLit: new THREE.MeshBasicMaterial({color: new THREE.Color(1.6, 1.7, 2.2), fog: false}),
    win: emis(paintWindow(), 1.15), winGlow: glowMat('#8fb4ff', 0.18), panel: new THREE.MeshBasicMaterial({color: new THREE.Color(1.4, 1.4, 1.45), fog: false}),
    no: emis(tex(drawSign(['NO'], {w: 128, h: 64, bg: '#f2eee6', fg: '#b02a30', border: '#c8b8a0'})), 1),
    clock: toon({color: '#f4f0e8'}),
  }), []);
  return (<group>
    <mesh material={M.floor} position={[64, -0.01, -1.5]}><boxGeometry args={[16.6, 0.02, 13.6]} /></mesh>
    {/* back wall with the giant window + STUDIOS wordmark, side walls, front wall with door */}
    <mesh material={M.wall} position={[64, 2.2, -8]}><boxGeometry args={[16.6, 4.4, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[55.85, 2.2, -1.5]}><boxGeometry args={[0.3, 4.4, 13.6]} /></mesh>
    <mesh material={M.wallDark} position={[72.15, 2.2, -1.5]}><boxGeometry args={[0.3, 4.4, 13.6]} /></mesh>
    <mesh material={M.wallDark} position={[59.25, 2.2, 4.85]}><boxGeometry args={[6.5, 4.4, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[68.75, 2.2, 4.85]}><boxGeometry args={[6.5, 4.4, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[64, 4.1, 4.85]}><boxGeometry args={[4.6, 0.6, 0.3]} /></mesh>
    <mesh material={M.ceil} position={[64, 4.55, -1.5]}><boxGeometry args={[16.6, 0.1, 13.6]} /></mesh>
    <mesh material={M.wall} position={[64, 4.35, -8.05]}><boxGeometry args={[13.4, 0.14, 0.22]} /></mesh>   {/* window head */}
    {/* the window: night skyline with the looming STUDIOS tower (the same tower the hook looked up at) */}
    <mesh material={M.win} position={[64, 2.45, -7.83]}><planeGeometry args={[13.4, 2.9]} /></mesh>
    <mesh material={M.winGlow} position={[64, 2.45, -7.78]}><planeGeometry args={[14.6, 3.6]} /></mesh>
    {/* ceiling light panels */}
    <mesh material={M.panel} position={[60.8, 4.48, -2.6]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[4, 1.2]} /></mesh>
    <mesh material={M.panel} position={[67.2, 4.48, -2.6]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[4, 1.2]} /></mesh>
    {/* the long table + chairs */}
    <mesh material={M.wood} position={[64, 0.76, -3.5]}><boxGeometry args={[8, 0.09, 2.2]} /></mesh>
    <mesh material={M.wood} position={[64, 0.55, -3.5]}><boxGeometry args={[7.3, 0.34, 1.6]} /></mesh>
    {[[-3.6, -0.9], [3.6, -0.9], [-3.6, 0.9], [3.6, 0.9]].map(([dx, dz], i) => (
      <mesh key={i} material={M.wood} position={[64 + dx, 0.31, -3.5 + dz]}><boxGeometry args={[0.14, 0.62, 0.14]} /></mesh>))}
    {[-2.6, -0.9, 0.9, 2.6].map((dx, i) => (<group key={i}>
      <mesh material={M.chair} position={[64 + dx, 0.46, -4.9]}><boxGeometry args={[0.55, 0.09, 0.5]} /></mesh>
      <mesh material={M.chair} position={[64 + dx, 0.82, -5.12]}><boxGeometry args={[0.55, 0.66, 0.09]} /></mesh>
      <mesh material={M.chair} position={[64 + dx, 0.46, -2.1]}><boxGeometry args={[0.55, 0.09, 0.5]} /></mesh>
      <mesh material={M.chair} position={[64 + dx, 0.82, -1.88]}><boxGeometry args={[0.55, 0.66, 0.09]} /></mesh>
    </group>))}
    {/* the NO memo tower (the studio's whole argument, stacked) */}
    {[0, 1, 2, 3, 4].map((i) => (<mesh key={i} material={M.paper}
      position={[66.6 + (i % 2 ? 0.05 : -0.05), 0.83 + i * 0.115, -3.3 + (i % 3 - 1) * 0.03]} rotation={[0, (i % 2 ? 1 : -1) * 0.06, (i % 2 ? 1 : -1) * 0.03]}>
      <boxGeometry args={[0.56, 0.11, 0.42]} /></mesh>))}
    <mesh material={M.no} position={[66.6, 1.37, -3.08]}><planeGeometry args={[0.5, 0.25]} /></mesh>
    {/* the ringing phones pile on the boss's end of the table */}
    {[[62.9, -3.3], [63.4, -4.05], [64.2, -3.4], [65.0, -4.15], [62.8, -4.35], [64.8, -3.25], [63.9, -4.5], [65.4, -3.75], [63.0, -2.85], [64.6, -2.9], [65.3, -3.0]].map(([x, z], i) => (<group key={i} position={[x, 0.83, z]} rotation={[0, i * 0.75, 0]}>
      <mesh material={M.phone}><boxGeometry args={[0.22, 0.06, 0.44]} /></mesh>
      <mesh material={M.phoneInk} position={[0, 0.06, 0.0]}><boxGeometry args={[0.1, 0.05, 0.34]} /></mesh>
      <mesh material={M.phoneLit} position={[0, 0.062, 0.08]} rotation={[-1.5, 0, 0]}><planeGeometry args={[0.14, 0.26]} /></mesh>
    </group>))}
    {/* two chunky RED desk phones, screens lit, ringing at the boss's end of the table */}
    {[[62.2, -3.7], [65.7, -3.9], [63.15, -4.45]].map(([x, z], i) => (<group key={'d' + i} position={[x, 0.86, z]} rotation={[0, i === 1 ? 0.55 : i === 2 ? 0.9 : -0.45, 0]}>
      <mesh material={M.phoneRed}><boxGeometry args={[0.42, 0.15, 0.66]} /></mesh>
      <mesh material={M.phoneRed} position={[0, 0.17, -0.2]}><boxGeometry args={[0.36, 0.2, 0.26]} /></mesh>
      <mesh material={M.phoneLit} position={[0, 0.195, 0.04]} rotation={[-1.5, 0, 0]}><planeGeometry args={[0.24, 0.42]} /></mesh>
    </group>))}
    {/* wall clock */}
    <mesh material={M.clock} position={[58.5, 3.5, -7.82]} rotation={[0.1, 0, 0]}><circleGeometry args={[0.36, 24]} /></mesh>
    <mesh material={M.clock} position={[58.5, 3.5, -7.80]} rotation={[0.1, 0, 0]}><boxGeometry args={[0.02, 0.26, 0.01]} /></mesh>
  </group>);
};

/** the GREENLIT stamp panel: slams onto the table on the word "caves" (F3 sign slam) */
function paintGreenlit() {   // the GREENLIT stamp: big text + subtitle, double-stroked like a rubber stamp
  const c = cv(512, 224), g = c.getContext('2d')!;
  g.fillStyle = '#0c1020'; g.fillRect(0, 0, 512, 224);
  g.strokeStyle = '#8affde'; g.lineWidth = 10; g.strokeRect(7, 7, 498, 210);
  g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `900 92px ${FONT}`;
  g.lineWidth = 14; g.strokeStyle = '#8affde'; g.shadowColor = '#8affde'; g.shadowBlur = 26; g.strokeText('GREENLIT', 256, 96);
  g.shadowBlur = 0; g.fillStyle = '#fff'; g.fillText('GREENLIT', 256, 96);
  g.font = `900 34px ${FONT}`; g.fillStyle = '#8affde'; g.fillText('EFFECTIVE IMMEDIATELY', 256, 178);
  return tex(c);
}
export const GreenlitPop: React.FC<{f: number}> = ({f}) => {
  const M = useMemo(() => ({g: emis(paintGreenlit(), 1.1), glow: glowMat('#8affde', 0.16)}), []);
  const t = f / 30, t0 = T('caves', 'caves'), u = cl((t - t0) / 0.34), s = pop(u) * 1;
  if (u <= 0) return null;
  return (<group position={[64, 1.9 + 0.5 * (1 - u), -3.4]} scale={[s, s, s]}>
    <mesh material={M.g} position={[0, 0, 0]}><planeGeometry args={[1.7, 0.75]} /></mesh>
    <mesh material={M.glow} position={[0, 0, 0.05]}><planeGeometry args={[2.3, 1.2]} /></mesh>
  </group>);
};

// ---------------- the archive bay (cx 90) ----------------
export const ArchiveBay: React.FC = () => {
  const M = useMemo(() => ({
    wall: toon({color: '#968a7c'}), wallDark: toon({color: '#7b7068'}), floor: toon({map: paintArchiveFloor()}),
    wood: toon({map: drawWood('#7a5f48', {planks: 5})}), box: toon({color: '#9a7a56'}),
    box2: toon({color: '#6e5a48'}), can: toon({color: '#c8c2b4'}), stand: toon({color: '#2c2830'}), deskTop: toon({map: drawWood('#4a3830', {planks: 4})}),
    drive: new THREE.MeshBasicMaterial({color: new THREE.Color(0.3, 1.15, 0.95), fog: false}), film: new THREE.MeshBasicMaterial({color: new THREE.Color(0.1, 0.32, 0.27), fog: false}),
    panel: new THREE.MeshBasicMaterial({color: new THREE.Color(1.35, 1.38, 1.42), fog: false}),
    driveGlow: glowMat('#4affde', 0.25), screen: emis(paintMonitor(), 1.1), screenGlow: glowMat('#4a9fff', 0.16),
    label: emis(tex(drawSign(['TEST FOOTAGE', 'REEL 7'], {w: 512, h: 128, bg: '#1a1418', fg: '#ffd24a', border: '#5a4a30'})), 1),
  }), []);
  const shelfUnit = (x: number) => (<group key={x} position={[x, 0, -5.9]}>
    <mesh material={M.wood} position={[0, 1.3, 0]}><boxGeometry args={[2.6, 2.6, 0.85]} /></mesh>
    {[0.45, 1.1, 1.75, 2.4].map((y, i) => (<mesh key={i} material={M.wood} position={[0, y, 0.46]}><boxGeometry args={[2.6, 0.07, 0.1]} /></mesh>))}
    {Array.from({length: 14}, (_, i) => { const r = R(90 + x * 7 + i)();
      return i % 5 === 4
        ? <mesh key={i} material={M.can} position={[-1.05 + (i % 7) * 0.35, 0.62 + Math.floor(i / 7) * 0.65 + 0.17, 0.42]} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.3, 14]} /></mesh>
        : <mesh key={i} material={r < 0.5 ? M.box : M.box2}
        position={[-1.05 + (i % 7) * 0.35, 0.62 + Math.floor(i / 7) * 0.65 + 0.14, 0.42 + r * 0.06]}><boxGeometry args={[0.3, 0.26, 0.4]} /></mesh>; })}
  </group>);
  return (<group>
    <mesh material={M.floor} position={[90, -0.01, -1.5]}><boxGeometry args={[12.6, 0.02, 11.6]} /></mesh>
    <mesh material={M.wall} position={[90, 1.8, -7]}><boxGeometry args={[12.6, 3.6, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[83.85, 1.8, -1.5]}><boxGeometry args={[0.3, 3.6, 11.6]} /></mesh>
    <mesh material={M.wallDark} position={[96.15, 1.8, -1.5]}><boxGeometry args={[0.3, 3.6, 11.6]} /></mesh>
    <mesh material={M.wallDark} position={[86.5, 1.8, 3.85]}><boxGeometry args={[4.6, 3.6, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[93.5, 1.8, 3.85]}><boxGeometry args={[4.6, 3.6, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[90, 3.45, 3.85]}><boxGeometry args={[3.4, 0.3, 0.3]} /></mesh>
    <mesh material={M.wall} position={[90, 3.75, -1.5]}><boxGeometry args={[12.6, 0.1, 11.6]} /></mesh>
    <mesh material={M.panel} position={[90, 3.68, -3.2]} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={[3.2, 1.1]} /></mesh>
    {/* three shelf units of archived film + the one glowing reel on its stand, out in the aisle */}
    {shelfUnit(86.2)}{shelfUnit(90.02)}{shelfUnit(93.84)}
    <mesh material={M.stand} position={[90, 0.5, -5.2]}><boxGeometry args={[0.55, 1.0, 0.55]} /></mesh>
    {/* the test reel: a real film reel (rim + spokes + hub), glowing cyan in the dark */}
    <group position={[90, 1.3, -5.15]} rotation={[0.06, 0, 0]}>
      <mesh material={M.film}><circleGeometry args={[0.33, 24]} /></mesh>
      <mesh material={M.drive}><torusGeometry args={[0.34, 0.065, 10, 28]} /></mesh>
      {[0, 1, 2, 3].map((k) => (<mesh key={k} material={M.drive} rotation={[0, 0, k * Math.PI / 4]}>
        <boxGeometry args={[0.55, 0.045, 0.045]} /></mesh>))}
      <mesh material={M.drive} rotation={[Math.PI / 2, 0, 0]}><cylinderGeometry args={[0.13, 0.13, 0.1, 16]} /></mesh>
    </group>
    <mesh material={M.driveGlow} position={[90, 1.3, -4.9]}><planeGeometry args={[1.7, 1.7]} /></mesh>
    <mesh material={M.label} position={[90, 1.75, -5.05]} rotation={[0.12, 0, 0]}><planeGeometry args={[1.1, 0.28]} /></mesh>
    {/* the editing desk + its monitor (the only other lit thing) */}
    <mesh material={M.deskTop} position={[93.2, 0.74, -2.4]}><boxGeometry args={[2.7, 0.08, 1.25]} /></mesh>
    <mesh material={M.deskTop} position={[93.2, 0.36, -2.4]}><boxGeometry args={[2.1, 0.68, 0.9]} /></mesh>
    <mesh material={M.stand} position={[93.2, 1.18, -2.75]}><boxGeometry args={[1.0, 0.62, 0.09]} /></mesh>
    <mesh material={M.screen} position={[93.2, 1.18, -2.70]}><planeGeometry args={[0.92, 0.54]} /></mesh>
    <mesh material={M.screenGlow} position={[93.2, 1.18, -2.62]}><planeGeometry args={[1.8, 1.2]} /></mesh>
  </group>);
};

// ---------------- the comic-con hall (cx 112) ----------------
export const ConHall: React.FC = () => {
  const M = useMemo(() => ({
    wall: toon({color: '#3c3340'}), wallDark: toon({color: '#2e2732'}), floor: toon({map: paintHallFloor()}),
    aisle: toon({map: (() => { const t = paintCarpet(); t.repeat.set(8, 16); return t; })()}),
    seat: toon({color: '#7a2a30'}), seatBack: toon({color: '#64222a'}),
    screen: emis(paintScreen(), 1.25), screenGlow: glowMat('#ff6a5a', 0.3),
    bannerA: emis(tex(drawSign(['COMIC-CON'], {w: 512, h: 128, bg: '#b02a30', fg: '#ffd24a'})), 0.9),
    bannerB: emis(tex(drawSign(['HALL H'], {w: 512, h: 128, bg: '#2a5f9a', fg: '#fff'})), 0.9),
  }), []);
  const rows = useMemo(() => {
    const o: React.ReactNode[] = [];
    for (const side of [0, 1]) for (let r = 0; r < 6; r++) {
      const z = -5.6 + r * 1.35, cx = side ? 120 : 104;
      o.push(<group key={`${side}${r}`}>
        <mesh material={M.seat} position={[cx, 0.42, z]}><boxGeometry args={[5.4, 0.09, 0.62]} /></mesh>
        <mesh material={M.seatBack} position={[cx, 0.86, z - 0.26]}><boxGeometry args={[5.4, 0.86, 0.1]} /></mesh>
      </group>);
    }
    return o;
  }, [M]);
  return (<group>
    <mesh material={M.floor} position={[112, -0.01, -2]}><boxGeometry args={[24.6, 0.02, 16.6]} /></mesh>
    <mesh material={M.wall} position={[112, 3.5, -10]}><boxGeometry args={[24.6, 7, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[99.85, 3.5, -2]}><boxGeometry args={[0.3, 7, 16.6]} /></mesh>
    <mesh material={M.wallDark} position={[124.15, 3.5, -2]}><boxGeometry args={[0.3, 7, 16.6]} /></mesh>
    <mesh material={M.wallDark} position={[105, 3.5, 5.85]}><boxGeometry args={[9, 7, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[119, 3.5, 5.85]}><boxGeometry args={[9, 7, 0.3]} /></mesh>
    <mesh material={M.wallDark} position={[112, 6.55, 5.85]}><boxGeometry args={[8, 0.9, 0.3]} /></mesh>
    <mesh material={M.wall} position={[112, 6.95, -2]}><boxGeometry args={[24.6, 0.1, 16.6]} /></mesh>
    {/* the giant screen: the two leaked minutes flaring over the crowd */}
    <mesh material={M.screen} position={[112, 3.6, -9.78]}><planeGeometry args={[10.4, 4.9]} /></mesh>
    <mesh material={M.screenGlow} position={[112, 3.6, -9.7]}><planeGeometry args={[16, 8]} /></mesh>
    {/* aisle carpet + seat rows */}
    <mesh material={M.aisle} position={[112, 0.012, -2]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[6.4, 15.5]} /></mesh>
    {rows}
    {/* side banners */}
    {[[-4.5, 1], [1.5, 0], [4.5, 1]].map(([z, k], i) => (<group key={i}>
      <mesh material={k ? M.bannerA : M.bannerB} position={[100.05, 3.2, -2 + (z as number)]} rotation={[0, Math.PI / 2, 0]}><planeGeometry args={[3.4, 0.85]} /></mesh>
      <mesh material={k ? M.bannerB : M.bannerA} position={[123.95, 3.2, -2 + (z as number)]} rotation={[0, -Math.PI / 2, 0]}><planeGeometry args={[3.4, 0.85]} /></mesh>
    </group>))}
  </group>);
};

// ---------------- the premiere dressing (night avenue, COMICS block x -27..-20) ----------------
export const PremiereDressing: React.FC<{f: number}> = ({f}) => {
  const M = useMemo(() => ({
    carpet: toon({map: (() => { const t = paintCarpet(); t.repeat.set(3, 2); return t; })()}),
    pole: toon({color: '#c8a23a'}), marquee: emis(paintMarquee(), 1.2), marqueeGlow: glowMat('#ff8a6a', 0.22),
    poster: emis(paintPoster(), 1.05), papa: new THREE.MeshBasicMaterial({map: paintPaparazzi(), transparent: true, side: THREE.DoubleSide, fog: false}),
    frame: toon({color: '#1a1418'}), money: emis(paintMoney(), 1.25), moneyGlow: glowMat('#ffd24a', 0.3),
  }), []);
  const t = f / 30, t0 = T('opens', 'million'), u = cl((t - t0) / 0.34), s = pop(u);
  const money = shotAt(f).name === 'opens' && u > 0;
  return (<group>
    {/* red carpet + brass poles down the sidewalk */}
    <mesh material={M.carpet} position={[-23.8, 0.015, 6.65]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[5.2, 3.3]} /></mesh>
    {[-26.1, -25.1, -24.1, -23.3, -22.5, -21.5].map((x, i) => (<group key={i} position={[x, 0, i % 2 ? 5.3 : 8.0]}>
      <mesh material={M.pole} position={[0, 0.5, 0]}><cylinderGeometry args={[0.045, 0.045, 1.0, 10]} /></mesh>
      <mesh material={M.pole} position={[0, 0.03, 0]}><cylinderGeometry args={[0.22, 0.24, 0.05, 12]} /></mesh>
      <mesh material={M.pole} position={[0, 1.02, 0]}><sphereGeometry args={[0.075, 10, 8]} /></mesh>
    </group>))}
    {/* the bulb marquee over the theater + the poster in the window */}
    <mesh material={M.frame} position={[-23.5, 5.8, 4.44]}><boxGeometry args={[6.4, 1.66, 0.34]} /></mesh>
    <mesh material={M.marquee} position={[-23.5, 5.8, 4.63]}><planeGeometry args={[5.7, 1.1]} /></mesh>
    <mesh material={M.marqueeGlow} position={[-23.5, 5.8, 4.68]}><planeGeometry args={[7.2, 2.1]} /></mesh>
    <mesh material={M.poster} position={[-23.5, 2.15, 4.17]}><planeGeometry args={[1.5, 2.15]} /></mesh>
    {/* paparazzi silhouettes along the curb */}
    {[[-25.8, 7.95, 1.0], [-22.8, 8.15, 0.95], [-20.5, 7.9, 1.02]].map(([x, z, h], i) => (
      <mesh key={i} material={M.papa} position={[x, h / 2, z]} rotation={[0, Math.PI + (i - 1) * 0.12, 0]}><planeGeometry args={[0.62, h]} /></mesh>))}
    {/* the $132,000,000 slam board (F3): pops on the word "million" */}
    {money && (<group position={[-23.5, 7.9, 4.5]} scale={[s, s, s]}>
      <mesh material={M.frame} position={[0, 0, -0.08]}><boxGeometry args={[4.1, 1.15, 0.16]} /></mesh>
      <mesh material={M.money} position={[0, 0, 0]}><planeGeometry args={[4.6, 1.15]} /></mesh>
      <mesh material={M.moneyGlow} position={[0, 0, 0.06]}><planeGeometry args={[4.4, 1.2]} /></mesh>
    </group>)}
  </group>);
};

// ---------------- the viral view counters (fire beat, night avenue facades) ----------------
export const Counters: React.FC<{f: number}> = ({f}) => {
  const M = useMemo(() => ({
    c1: emis(paintCounter('1,000,000 VIEWS', '#4ae0ff'), 1.25), g1: glowMat('#4ae0ff', 0.18),
    c2: emis(paintCounter('5,000,000 VIEWS', '#ffd24a'), 1.25), g2: glowMat('#ffd24a', 0.25),
  }), []);
  const t = f / 30, t1 = SHOT_REAL.fire + 0.35, t2 = t1 + 0.55;
  const p = (x: number) => pop(cl((t - x) / 0.3));
  return (<group>
    {/* the counter banner hangs dead-center on the crane's axis, the count-up joins it a beat later */}
    {t >= t1 && (<group position={[0.5, 6.4, 10.2]} scale={p(t1)}>
      <BannerBar />
      <group rotation={[0, -1.35, 0]}><mesh material={M.c1}><planeGeometry args={[8.4, 1.7]} /></mesh><mesh material={M.g1} position={[0, 0, 0.06]}><planeGeometry args={[8.8, 2.0]} /></mesh></group>
    </group>)}
    {/* the count-up joins BELOW the main banner (stacked signs - vertical separation keeps both readable) */}
    {t >= t2 && (<group position={[7.5, 3.4, 12]} scale={p(t2)}>
      <BannerBar />
      <group rotation={[0, -1.2, 0]}>
        <mesh position={[0, 0, -0.05]}><boxGeometry args={[7, 1.7, 0.08]} /><meshBasicMaterial color={'#10141c'} fog={false} /></mesh>
        <mesh material={M.c2}><planeGeometry args={[6.6, 1.5]} /></mesh><mesh material={M.g2} position={[0, 0, 0.06]}><planeGeometry args={[7.8, 2.3]} /></mesh>
      </group>
    </group>)}
  </group>);
};

/** thin dark support bar above an overhead banner (grounds the floating neon) */
const BannerBar = () => {
  const M = useMemo(() => ({bar: toon({color: '#1a1418'})}), []);
  return <mesh material={M.bar} position={[0, 0.95, 0]}><boxGeometry args={[7, 0.07, 0.07]} /></mesh>;
};
