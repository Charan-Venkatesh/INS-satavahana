import { advanceFront } from './pipe-front.js';
// Screen 3 — Storage Battery and Panel Cooling System. Fixed top view of the supplied schematic in the style of screens 1
// and 2: glass pipes with circuit 1's water-blue flow, tap-to-operate valves drawn as the schematic's symbols (gate,
// stop-check, angle and needle valves), white/red/green states, warnings and interlocks. Pumps 40/15 and 5/17 are the
// Blender pump set (pump_set.glb); the battery pits reuse screen 2's cells.
// Plan coordinates are the supplied schematic's (upright photo, 2000 × 1562, x right, y down); world = (x − 1000, h, y − 786).
// Compartments left to right: M/R | E/R | III | C/R | F/E. Upper line = warm return to the coolers; lower line = cooled
// supply from the pumps.
import './offline-support.js';
import {attachZoom} from './zoom-control.js';
let Z = { z: 1, px: 0, py: 0 };   // zoom state (zoom-control.js)
import * as T from 'three';
import {battery3D, facing, openBatteryDetail} from './battery-detail.js';
import {openPitDetail} from './pit-detail.js';
import {openBlowerDetail} from './blower-detail.js';
import {initCoach, demoSpeed} from './coach.js';
import {loadPump, PUMP_REV_PER_S, PUMP_SPIN_UP_S, PUMP_COAST_S} from './pump-model.js';

const host = document.querySelector('#viewport'), labelsRoot = document.querySelector('#labels'), circuit = document.querySelector('#circuit');
// client: fill the wide screen and give the crowded C/R plant room. Plan x is spread piecewise: M/R..III and F/E
// a little, C/R (920-1435 on the drawing) much more. Parts keep their shape; only positions spread.
// client: single page — the whole circuit fits the screen (no sideways scroll); zoom in for detail
const WIDE = 1, XA = 1.16 * WIDE, XB = 1.70 * WIDE, XC = 1.18 * WIDE, SX = 1.32 * WIDE, X0 = -105.6 * WIDE;
const WX = x => x <= 920 ? X0 + (x - 920) * XA : x <= 1435 ? X0 + (x - 920) * XB : X0 + 515 * XB + (x - 1435) * XC;
const WXinv = w => w <= X0 ? 920 + (w - X0) / XA : w <= X0 + 515 * XB ? 920 + (w - X0) / XB : 1435 + (w - X0 - 515 * XB) / XC;
const P = (x, y, h = 0) => new T.Vector3(WX(x), h, y - 786);
const PIPE_Y = 24;
const FILL_SPEED = 175;                                  // plan units / s at which pumped water fills a pipe up to the next closed part
const LAMP_IDLE = new T.Color('#8e9ca3'),   // light backdrop: idle rings in grey so they still show
      LAMP_OFF = new T.Color('#9aa7ae'), LAMP_ON = new T.Color('#22b45a');

// ---------------------------------------------------------------- renderer, camera, light
// phones and tablets (touch, coarse pointer) render at most 2× so the scene fits in their graphics memory
const PHONE = matchMedia('(pointer: coarse)').matches;
function sharpRatio() { return Math.min(PHONE ? 2 : 4, (devicePixelRatio || 1) * (window.visualViewport?.scale || 1)); }
const renderer = new T.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(sharpRatio()); renderer.outputColorSpace = T.SRGBColorSpace;
renderer.toneMapping = T.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
host.append(renderer.domElement);
const scene = new T.Scene(); scene.background = new T.Color('#ccdaea');
const camera = new T.OrthographicCamera(-1000, 1000, 600, -600, 1, 8000);
camera.position.set(0, 3000, 0); camera.up.set(0, 0, -1); camera.lookAt(0, 0, 0);
{
  const s = new T.Scene(), pm = new T.PMREMGenerator(renderer), lit = new T.MeshBasicMaterial({ color: new T.Color(6, 6, 6), side: T.DoubleSide });
  s.background = new T.Color('#2a2f36');
  for (const [w, d, x, z] of [[14, .5, 0, -2], [.5, 14, -2.5, 0], [14, .25, 0, 3], [.25, 14, 3, 0]]) { const m = new T.Mesh(new T.PlaneGeometry(w, d), lit); m.rotation.x = Math.PI / 2; m.position.set(x, 6, z); s.add(m); }
  scene.environment = pm.fromScene(s, .02).texture; pm.dispose();
}
scene.add(new T.HemisphereLight('#dfefff', '#20282c', 1.1));
const sun = new T.DirectionalLight('#ffffff', 1.6); sun.position.set(-600, 2000, -900); scene.add(sun);

// ---------------------------------------------------------------- textures
function canvasTexture(size, draw) { const c = document.createElement('canvas'); c.width = c.height = size; draw(c.getContext('2d'), size); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; }
const glowTex = canvasTexture(128, (c, s) => { const g = c.createRadialGradient(s / 2, s / 2, 0, s / 2, s / 2, s / 2); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.45)'); g.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = g; c.fillRect(0, 0, s, s); });
const flameTex = canvasTexture(128, (c, s) => { const g = c.createRadialGradient(s / 2, s * .62, 2, s / 2, s * .55, s * .45); g.addColorStop(0, 'rgba(255,250,215,1)'); g.addColorStop(.4, 'rgba(255,190,80,.9)'); g.addColorStop(1, 'rgba(255,90,20,0)'); c.fillStyle = g; c.beginPath(); c.moveTo(s / 2, s * .08); c.bezierCurveTo(s * .9, s * .5, s * .78, s * .95, s / 2, s * .95); c.bezierCurveTo(s * .22, s * .95, s * .1, s * .5, s / 2, s * .08); c.fill(); });
const floorTex = canvasTexture(512, (c, s) => { const g = c.createRadialGradient(s / 2, s * .42, 10, s / 2, s / 2, s * .72); g.addColorStop(0, '#e4ecf5'); g.addColorStop(.45, '#dce6f1'); g.addColorStop(1, '#ccdaea'); c.fillStyle = g; c.fillRect(0, 0, s, s); });
const sprite = (tex, color, scale, opacity = 1) => { const m = new T.Sprite(new T.SpriteMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, blending: T.AdditiveBlending })); m.scale.setScalar(scale); return m; };

// ---------------------------------------------------------------- materials
const mat = {
  metal: new T.MeshStandardMaterial({ color: '#b9c2c8', metalness: .85, roughness: .32 }),
  dark: new T.MeshStandardMaterial({ color: '#2a3237', metalness: .5, roughness: .5 }),
  red: new T.MeshStandardMaterial({ color: '#c8322b', metalness: .3, roughness: .4 }),
  glass: new T.MeshPhysicalMaterial({ color: '#8fb3c6', metalness: 0, roughness: .06, transparent: true, opacity: .34, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.6 }),   // writes depth: overlapping pipes show one glass surface, so joints blend
  flange: new T.MeshStandardMaterial({ color: '#9aa6ad', metalness: .8, roughness: .35 }),
  pit: new T.MeshStandardMaterial({ color: '#eef2f5', metalness: .05, roughness: .95 })
};


// ---------------------------------------------------------------- pipe network
// Each pipe runs from one node to the next in the direction air moves. Nodes are the valves, flaps, blowers, junctions,
// air sources and outlets of the drawing. Air "reaches" a pipe when everything upstream of it is open (it then fills
// the pipe and rests against the closed part at its end); it "flows" only where the model gives it a flow rate.
const AIR = { warm: new T.Color('#d93025'), cold: new T.Color('#1f6fe0'), side: new T.Color('#16a3a0'), air: new T.Color('#8e44ad') };   // drawing's colours: gold supply, red return; air (blowing line) in purple, apart from the water   // circuit 1's blues: warm return, cooled supply, side loop   // air in cool blue-greys (pit air greyer, treated air bluer), dark enough for the light backdrop
const pipes = [];
function roundedPath(pts, r = 26) {
  const v = pts.map(([x, y, h]) => P(x, y, h ?? PIPE_Y)), path = new T.CurvePath(); let cur = v[0];
  for (let i = 1; i < v.length; i++) {
    const a = v[i - 1], b = v[i], c = v[i + 1];
    if (!c) { path.add(new T.LineCurve3(cur, b)); break; }
    const d1 = b.clone().sub(a), d2 = c.clone().sub(b), rr = Math.min(r, d1.length() / 2, d2.length() / 2);
    const p1 = b.clone().addScaledVector(d1.normalize(), -rr), p2 = b.clone().addScaledVector(d2.normalize(), rr);
    path.add(new T.LineCurve3(cur, p1)); path.add(new T.QuadraticBezierCurve3(p1, b, p2)); cur = p2;
    (path.bends ||= []).push([p1, d1.clone()], [p2, d2.clone()]);
  }
  return path;
}
// ---- fittings: how each pipe end meets what it connects to
// Pipes stop at the face of the part they enter (valve body, flap, filter, cooler, non-return valve, burner, louvre)
// and are bolted to it with a flange; at tees and corner junctions they run into a metal fitting body with a coupling
// sleeve over each joint; every 90° bend is a formed elbow with a weld band at each end. Blower ports keep their own
// flange and inlet duct.
const FACE = {}, FACE_OF = FACE;                          // filled from each part's own face size once the parts exist
const JUNCTIONS = new Set(['LJ', 'L1', 'LE', 'LM', 'MT', 'MB', 'UM', 'UE', 'ET', 'EB', 'U3', 'T3', 'J3b', 'U4', 'U5', 'UF', 'J', 'S77', 'SUC', 'SH2', 'S1', 'DH0', 'DH', 'C36', 'C2', 'IXo', 'CMJ', 'BW', 'BG', 'BH', 'LF', 'TF', 'JF', 'MA3',  'TK']);
const BLOWERS = new Set(['p1', 'p2']);                     // pump flanges are the model's own
// Joints as on screen 1: a thin steel flange ring with bolt heads at every face a pipe meets, the pipes themselves
// clear glass right through tees and bends (no metal balls or sleeves).
const steel = new T.MeshStandardMaterial({ color: '#c4cbd0', metalness: .95, roughness: .28 }), boltMat = new T.MeshStandardMaterial({ color: '#4a5156', metalness: .9, roughness: .35 });
const UP = new T.Vector3(0, 1, 0);
// every flange ring and bolt is one instance of two shared meshes (two draw calls in all), rebuilt when flanges are added
const FLANGE_RING = new T.CylinderGeometry(1.5, 1.5, .34, 32), FLANGE_BOLT = new T.CylinderGeometry(.13, .13, .62, 10), flangeRings = [], flangeBolts = [];
let flangeMeshes = null;
function flange(at, dir, r) {
  const q = new T.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()), s = new T.Vector3(r, r, r);
  flangeRings.push(new T.Matrix4().compose(at, q, s));
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; flangeBolts.push(new T.Matrix4().compose(at.clone().add(new T.Vector3(Math.cos(a) * r * 1.26, 0, Math.sin(a) * r * 1.26).applyQuaternion(q)), q, s)); }
  flangeMeshes = null;
}
function buildFlanges() {
  for (const [geo, matl, list, i] of [[FLANGE_RING, steel, flangeRings, 0], [FLANGE_BOLT, boltMat, flangeBolts, 1]]) {
    const old = buildFlanges.meshes?.[i]; if (old) { scene.remove(old); old.dispose(); }
    const m = new T.InstancedMesh(geo, matl, list.length); list.forEach((x, k) => m.setMatrixAt(k, x)); m.frustumCulled = false; scene.add(m);
    (buildFlanges.meshes ||= [])[i] = m;
  }
  flangeMeshes = buildFlanges.meshes;
}
// shine: an additive reflection layer over the glass (as on screen 1) so the pipes keep bright highlight streaks
const shineMat = new T.MeshPhysicalMaterial({ color: '#000000', roughness: .02, metalness: 0, envMapIntensity: 1.1, transparent: true, blending: T.AdditiveBlending, depthWrite: false });
// clean joints (as Circuit 2): every glass piece first writes depth only, so where pipes overlap at tees and bends the
// glass is drawn once, not twice (no darker seams); the water and flow underneath still show through
const glassDepth = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true });
function depthTwin(geo, at) { const d = new T.Mesh(geo, glassDepth); d.renderOrder = 5.5; if (at) d.position.copy(at); scene.add(d); return d; }
function glassTube(geo) { depthTwin(geo); const t = new T.Mesh(geo, mat.glass); t.renderOrder = 6; scene.add(t); const sh = new T.Mesh(geo, shineMat); sh.renderOrder = 7; scene.add(sh); return t; }
const fittedJunctions = new Set();
function junction(name, at, r) { if (fittedJunctions.has(name)) return; fittedJunctions.add(name); const g = new T.SphereGeometry(r * .995, 32, 20); depthTwin(g, at); const m = new T.Mesh(g, mat.glass); m.position.copy(at); m.renderOrder = 6; scene.add(m); const sh = new T.Mesh(g, shineMat); sh.position.copy(at); sh.renderOrder = 7; scene.add(sh); }
// shorten a plan polyline at either end so it stops at the face of the part it enters
function trimEnds(pts, a, b) {
  const q = pts.map(p => p.slice()), mv = (i, j, d) => { const [x0, y0] = q[i], [x1, y1] = q[j], L = Math.hypot(x1 - x0, y1 - y0); if (!d || !L) return; const sx = x0 <= 920 ? XA : x0 <= 1435 ? XB : XC, k = Math.hypot((x1 - x0) / L * sx, (y1 - y0) / L); d /= k;   /* faces are world sizes: convert to plan along this (spread) direction */ const t = Math.min(d, L - 1) / L; q[i][0] = x0 + (x1 - x0) * t; q[i][1] = y0 + (y1 - y0) * t; };
  mv(0, 1, a); mv(q.length - 1, q.length - 2, b); return q;
}
const chevronShape = new T.Shape([new T.Vector2(-9, -11), new T.Vector2(3, 0), new T.Vector2(-9, 11), new T.Vector2(-3, 0)]);
const CHEV_GEO = new T.ShapeGeometry(chevronShape), CHEV_MAT = new T.MeshBasicMaterial({ color: '#0f2a44', transparent: true, opacity: .95, depthWrite: false, depthTest: false });
// from / to: node names; key: which flow (m³/h) it carries; air: 'dirty' (pit air with H₂), 'clean' (treated) or 'room'
const hoseMat = new T.MeshPhysicalMaterial({ color: '#efe4b8', roughness: .12, transmission: PHONE ? 0 : .35, thickness: 3, transparent: true, opacity: .85, side: T.DoubleSide });   // no transmission pass on phones   // screen 1 battery hose
// flexible joints ~ (drawing): [x, y, vertical, bore] — the pipe passing through each one is bent into the wave
const FLEXES = [[685, 975, false, 9], [815, 975, false, 9], [1519, 950, false, 9], [1652, 950, false, 9], [1158, 1065, true, 12], [1101, 1262, false, 5.5]], FLEX_L = 46, FLEX_A = r => r > 10 ? r * .8 : Math.max(9, r * 1.15);   // wave height: reads as the drawing's ~
const waveAt = (x, y, vertical, dir, A) => Array.from({ length: 17 }, (_, i) => { const t = i / 16, along = -dir * FLEX_L / 2 + dir * FLEX_L * t, off = A * Math.sin(Math.PI * 3 * (dir > 0 ? t : 1 - t));   /* same S whichever way the water runs, so pipe and hose sleeve coincide */ return vertical ? [x + off, y + along] : [x + along, y + off]; });
function addWaves(pts) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    for (const [fx, fy, v, r] of FLEXES) {
      if (!v && Math.abs(y0 - fy) < 1 && Math.abs(y1 - fy) < 1 && Math.min(x0, x1) + FLEX_L / 2 < fx && fx < Math.max(x0, x1) - FLEX_L / 2) out.push(...waveAt(fx, fy, false, Math.sign(x1 - x0), FLEX_A(r)));
      if (v && Math.abs(x0 - fx) < 1 && Math.abs(x1 - fx) < 1 && Math.min(y0, y1) + FLEX_L / 2 < fy && fy < Math.max(y0, y1) - FLEX_L / 2) out.push(...waveAt(fx, fy, true, Math.sign(y1 - y0), FLEX_A(r)));
    }
    out.push(pts[i]);
  }
  return out;
}
function pipe(from, to, key, pts, air, { r = 13, curve = null, ghost = false } = {}) {   // ghost: water only, inside a glass pipe drawn by another entry (a line that runs both ways)
  if (!curve) pts = addWaves(pts);
  if (!curve) pts = trimEnds(pts, FACE[from] || 0, FACE[to] || 0);
  const path = curve || roundedPath(pts), len = path.getLength();
  const geo = new T.TubeGeometry(path, Math.max(16, Math.round(len / 6)), r, 16, false);
  if (curve) { const h = new T.Mesh(geo, hoseMat); h.renderOrder = 6; scene.add(h); } else if (!ghost) glassTube(geo);
  if (!curve && !ghost && r > 4) {
    for (const [node, u, sgn] of [[from, 0, 1], [to, 1, -1]]) {
      const at = path.getPointAt(u), t = path.getTangentAt(u).multiplyScalar(sgn);   // t points from the end into the pipe
      if (BLOWERS.has(node) || /^H[ABC]$/.test(node) || (/^M[LR]\d/.test(node) && !JUNCTIONS.has(node))) continue;   // blower ports and manifold tees have their own
      if (JUNCTIONS.has(node)) { junction(node, at, r); continue; }   // tees and corners: one smooth glass passage, no flanges crowding them
      else flange(at, t, r);
    }
  }
  // air as on screen 1: a bundle of light filaments across the bore with a gentle twist; a bright head with a fading
  // tail runs along each at the pipe's flow speed, and only as far as the air has reached
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { uPhase: { value: Math.random() * 10 }, uAlpha: { value: 0 }, uReach: { value: 0 }, uLen: { value: len }, uColor: { value: AIR[air].clone() } },
    vertexShader: 'attribute float aU;attribute float aSeed;varying float vU;varying float vS;void main(){vU=aU;vS=aSeed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float uPhase;uniform float uAlpha;uniform float uReach;uniform float uLen;uniform vec3 uColor;varying float vU;varying float vS;void main(){if(vU/uLen>uReach)discard;float x=fract(uPhase*(.8+.4*vS)-vU/90.+vS*7.);float head=pow(1.-x,4.);float a=uAlpha*(.3+.7*head);if(a<.01)discard;gl_FragColor=vec4(mix(uColor,uColor*.5,head*.6),a);}' });
  const streams = new T.Group(); scene.add(streams); const sPos = [], sU = [], sSeed = [];
  const pts3 = path.getSpacedPoints(Math.max(4, Math.ceil(len / 5))), K = r > 5 ? 22 : 12;   // as circuits 1 and 2 (22 trails per pipe)
  for (let k = 0; k < K; k++) {
    const seed = (k * 37 % K) / K, ang0 = k / K * Math.PI * 2, rr = r * (.25 + .55 * ((k * 53 % 97) / 97)), pos = [], us = [], seeds = [];
    for (let i = 0; i < pts3.length; i++) {
      const a = pts3[Math.max(0, i - 1)], b = pts3[Math.min(pts3.length - 1, i + 1)], d = b.clone().sub(a).normalize();
      const n1 = new T.Vector3(0, 1, 0).cross(d); if (n1.lengthSq() < 1e-6) n1.set(1, 0, 0); n1.normalize(); const n2 = d.clone().cross(n1).normalize();
      const uu = len * i / (pts3.length - 1), ang = ang0 + uu * .02, q = pts3[i].clone().addScaledVector(n1, Math.cos(ang) * rr).addScaledVector(n2, Math.sin(ang) * rr);
      pos.push(q.x, q.y, q.z); us.push(uu); seeds.push(seed);
    }
    for (let i = 1; i < us.length; i++) {                        // as segments, so all of a pipe's trails share one draw call
      sPos.push(pos[i * 3 - 3], pos[i * 3 - 2], pos[i * 3 - 1], pos[i * 3], pos[i * 3 + 1], pos[i * 3 + 2]); sU.push(us[i - 1], us[i]); sSeed.push(seed, seed);
    }
  }
  const sg = new T.BufferGeometry(); sg.setAttribute('position', new T.Float32BufferAttribute(sPos, 3)); sg.setAttribute('aU', new T.Float32BufferAttribute(sU, 1)); sg.setAttribute('aSeed', new T.Float32BufferAttribute(sSeed, 1));
  const lines = new T.LineSegments(sg, m); lines.renderOrder = 4; lines.frustumCulled = false; streams.add(lines);
  let chevron = null;                                                // flow arrows: dark chevrons that travel along the pipe while water flows
  const chevs = [], nChev = Math.max(1, Math.round(len / 440))   /* client: fewer arrows */, cs = Math.max(.7, Math.min(1.4, r / 8.5));
  for (let i = 0; i < nChev; i++) {
    const c = new T.Mesh(CHEV_GEO, CHEV_MAT); c.scale.setScalar(cs); c.rotation.order = 'YXZ'; c.renderOrder = 8; c.visible = false; scene.add(c); chevs.push(c);
  }
  const coreMat = new T.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { uColor: { value: AIR[air].clone() }, uDeep: { value: air === 'air' ? new T.Color('#7b2d9b') : air === 'warm' ? new T.Color('#c62828') : air === 'cold' ? new T.Color('#1557c4') : new T.Color(.03, .38, .36) }, uAlpha: { value: 0 }, uReach: { value: 0 }, uPhase: { value: Math.random() }, uLen: { value: len } },
    vertexShader: 'varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform vec3 uColor;uniform vec3 uDeep;uniform float uAlpha;uniform float uReach;uniform float uPhase;uniform float uLen;varying float vU;void main(){if(vU>uReach)discard;float x=fract(vU*uLen/60.-uPhase);float band=smoothstep(0.,.25,x)*(1.-smoothstep(.45,.75,x));vec3 deep=uDeep;gl_FragColor=vec4(mix(deep,deep*.45,band),uAlpha*(.62+.3*band));}' });
  const core = new T.Mesh(new T.TubeGeometry(path, Math.max(16, Math.round(len / 6)), r * .72, 12, false), coreMat); core.renderOrder = 3; scene.add(core); core.visible = false;   // dark-blue flow band
  const N = Math.max(8, Math.round(len / 4)), lut = path.getSpacedPoints(N - 1), nb = Math.max(3, Math.round(len / (r > 9 ? 16 : 22)));
  const bpos = new Float32Array(nb * 3), bal = new Float32Array(nb), bsz = new Float32Array(nb), bgeo = new T.BufferGeometry();
  bgeo.setAttribute('position', new T.BufferAttribute(bpos, 3).setUsage(T.DynamicDrawUsage)); bgeo.setAttribute('aAlpha', new T.BufferAttribute(bal, 1).setUsage(T.DynamicDrawUsage)); bgeo.setAttribute('aSize', new T.BufferAttribute(bsz, 1));
  const bubbles = Array.from({ length: nb }, (_, i) => { bsz[i] = r * (.45 + Math.random() * .45); return { u: Math.random(), off: (Math.random() * 2 - 1) * r * .45, h: (Math.random() * 2 - 1) * r * .3, sp: .8 + Math.random() * .4, wob: Math.random() * 6.28 }; });
  const bmat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uColor: { value: AIR[air].clone() }, uScale: { value: 1 }, uAlpha: { value: 0 } },
    vertexShader: 'attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}',
    fragmentShader: 'uniform vec3 uColor;uniform float uAlpha;varying float vA;void main(){vec2 c=gl_PointCoord-.5;float d=length(c)*2.;if(d>1.)discard;float rim=smoothstep(.62,.82,d)*(1.-smoothstep(.9,1.,d));float glint=smoothstep(.28,.0,length(c-vec2(-.17,-.17))*2.);vec3 col=mix(uColor,vec3(1.),glint*.8);float a=(rim*.95+.22*(1.-d)+glint*.6)*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}' });
  const bpts = new T.Points(bgeo, bmat); bpts.frustumCulled = false; bpts.renderOrder = 5; scene.add(bpts);
  const ns = Math.max(4, Math.round(len / (r > 9 ? 6 : 9))), spos = new Float32Array(ns * 3), sal = new Float32Array(ns), ssz = new Float32Array(ns), sgeo = new T.BufferGeometry();
  sgeo.setAttribute('position', new T.BufferAttribute(spos, 3).setUsage(T.DynamicDrawUsage)); sgeo.setAttribute('aAlpha', new T.BufferAttribute(sal, 1).setUsage(T.DynamicDrawUsage)); sgeo.setAttribute('aSize', new T.BufferAttribute(ssz, 1));
  const snow = Array.from({ length: ns }, (_, i) => { ssz[i] = r * (.18 + Math.random() * .22); return { u: Math.random(), off: (Math.random() * 2 - 1) * r * .7, h: (Math.random() * 2 - 1) * r * .5, sp: .6 + Math.random() * .8, ph: Math.random() * 6.28, a: .6 + Math.random() * .4 }; });
  const smat = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uScale: { value: 1 }, uAlpha: { value: 0 } },
    vertexShader: 'attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}',
    fragmentShader: 'uniform float uAlpha;varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;vec3 col=mix(vec3(1.),vec3(.55,.62,.68),smoothstep(.55,1.,d));float a=(1.-smoothstep(.75,1.,d))*vA*uAlpha;if(a<.01)discard;gl_FragColor=vec4(col,a);}' });
  const spts = new T.Points(sgeo, smat); spts.frustumCulled = false; spts.renderOrder = 5; scene.add(spts);
  const p = { from, to, key, air, path, len, r, mat: m, streams, chevron, chevs, chevPhase: Math.random(), fill: 0, show: 0, reached: false, lut, N, bubbles, bpos, bal, bgeo, bmat, bpts, snow, spos, sal, sgeo, smat, spts, core, coreMat };
  pipes.push(p); return p;
}
// a pipe that carries flow in the model but is not drawn (water passing through a closed box such as a battery pit)
function hiddenPipe(...a) { const g = new T.Group(); g.visible = false; scene.add(g); const add = scene.add; scene.add = (...o) => g.add(...o); try { return pipe(...a); } finally { scene.add = add; } }
function pipeUpdate(p, dt, q, color, px, now) {
  const flowing = q > 1, target = p.fill > 0 ? (flowing ? 1 : .4) : 0;     // blocked air rests dimly against the closed part
  p.show += (target - p.show) * Math.min(1, dt * 4);
  const u = p.mat.uniforms; u.uAlpha.value = p.show; u.uReach.value = p.fill; u.uColor.value.copy(color);
  u.uPhase.value += dt * (flowing ? .05 + .20 * Math.min(1.5, q / 600) : 0);
  p.streams.visible = p.show > .01;
  const cu = p.coreMat.uniforms; cu.uAlpha.value = p.show; cu.uReach.value = p.fill; cu.uColor.value.copy(color); p.core.visible = p.streams.visible;   // the dark-blue flow, clear on large displays
  cu.uPhase.value += dt * (flowing ? .09 + .18 * Math.min(1.5, q / 600) : 0);       // pulses travel with the flow; still when blocked
  // bubbles ride the flow; where the air is blocked they drift slowly up to the closed part
  const b = p.bmat.uniforms; b.uAlpha.value = p.show; b.uScale.value = px; b.uColor.value.copy(color); p.bpts.visible = p.show > .01;
  if (flowing || p.fill > 0) {
    const v = (flowing ? 16 + 84 * Math.min(1.5, q / 600) : 6) / p.len, t = now / 1000;
    for (let i = 0; i < p.bubbles.length; i++) {
      const s = p.bubbles[i]; s.u += v * s.sp * dt; if (s.u >= (flowing ? 1 : p.fill)) s.u = flowing ? s.u % 1 : Math.random() * p.fill * .3;
      const f = Math.min(1, s.u) * (p.N - 1), k = Math.floor(f), w = f - k, a = p.lut[k], c = p.lut[Math.min(p.N - 1, k + 1)];
      const dx = c.x - a.x, dz = c.z - a.z, L = Math.hypot(dx, dz) || 1, off = s.off + Math.sin(t * 3 + s.wob) * 1.5;
      p.bpos[i * 3] = a.x + dx * w - dz / L * off; p.bpos[i * 3 + 1] = a.y + (c.y - a.y) * w + s.h + 2; p.bpos[i * 3 + 2] = a.z + dz * w + dx / L * off;
      p.bal[i] = s.u <= p.fill ? 1 : 0;
    }
    p.bgeo.attributes.position.needsUpdate = p.bgeo.attributes.aAlpha.needsUpdate = true;
    // snow flakes: drift along a little slower than the bubbles, tumbling across the bore
    p.smat.uniforms.uAlpha.value = p.show; p.smat.uniforms.uScale.value = px;
    for (let i = 0; i < p.snow.length; i++) {
      const s = p.snow[i]; s.u += v * .8 * s.sp * dt; if (s.u >= (flowing ? 1 : p.fill)) s.u = flowing ? s.u % 1 : Math.random() * p.fill * .3;
      const f = Math.min(1, s.u) * (p.N - 1), k = Math.floor(f), w = f - k, a = p.lut[k], c = p.lut[Math.min(p.N - 1, k + 1)];
      const dx = c.x - a.x, dz = c.z - a.z, L = Math.hypot(dx, dz) || 1, off = s.off + Math.sin(t * 1.6 + s.ph) * 3;
      p.spos[i * 3] = a.x + dx * w - dz / L * off; p.spos[i * 3 + 1] = a.y + (c.y - a.y) * w + s.h + Math.cos(t * 1.3 + s.ph) * 2; p.spos[i * 3 + 2] = a.z + dz * w + dx / L * off;
      p.sal[i] = s.u <= p.fill ? s.a : 0;
    }
    p.sgeo.attributes.position.needsUpdate = p.sgeo.attributes.aAlpha.needsUpdate = true;
  }
  p.spts.visible = p.show > .01;
  { const on = flowing && p.fill > 0 && p.show > .5;            // arrows run in the flow direction, only where water is moving
    if (on) p.chevPhase = (p.chevPhase + dt * (14 + 20 * Math.min(1.5, q / 600)) / p.len   /* client: slower flow */) % 1;
    for (let i = 0; i < p.chevs.length; i++) {
      const c = p.chevs[i]; c.visible = on; if (!on) continue;
      const u = ((i + p.chevPhase * p.chevs.length) / p.chevs.length) % 1, f = u * (p.N - 1), k = Math.min(p.N - 2, Math.floor(f)), w = f - k, a = p.lut[k], b = p.lut[k + 1];
      if (u * p.len + 8 > p.fill * p.len && p.fill < 1) { c.visible = false; continue; }
      c.position.set(a.x + (b.x - a.x) * w, Math.max(a.y, b.y) + p.r + 3, a.z + (b.z - a.z) * w);
      c.rotation.set(-Math.PI / 2, Math.atan2(-(b.z - a.z), b.x - a.x), 0);
      c.material.opacity = 1;
    }
  }
  if (p.chevron) { p.chevron.visible = false; p.chevron.material.color.copy(color); p.chevron.material.opacity = p.fill > .5 ? (flowing ? .55 + .4 * Math.sin(now / 200 + p.len) : .3) : 0; }
}
// plumes: where air leaves the circuit (overboard past 58, TO COMPT louvre, galley discharge) a thick blue-white snowy
// cloud pours out, narrow at the mouth, slowing and spreading as it mixes; strength follows the flow. Appearance only.
const plumes = [];
function plume(x, y, dx, dy, key) {
  const n = 560, pos = new Float32Array(n * 3), al = new Float32Array(n), sz = new Float32Array(n), geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage)); geo.setAttribute('aAlpha', new T.BufferAttribute(al, 1).setUsage(T.DynamicDrawUsage)); geo.setAttribute('aSize', new T.BufferAttribute(sz, 1).setUsage(T.DynamicDrawUsage));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uScale: { value: 1 } },
    vertexShader: 'attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}',
    fragmentShader: 'varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,1.8)*vA;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.12,.49,.83),vec3(.60,.85,.99),pow(1.-d,2.)),a);}' });
  const pts = new T.Points(geo, m); pts.frustumCulled = false; pts.renderOrder = 8; scene.add(pts);
  const parts = Array.from({ length: n }, () => ({ age: Math.random(), life: 1.6 + Math.random() * 1.2, live: false }));
  plumes.push({ o: P(x, y, PIPE_Y + 6), d: new T.Vector3(dx, 0, dy).normalize(), key, pos, al, sz, geo, mat: m, pts, parts, level: 0 });
}
function plumeUpdate(pl, dt, q) {
  pl.level += ((q > 1 ? Math.min(1, .75 + q / 700) : 0) - pl.level) * Math.min(1, dt * 2);
  pl.mat.uniforms.uScale.value = pxPerUnit * renderer.getPixelRatio(); pl.pts.visible = pl.level > .01;
  if (!pl.pts.visible) return;
  const side = new T.Vector3(-pl.d.z, 0, pl.d.x);
  for (let i = 0; i < pl.parts.length; i++) {
    const p = pl.parts[i]; p.age += dt / p.life;
    if (p.age >= 1) { p.age %= 1; p.live = Math.random() < pl.level; p.sp = .75 + Math.random() * .5; p.sw = (Math.floor(Math.random() * 5) - 2) / 2 + (Math.random() - .5) * .12; p.up = Math.random(); p.ph = Math.random() * 6.28; }   // five jets
    if (!p.live) { pl.al[i] = 0; continue; }
    const t = p.age, run = (1 - Math.pow(1 - t, 1.6)) * 115 * p.sp, spread = 2 + t * 12;   // fast at the mouth, slowing as it mixes
    const q3 = pl.o.clone().addScaledVector(pl.d, run).addScaledVector(side, p.sw * spread + Math.sin(t * 5 + p.ph) * 2);
    pl.pos[i * 3] = q3.x; pl.pos[i * 3 + 1] = q3.y + p.up * 10; pl.pos[i * 3 + 2] = q3.z;
    pl.sz[i] = 7 + t * 10; pl.al[i] = pl.level * .95 * Math.min(1, t / .06) * Math.pow(1 - t, 1.2);
  }
  pl.geo.attributes.position.needsUpdate = pl.geo.attributes.aAlpha.needsUpdate = pl.geo.attributes.aSize.needsUpdate = true;
}
// flat arrows on the floor showing air entering / leaving the circuit
const arrows = [];
function arrow(x, y, dir, air, key, n = 3, gap = 30) {
  const sh = new T.Shape([new T.Vector2(-26, -3), new T.Vector2(6, -3), new T.Vector2(6, -10), new T.Vector2(20, 0), new T.Vector2(6, 10), new T.Vector2(6, 3), new T.Vector2(-26, 3)]);
  const g = new T.Group(); g.position.copy(P(x, y, 4)); g.rotation.y = -{ r: 0, d: -Math.PI / 2, l: Math.PI, u: Math.PI / 2 }[dir]; scene.add(g);
  const m = new T.MeshBasicMaterial({ color: AIR[air], transparent: true, opacity: .3 });
  for (let i = 0; i < n; i++) { const a = new T.Mesh(new T.ShapeGeometry(sh), m); a.rotation.x = -Math.PI / 2; a.position.z = (i - (n - 1) / 2) * gap; g.add(a); }
  arrows.push({ m, key });
}

// ---------------------------------------------------------------- parts
const parts = new Map();
function lamp(group, r, y = 2) {
  const ring = new T.Mesh(new T.RingGeometry(r - 3, r + 3, 48), new T.MeshBasicMaterial({ color: LAMP_IDLE.clone(), transparent: true, opacity: .95, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = y; group.add(ring);
  const glow = sprite(glowTex, LAMP_IDLE.clone(), r * 3, .35); glow.position.y = y - 1; group.add(glow);
  return { ring, glow, color: LAMP_IDLE.clone() };
}
function addPart(id, type, x, y, title, size, extra) { const p = { id, type, x, y, title, size, ...extra }; parts.set(id, p); return p; }
const wireMat = new T.MeshStandardMaterial({ color: '#8d989f', metalness: .7, roughness: .4 });
function wire(pts, r = 2.5) { const path = new T.CurvePath(); for (let i = 1; i < pts.length; i++) path.add(new T.LineCurve3(P(pts[i - 1][0], pts[i - 1][1], PIPE_Y - 4), P(pts[i][0], pts[i][1], PIPE_Y - 4))); scene.add(new T.Mesh(new T.TubeGeometry(path, pts.length * 4, r, 8, false), wireMat)); }
function dial(x, y, kind = 'arrow', R = 27) {                          // circuit 1's PG: metal rim, white face, ticks 0-4 kg/cm², value window, dark needle
  const c = document.createElement('canvas'); c.width = c.height = 256; const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const top = new T.MeshBasicMaterial({ map: tex, toneMapped: false }), side = new T.MeshStandardMaterial({ color: '#e9eef1', metalness: .95, roughness: .14 });   // bright white face, polished chrome case (as circuit 1)
  const m = new T.Mesh(new T.CylinderGeometry(R, R, 10, 64), [side, top, side]); m.position.copy(P(x, y, PIPE_Y + 6)); scene.add(m);
  const rim = new T.Mesh(new T.TorusGeometry(R, 3.4 * R / 27, 16, 64), side); rim.rotation.x = Math.PI / 2; rim.position.copy(P(x, y, PIPE_Y + 11)); scene.add(rim);
  const glass = new T.Mesh(new T.CircleGeometry(R - 1, 48), new T.MeshPhysicalMaterial({ color: '#ffffff', transparent: true, opacity: .12, roughness: 0, clearcoat: 1, depthWrite: false })); glass.rotation.x = -Math.PI / 2; glass.position.copy(P(x, y, PIPE_Y + 12)); scene.add(glass);
  let shown = null;
  return v => {
    const r = Math.round(v * 100); if (r === shown) return; shown = r; const g = c.getContext('2d');
    g.clearRect(0, 0, 256, 256); g.save(); g.translate(128, 128); g.rotate(Math.PI / 2);   // the cylinder cap maps the canvas turned a quarter
    g.fillStyle = '#f8fbf5'; g.beginPath(); g.arc(0, 0, 126, 0, 7); g.fill(); g.strokeStyle = '#1f3a33'; g.lineWidth = 5; g.beginPath(); g.arc(0, 0, 121, 0, 7); g.stroke();
    if (kind === 'V') { g.fillStyle = '#1f3a33'; g.font = 'bold 150px Georgia, serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('V', 0, 12); g.restore(); tex.needsUpdate = true; return; }
    g.fillStyle = g.strokeStyle = '#1f3a33'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let k = 0; k <= 16; k++) { const a = (135 + k * 16.875) * Math.PI / 180, r1 = k % 4 ? 100 : 92; g.lineWidth = k % 4 ? 2.6 : 4.4; g.beginPath(); g.moveTo(Math.cos(a) * 112, Math.sin(a) * 112); g.lineTo(Math.cos(a) * r1, Math.sin(a) * r1); g.stroke();
      if (k % 2 === 0) { g.font = 'bold 19px Arial'; g.fillText((k / 4).toFixed(k % 4 ? 1 : 0), Math.cos(a) * 76, Math.sin(a) * 76); } }
    g.font = 'bold 17px Arial'; g.fillText('kg/cm²', 0, 34);
    g.fillStyle = '#f4f7f6'; g.lineWidth = 2; g.beginPath(); g.roundRect(-40, 52, 80, 30, 6); g.fill(); g.stroke();
    g.fillStyle = '#14302a'; g.font = 'bold 21px Arial'; g.fillText(v.toFixed(2), 0, 68);
    const a = (135 + Math.min(4, Math.max(0, v)) / 4 * 270) * Math.PI / 180;
    g.strokeStyle = '#1f3a33'; g.lineWidth = 6; g.lineCap = 'round'; g.beginPath(); g.moveTo(-Math.cos(a) * 18, -Math.sin(a) * 18); g.lineTo(Math.cos(a) * 96, Math.sin(a) * 96); g.stroke();
    g.beginPath(); g.arc(0, 0, 11, 0, 7); g.fill();
    g.restore(); tex.needsUpdate = true;
  };
}

// ---------------------------------------------------------------- symbols drawn as on the schematic
const STEM = new T.MeshStandardMaterial({ color: '#5d6b72', metalness: .6, roughness: .4 }), RIM = new T.MeshStandardMaterial({ color: '#0f5f4a', roughness: .4 });
const BLACK = new T.MeshStandardMaterial({ color: '#1d2327', roughness: .45, side: T.DoubleSide }), WHEEL = new T.MeshPhysicalMaterial({ color: '#1f8a6c', roughness: .35, clearcoat: .5 });
const GATE_ON = new T.Color('#1f9e7a'), VALVE_IDLE = new T.Color('#f2f5f6');   // valves white when the circuit is off, as drawn
const stateBody = () => new T.MeshPhysicalMaterial({ color: LAMP_IDLE.clone(), roughness: .3, metalness: .1, transparent: true, opacity: .9, clearcoat: .6, side: T.DoubleSide });   // flat symbol faces seen from above
function handwheel(g, s, lean = .55) {                       // stem leaning toward the viewer with a round handwheel
  const arm = new T.Group(); arm.rotation.x = -Math.PI / 2 + lean; g.add(arm);
  const stem = new T.Mesh(new T.CylinderGeometry(2.6 * s, 2.6 * s, 34 * s, 10), STEM); stem.position.y = 17 * s; arm.add(stem);
  const wheel = new T.Group(); wheel.position.y = 36 * s; arm.add(wheel);
  wheel.add(new T.Mesh(new T.CylinderGeometry(19 * s, 19 * s, 4 * s, 36), WHEEL));
  const spoke = new T.Mesh(new T.BoxGeometry(34 * s, 4.6 * s, 3 * s), RIM); spoke.position.y = s; wheel.add(spoke);
  return wheel;
}
// gate valve ⋈ (two cones point to point along the pipe) — with check: true the schematic's half-black stop-check valve
function gate(id, x, y, title, { vertical = false, s = .6, check = false, down = false, flip = false } = {}) {   // flip: spindle on the other side   // drawing: ▷◁ outlined, spindle out to the side with a T-bar
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y + 6)); if (vertical) g.rotation.y = Math.PI / 2; scene.add(g);
  const body = stateBody(), ink = new T.LineBasicMaterial({ color: '#15191c' }), A = 26 * s, Hh = 20 * s;
  for (const sg of [-1, 1]) {
    const pts = [new T.Vector2(0, 0), new T.Vector2(sg * A, -Hh), new T.Vector2(sg * A, Hh)];
    const tri = new T.Mesh(new T.ShapeGeometry(new T.Shape(pts)), check && (down ? sg < 0 : sg > 0) ? BLACK : body); tri.rotation.x = Math.PI / 2; tri.renderOrder = 9; g.add(tri);
    const ln = new T.LineLoop(new T.BufferGeometry().setFromPoints(pts.map(p => new T.Vector3(p.x, .6, p.y))), ink); ln.renderOrder = 10; g.add(ln);
  }
  const L = 34 * s;                                                   // spindle (the drawing's hatched double line) and T-bar, to the left of a vertical valve / above a horizontal one
  const hs = flip ? 1 : -1;
  for (const o of [-1.6, 1.6]) { const r = new T.Mesh(new T.BoxGeometry(1.4 * Math.max(1, s * 1.6), 1.2, L), STEM); r.position.set(o * s * 1.6, 1, hs * L / 2); g.add(r); }
  const bar = new T.Mesh(new T.BoxGeometry(30 * s, 1.6, 4.2 * s), BLACK); bar.position.set(0, 1.2, hs * L); g.add(bar);
  return addPart(id, 'valve', x, y, title, Math.max(46, 70 * s), { key: id, face: A + 1, lamp: { ring: { material: body }, glow: { material: { color: new T.Color() } }, color: LAMP_IDLE.clone(), on: GATE_ON, idle: VALVE_IDLE }, wheel: new T.Group(), wheelTarget: 0, closedAngle: 0, openAngle: 0 });
}
// angle valve: two cones at 90°, one on the inlet leg and one on the outlet leg ([dx, dy] plan directions away from the body)
function angleValve(id, x, y, title, inDir, outDir, s = .45, hDir = null) {   // drawing's angle valve: ▽ on the pipe, ◁ to the side, T handle — black outlines
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y + 6)); scene.add(g);
  const body = stateBody(), edge = new T.LineBasicMaterial({ color: '#15191c' }), S2 = 44 * s, W2 = 28 * s;
  for (const [dx, dy] of [inDir, outDir]) {
    const d = new T.Vector2(dx * XB / Math.hypot(dx * XB, dy) || 0, dy / Math.hypot(dx * XB, dy) || 0), n = new T.Vector2(-d.y, d.x);
    const pts = [new T.Vector2(0, 0), new T.Vector2(d.x * S2 + n.x * W2, d.y * S2 + n.y * W2), new T.Vector2(d.x * S2 - n.x * W2, d.y * S2 - n.y * W2)];
    const tri = new T.Mesh(new T.ShapeGeometry(new T.Shape(pts)), body); tri.rotation.x = Math.PI / 2; tri.renderOrder = 9; g.add(tri);
    const ln = new T.LineLoop(new T.BufferGeometry().setFromPoints(pts.map(p => new T.Vector3(p.x, .5, p.y))), edge); ln.renderOrder = 10; g.add(ln);
  }
  const h = new T.Vector2(...(hDir || [-outDir[0], -outDir[1]])).normalize(), hn = new T.Vector2(-h.y, h.x), L = 30 * s, B = 15 * s;   // T handle straight out opposite the outlet (drawing)
  const handle = new T.LineSegments(new T.BufferGeometry().setFromPoints([new T.Vector3(0, 1, 0), new T.Vector3(h.x * L, 1, h.y * L), new T.Vector3(h.x * L + hn.x * B, 1, h.y * L + hn.y * B), new T.Vector3(h.x * L - hn.x * B, 1, h.y * L - hn.y * B)]), edge); handle.renderOrder = 10; g.add(handle);
  const stem = new T.Mesh(new T.CylinderGeometry(1.6 * s * 2, 1.6 * s * 2, L, 8), STEM); stem.quaternion.setFromUnitVectors(UP, new T.Vector3(h.x, 0, h.y)); stem.position.set(h.x * L / 2, 1, h.y * L / 2); g.add(stem);
  const bar = new T.Mesh(new T.BoxGeometry(2 * B, 2.4, 3.2 * s * 2), STEM); bar.position.set(h.x * L, 1, h.y * L); bar.rotation.y = -Math.atan2(hn.y, hn.x); g.add(bar);
  return addPart(id, 'valve', x, y, title, Math.max(44, 70 * s), { key: id, face: 4, lamp: { ring: { material: body }, glow: { material: { color: new T.Color() } }, color: LAMP_IDLE.clone(), on: GATE_ON, idle: VALVE_IDLE }, wheel: new T.Group(), wheelTarget: 0, closedAngle: 0, openAngle: 0 });
}
// needle valve at each gauge: a small fixed ⋈ with a T handle
const NEEDLE = new T.MeshStandardMaterial({ color: '#7d8a91', metalness: .5, roughness: .35 });
function needle(x, y, vertical, down = false, upV = false) {                            // drawing's gauge cock: bowtie with a forked handle
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y + 6)); if (vertical) g.rotation.y = Math.PI / 2; scene.add(g);
  const white = new T.MeshBasicMaterial({ color: '#ffffff', toneMapped: false, side: T.DoubleSide }), ink = new T.LineBasicMaterial({ color: '#15191c' });
  for (const sg of [-1, 1]) {
    const pts = [new T.Vector2(0, 0), new T.Vector2(sg * 10, -7), new T.Vector2(sg * 10, 7)];
    const tri = new T.Mesh(new T.ShapeGeometry(new T.Shape(pts)), white); tri.rotation.x = Math.PI / 2; tri.renderOrder = 9; g.add(tri);
    const ln = new T.LineLoop(new T.BufferGeometry().setFromPoints(pts.map(p => new T.Vector3(p.x, .5, p.y))), ink); ln.renderOrder = 10; g.add(ln);
  }
  const vz = down ? 1 : -1;   // V up as usual; below the valve only where the drawing has it so
  const hg = upV && vertical ? new T.Group() : g; if (hg !== g) { hg.position.copy(g.position); scene.add(hg); }   // upright V on a vertical cock, as drawn
  for (const sg of [-1, 1]) { const f = new T.Mesh(new T.BoxGeometry(3.4, 1.5, 17), BLACK); f.rotation.y = -sg * .45; f.position.set(sg * Math.sin(.45) * 8.5, 1, vz * Math.cos(.45) * 8.5); if (vz > 0) f.rotation.y = sg * .45; hg.add(f); }   /* V handle from the body, as drawn */
}

// pressure gauge on its tapping: instrument line from the pipe, needle valve, then the dial (arrow swings with pressure)
const gauges = [];
function gauge(line, dialAt, pipeKey, tag = '', { cock = null, R = 27, vDown = false, upV = false } = {}) {   // cock: where the needle valve sits (else kept clear of the case automatically)
  wire([...line, dialAt]); const n = line[line.length - 1], m = line[line.length - 2];
  const dW = (a, b) => Math.hypot(WX(a[0]) - WX(b[0]), a[1] - b[1]); let nn = n;
  if (cock) nn = cock; else if (dW(n, dialAt) < 52) { const L = dW(n, m), t = Math.min(.8, (52 - dW(n, dialAt)) / Math.max(1, L)); nn = [n[0] + (m[0] - n[0]) * t, n[1] + (m[1] - n[1]) * t]; }   // keep the cock visible beside the case
  const onV = cock && line.some((b, i) => i > 0 && Math.abs(b[0] - line[i - 1][0]) < 1 && Math.abs(b[0] - cock[0]) < 1 && (cock[1] - b[1]) * (cock[1] - line[i - 1][1]) <= 0);   // the segment the cock sits on sets its turn
  needle(nn[0], nn[1], cock ? onV : Math.abs(n[0] - m[0]) < 1, vDown, upV);
  { const d = new T.Vector3(WX(n[0]) - WX(dialAt[0]), 0, n[1] - dialAt[1]).normalize(), base = P(dialAt[0], dialAt[1], PIPE_Y + 4), q = new T.Quaternion().setFromUnitVectors(UP, d);
    const brass = new T.MeshStandardMaterial({ color: '#c9a24a', metalness: .9, roughness: .3 });
    const stem = new T.Mesh(new T.CylinderGeometry(4.2, 4.2, 14, 16), brass); stem.quaternion.copy(q); stem.position.copy(base).addScaledVector(d, R + 6); stem.scale.y = .5; scene.add(stem);
    const nut = new T.Mesh(new T.CylinderGeometry(5.2, 5.2, 4, 6), brass); nut.quaternion.copy(q); nut.position.copy(base).addScaledVector(d, R + 10); scene.add(nut); }
  const air = (pipes.find(q => q.from === pipeKey) || pipes.find(q => q.to === pipeKey) || {}).air;   // the line leaving the tapping: its colour sets the reading
  const nom = air === 'cold' ? 1.8 : air === 'warm' ? 0.8 : pipeKey === 'v47' ? 2.8 : pipeKey === 'ix' ? 1.4 : 1.8;   // kg/cm²: PG on the blue (supply) lines 1.8, on the red (return) lines 0.8
  gauges.push({ id: 'PG-' + String(gauges.length + 1).padStart(2, '0'), set: dial(dialAt[0], dialAt[1], 'arrow', R), pipeKey, at: dialAt, R, nom, p: 0, tag, up: nn[1] > dialAt[1] + 5 });   // cock below the gauge: its tag goes above
}
// thermocouple t / pressure sensor P: the schematic's boxed dark triangle beside the pipe
function sensor(x, y, side = 1, letter = 't') {
  const g = new T.Group(); g.position.copy(P(x + side * 15, y, PIPE_Y + 4)); scene.add(g);
  g.add(new T.Mesh(new T.BoxGeometry(14, 6, 18), new T.MeshStandardMaterial({ color: '#f4f7f8', roughness: .5 })));
  const tri = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-side * 6, -8), new T.Vector2(-side * 6, 8), new T.Vector2(side * 5, 0)])), BLACK);
  tri.rotation.x = -Math.PI / 2; tri.position.y = 3.2; g.add(tri);
  const b = new T.Mesh(new T.CylinderGeometry(3, 3, 10, 10), STEM); b.rotation.z = Math.PI / 2; b.position.x = -side * 10; g.add(b);
}
// flexible joint ~ : three bellows rings on the pipe
const FLEX_MAT = new T.MeshStandardMaterial({ color: '#3b4650', roughness: .55, metalness: .15 });   // dark rubber hose
const HOSE = new T.MeshStandardMaterial({ color: '#2b3338', metalness: .2, roughness: .6, transparent: true, opacity: .5, depthWrite: false });
function flex(x, y, vertical, r = 9) {                     // flexible hose ~ : rubber sleeve with ribs following the pipe's own wave, steel collar each end
  const w = waveAt(x, y, vertical, 1, FLEX_A(r)).map(([px, py]) => P(px, py, PIPE_Y)), curve = new T.CatmullRomCurve3(w);
  const sleeve = new T.Mesh(new T.TubeGeometry(curve, 96, Math.max(5.5, r * .95), 16, false), FLEX_MAT); sleeve.renderOrder = 8; scene.add(sleeve);   // clear flexible hose (as the battery-cell hoses)
  for (const t of [0, 1]) flange(curve.getPointAt(t), curve.getTangentAt(t), r);
}
// diamonds as drawn: cooler ◇ with a cross, panel cooler / ion-exchange filter ◇ with a dashed line; tinted by state
function diamond3(x, y, kind, size = 44, tall = 1.55) {
  const top = canvasTexture(128, (c, s) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, s, s); c.strokeStyle = '#1d2327'; c.lineWidth = 7; c.strokeRect(3.5, 3.5, s - 7, s - 7); c.lineWidth = 5;
    if (kind === 'cooler') { c.beginPath(); c.moveTo(s - 8, 8); c.lineTo(8, s - 8); c.stroke(); }
    else if (kind === 'cross') {                                   // drawing: vertical line, horizontal line with arrows pointing in to it
      c.beginPath(); c.moveTo(s - 8, 8); c.lineTo(8, s - 8); c.moveTo(8, 8); c.lineTo(s - 8, s - 8); c.stroke();
      c.fillStyle = '#1d2327'; const m = s / 2, k = 22;
      for (const sg of [-1, 1]) { const tx = m + sg * 5, ty = m + sg * 5; c.beginPath(); c.moveTo(tx, ty); c.lineTo(tx + sg * k, ty + sg * k - sg * 15); c.lineTo(tx + sg * k - sg * 15, ty + sg * k); c.closePath(); c.fill(); }
    }
    else if (kind === 'filter') { c.setLineDash([12, 10]); c.beginPath(); c.moveTo(s - 8, 8); c.lineTo(8, s - 8); c.stroke(); }   // ion-exchange filter: dashed line across the flow, as drawn
    else { c.beginPath(); c.moveTo(s - 8, 8); c.lineTo(8, s - 8); c.stroke(); }   // panel coolers (client 9 Dec): one straight solid line top to bottom, along the flow
  });
  const side = new T.MeshBasicMaterial({ color: '#1d2327' }), face = new T.MeshBasicMaterial({ map: top, toneMapped: false });
  const b = new T.Mesh(new T.BoxGeometry(size, 3, size), [side, side, face, side, side, side]);
  b.rotation.y = Math.PI / 4; const holder = new T.Group(); holder.position.copy(P(x, y, PIPE_Y)); holder.scale.z = tall; holder.add(b); scene.add(holder);
  return { side, face, col: new T.Color('#ffffff') };
}
// battery breaker cooler: two glass columns (with their floats) either side of a cross-diamond exchanger
function exchanger(x, y) {
  for (const dx of [-23, 23]) {
    const wall = new T.Mesh(new T.BoxGeometry(24, 20, 144), new T.MeshStandardMaterial({ color: '#8d989e', metalness: .3, roughness: .55 })); wall.position.copy(P(x + dx, y, PIPE_Y)); scene.add(wall);
    const inner = new T.Mesh(new T.BoxGeometry(14, 1, 132), new T.MeshBasicMaterial({ color: '#f4f7f8', toneMapped: false })); inner.position.copy(P(x + dx, y, PIPE_Y + 10.2)); scene.add(inner);
    const bar = new T.Mesh(new T.BoxGeometry(14, 1, 1.6), BLACK); bar.position.copy(P(x + dx, y + 44, PIPE_Y + 10.8)); scene.add(bar);
    const fl = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-8, -7), new T.Vector2(8, -7), new T.Vector2(0, 8)])), BLACK); fl.rotation.x = -Math.PI / 2; fl.position.copy(P(x + dx, y + 58, PIPE_Y + 12)); scene.add(fl);
  }
  return diamond3(x, y, 'cross', 34);
}

// ---------------------------------------------------------------- compartments and battery pits
{ const f = new T.Mesh(new T.PlaneGeometry(9000, 2000), new T.MeshBasicMaterial({ map: floorTex, toneMapped: false })); f.rotation.x = -Math.PI / 2; f.position.y = -700; scene.add(f); }
for (const x of [380, 578, 920, 1435]) {                   // M/R | E/R | III | C/R | F/E
  const d = new T.Line(new T.BufferGeometry().setFromPoints([P(x, 345, -18), P(x, 1465, -18)]), new T.LineDashedMaterial({ color: '#7d94a0', dashSize: 16, gapSize: 12 })); d.computeLineDistances(); scene.add(d);
}
const batteries = [], PITS = { III: { x0: 652, x1: 843, y0: 1176, y1: 1367 }, FE: { x0: 1520, x1: 1700, y0: 1273, y1: 1455 } };
for (const [name, pit] of Object.entries(PITS)) {
  const w = WX(pit.x1) - WX(pit.x0), h = pit.y1 - pit.y0, c = P((pit.x0 + pit.x1) / 2, (pit.y0 + pit.y1) / 2, -20);
  const floor = new T.Mesh(new T.PlaneGeometry(w, h), mat.pit); floor.rotation.x = -Math.PI / 2; floor.position.copy(c); scene.add(floor);
  const wallM = new T.MeshBasicMaterial({ color: '#1d2327' }), W = 5;   // client 8 Dec: a plain box with a dark wall, as in the drawing
  for (const [ww, hh, dx, dz] of [[w + W, W, 0, -h / 2], [w + W, W, 0, h / 2], [W, h + W, -w / 2, 0], [W, h + W, w / 2, 0]]) { const m = new T.Mesh(new T.PlaneGeometry(ww, hh), wallM); m.rotation.x = -Math.PI / 2; m.position.copy(c).add(new T.Vector3(dx, 1, dz)); scene.add(m); }
  // battery cells in the pit (four per pit, light yellow like Circuit 2); the cooling coil runs through them
  const orientation = facing(new T.Vector3(0, 0, -1), new T.Vector3(0, 1, 0));
  const slot = (w - 16) / 4;
  for (let i = 0; i < 4; i++) {
    const b = battery3D({ opaque: true, coverColor: 0xf6e9b0, edgeColor: 0xb8a05a });
    b.group.quaternion.copy(orientation);
    const bounds = new T.Box3().setFromObject(b.group);
    const size = bounds.getSize(new T.Vector3());
    const sc = Math.min((slot - 4) / size.x, (h - 66) / size.z);
    b.group.scale.setScalar(sc);
    b.group.position.set(c.x + (i - 1.5) * slot, 55, c.z + 18)
      .addScaledVector(bounds.getCenter(new T.Vector3()), -sc);
    scene.add(b.group);
    batteries.push({ b, sc, pit: name });
  }
  // vent hose: each cell's nipple is joined to the next cell's, in a clear hose arching over the lid
  const row = batteries.filter(q => q.pit === name), hoseM = new T.MeshLambertMaterial({ color: 0xe0b84a, emissive: 0x6a4a08 });
  row.forEach(q => q.b.group.updateMatrixWorld(true));
  for (let i = 0; i + 1 < row.length; i++) {
    const [p0, p1] = [row[i], row[i + 1]].map(q => q.b.nipple.clone().multiplyScalar(1).applyMatrix4(q.b.group.matrixWorld)), sc = row[i].sc, up = 1.5 * sc;
    const lift = (z, y) => new T.Vector3(0, y, z), mid = p0.clone().lerp(p1, .5).add(lift(-2.2 * sc, up));   // the plan is seen from above: the arch bulges up the screen (toward -z)
    const curve = new T.CatmullRomCurve3([p0.clone(), p0.clone().add(lift(-.9 * sc, up * .6)), mid, p1.clone().add(lift(-.9 * sc, up * .6)), p1.clone()]);
    const hose = new T.Mesh(new T.TubeGeometry(curve, 60, Math.max(1.8, .07 * sc), 12, false), hoseM); hose.renderOrder = 6; scene.add(hose);
  }
}

// ---------------------------------------------------------------- pumps (Blender pump set) seen from the side, as drawn:
// discharge up, end suction on the outer side, motors toward each other (40/15 ⊂M  M⊃ 5/17)
const PUMPS = new Set(['p1', 'p2']);
function pump(id, cx, cy, mirror, title, connect) {
  const g = new T.Group(); scene.add(g);
  const lg = new T.Group(); lg.position.copy(P(cx + (mirror ? 18 : -18), cy + 34, PIPE_Y + 40)); scene.add(lg);   // status dot on the baseplate, motor end
  const p = addPart(id, 'pump', cx, cy, title, 105, { key: id, rotor: null, speed: 0, angle: 0, group: g, lamp: lamp(lg, 9, 0) });
  loadPump().then(src => {
    const model = src.clone(true); g.add(model);
    const s = mirror ? -1 : 1;
    g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(s, 0, 0), new T.Vector3(0, 0, -1), new T.Vector3(0, s, 0)));
    g.updateMatrixWorld(true); let box = new T.Box3().setFromObject(g);
    g.scale.setScalar(105 / (box.max.x - box.min.x)); g.updateMatrixWorld(true); box = new T.Box3().setFromObject(g);
    const c = box.getCenter(new T.Vector3()), want = P(cx, cy, PIPE_Y);
    g.position.add(new T.Vector3(want.x - c.x, PIPE_Y - box.max.y + 12, want.z - c.z)); g.updateMatrixWorld(true);
    p.rotor = model.getObjectByName('Shaft');
    model.traverse(n => { if (/top_?bridge/i.test(n.name)) n.visible = false; });   // open lantern: the spinning coupling shows from above
    p.base = g.position.clone();
    const glow = sprite(glowTex, '#22b45a', 1, 0); glow.material.blending = T.NormalBlending; glow.scale.set(150, 90, 1); glow.position.copy(P(cx, cy, 0)); scene.add(glow); p.runGlow = glow;
    const plan = name => { const v = model.getObjectByName(name).getWorldPosition(new T.Vector3()); return [WXinv(v.x), v.z + 786, v.y]; };
    connect(plan('Suction_Port'), plan('Discharge_Port'));
    layout();
  });
  return p;
}

// ---------------------------------------------------------------- the valves (positions from the schematic)
const UPL = 440, LOW = 530;                                   // upper (return) and lower (supply) main lines
const gv = (id, x, y, t, o) => gate(id, x, y, t, o), cv = (id, x, y, t, o = {}) => gate(id, x, y, t, { ...o, check: true });
// C/R coolers, the 46 return cross-connection and outlets
gv('v35', 1005, UPL, 'Valve 35 · cooler inlet'); gv('v40', 1110, UPL, 'Valve 40 · cooler outlet');
gv('v50', 1225, UPL, 'Valve 50 · cooler outlet'); gv('v54', 1330, UPL, 'Valve 54 · cooler inlet');
gv('v46', 1180, 380, 'Valve 46 · return cross-connection (one cooler serves both returns)', { s: .8 });
gv('v41', 1108, LOW, 'Valve 41 · supply to III, E/R, M/R'); gv('v49', 1232, LOW, 'Valve 49 · supply to F/E');
// M/R: main motor panel (A) and grouper switch (B); E/R: Port and Stbd panels
cv('ma1', 222, 617, 'Main motor panel · inlet valve', { vertical: true, down: true, s: .48 }); cv('ma2', 222, 1150, 'Main motor panel · outlet valve', { vertical: true, down: true, s: .48 });
cv('mb1', 307, 617, 'Grouper switch · inlet valve', { vertical: true, down: true, s: .48 }); cv('mb2', 307, 1140, 'Grouper switch · outlet valve', { vertical: true, down: true, s: .48 });
cv('ep1', 405, 660, 'Port panel · inlet valve', { vertical: true, down: true, s: .48 }); cv('ep2', 405, 1180, 'Port panel · outlet valve', { vertical: true, down: true, s: .48 });
cv('es1', 512, 660, 'Stbd panel · inlet valve', { vertical: true, down: true, s: .48 }); cv('es2', 512, 1180, 'Stbd panel · outlet valve', { vertical: true, down: true, s: .48 });
// III and F/E: battery breaker coolers and battery pits
cv('b3i', 856, 836, 'III battery breaker · inlet valve', { vertical: true, down: true, s: .48 }); cv('b3o', 634, 923, 'III battery breaker · outlet valve', { vertical: true, s: .48 });
gv('v17', 900, 790, 'Valve 17 · III battery pit inlet', { vertical: true, s: .55 }); gv('v26', 600, 700, 'Valve 26 · III battery pit outlet', { vertical: true, s: .55 });
cv('bfi', 1476, 790, 'F/E battery breaker · inlet valve', { vertical: true, down: true, s: .48 }); cv('v60', 1697, 815, 'Valve 60 · F/E battery breaker outlet', { vertical: true, s: .48 });
gv('v56', 1438, 700, 'Valve 56 · F/E battery pit inlet', { vertical: true, s: .55 }); gv('vfp', 1738, 920, 'F/E battery pit outlet valve', { vertical: true, s: .55 });
// pump suction / discharge
gv('v81', 1298, 936, 'Valve 81 · pump 5/17 suction', { vertical: true, s: .5 });   // as drawn: on the vertical straight under 5/17
const D1 = 1125, D2 = 1290;                                    // discharge lines of 40/15 and 5/17 (pump flanges, estimated before load)
cv('v84', D1, 750, 'Valve 84 · pump 40/15 discharge', { vertical: true, s: .48 }); cv('v83', D2, 750, 'Valve 83 · pump 5/17 discharge', { vertical: true, s: .48 });
// salinometer / ion-exchange loop, drains, blowing connection, expansion tank
angleValve('v39', 1067, 662, 'Valve 39 · salinometer and ion-exchange supply', [1, 0], [0, 1]);
angleValve('v36', 1015, 955, 'Valve 36 · salinometer', [1, 0], [0, -1]); angleValve('v34', 972, 845, 'Valve 34 · salinometer from ion-exchange filter', [0, 1], [1, 0]);
angleValve('v98', 938, 1110, 'Valve 98 · ion-exchange filter return', [0, -1], [1, 0]); gv('v91', 1110, 1092, 'Valve 91 · salinometer return', { vertical: true, s: .45 });
cv('v92', 1067, 1190, 'Valve 92 · drain line', { vertical: true, down: true, s: .42, flip: true }); angleValve('v89', 1138, 1262, 'Valve 89 · drain', [-1, 0], [0, 1], .4);
angleValve('v47', 1198, 575, 'Valve 47 · air blowing into the main', [0, -1], [1, 0], .4); angleValve('v53', 1298, 575, 'Valve 53 · air blowing inlet', [-1, 0], [0, 1], .4);
gv('v51', 1272, 610, 'Valve 51 · blowing line vent', { s: .38 });   // as drawn: line drops in from the left, vent leaves downward
gv('v116', 192, 1106, 'Valve 116 · drain', { vertical: true, s: .34 });
angleValve('v76', 1385, 1045, 'Valve 76 · expansion tank feed to pump side', [0, -1], [-1, 0], .4, [0, 1]); angleValve('v77', 1395, 1100, 'Valve 77 · expansion tank top-up', [-1, 0], [0, 1], .4);

for (const p of parts.values()) if (p.face) FACE[p.id] = p.face;

let tankWater = null;
// ---------------------------------------------------------------- equipment
const DIAMONDS = {
  ca: diamond3(1060, UPL, 'cooler', 50, 1.35), cb: diamond3(1280, UPL, 'cooler', 50, 1.35),
  mca: diamond3(222, 830, 'panel', 42), mcb: diamond3(307, 830, 'panel', 42), ecp: diamond3(405, 900, 'panel', 42), ecs: diamond3(512, 900, 'panel', 42),
  hx3: exchanger(745, 975), hxf: exchanger(1585, 950), ix: diamond3(1002, 1110, 'filter', 40)
};
for (const k in DIAMONDS) FACE_OF[k] = { ca: 30, cb: 30, hx3: 34, hxf: 34, ix: 26 }[k] || 40;   // panel diamonds are tall: vertical pipes stop at their tips
{ // expansion tank: glass tank with its water and the level indicator L
  const g = P(1401, 673, PIPE_Y);
  const shell = new T.Mesh(new T.BoxGeometry(58, 50, 125), new T.MeshPhysicalMaterial({ color: '#c9dde2', roughness: .05, transparent: true, opacity: .35, clearcoat: 1, depthWrite: false })); shell.position.copy(g); shell.renderOrder = 6; scene.add(shell);
  tankWater = new T.Mesh(new T.BoxGeometry(54, 40, 72), new T.MeshStandardMaterial({ color: '#4f8fd6', transparent: true, opacity: .55 })); tankWater.position.copy(P(1401, 707, PIPE_Y - 4)); scene.add(tankWater);
  const outline = new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(58, 50, 125)), new T.LineBasicMaterial({ color: '#1d2327' })); outline.position.copy(g); scene.add(outline);
  for (const x of [1385, 1415]) { const c = new T.Mesh(new T.CylinderGeometry(8, 8, 5, 20), STEM); c.position.copy(P(x, 736, PIPE_Y)); c.rotation.x = Math.PI / 2; scene.add(c); }   // pipes pass through the tank bottom
  const L = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-5, -7), new T.Vector2(-5, 7), new T.Vector2(6, 0)])), BLACK); L.rotation.x = -Math.PI / 2; L.position.copy(P(1376, 700, PIPE_Y + 26)); scene.add(L);
}
{ // CM salinometer: vertical capsule with its probe
  const cm = new T.Mesh(new T.CapsuleGeometry(17, 52, 8, 24), new T.MeshPhysicalMaterial({ color: '#d7e6ea', roughness: .25, clearcoat: .8 })); cm.rotation.x = Math.PI / 2; cm.position.copy(P(1015, 730, PIPE_Y)); scene.add(cm);
  const ring = new T.Mesh(new T.TorusGeometry(17.5, 1.8, 8, 32), BLACK); ring.position.copy(P(1015, 730, PIPE_Y)); ring.rotation.x = Math.PI / 2; ring.scale.set(1, 2.4, 1); scene.add(ring);
  const probe = new T.Mesh(new T.CylinderGeometry(3, 3, 30, 10), STEM); probe.rotation.x = Math.PI / 2; probe.position.copy(P(1015, 730, PIPE_Y + 18)); scene.add(probe);
}
{ // the drawing's Y at the open end of the expansion tank's down line (right of 77)
  const g = new T.Group(); g.position.copy(P(1415, 1086, PIPE_Y + 8)); scene.add(g);
  const bar = (x, z, len, rot) => { const m = new T.Mesh(new T.BoxGeometry(3.2, 1.5, len), BLACK); m.position.set(x, 0, z); m.rotation.y = rot; g.add(m); };
  bar(0, 12, 16, 0); for (const sg of [-1, 1]) bar(sg * 6, -1, 15, -sg * .5);   // stem down, two arms opening up round the pipe end
}
{ // 51 vent: the drawing's hooked open end below the valve
  const c = new T.CatmullRomCurve3([[1272, 634], [1272, 644], [1279, 651], [1279, 659], [1272, 666], [1267, 676]].map(([x, y]) => P(x, y, PIPE_Y + 2)));
  scene.add(new T.Mesh(new T.TubeGeometry(c, 40, 2.2, 8, false), BLACK));
}
{ // funnel under drain 116
  const f = new T.Mesh(new T.CylinderGeometry(12, 3, 16, 20, 1, true), new T.MeshStandardMaterial({ color: '#7d8a91', metalness: .5, roughness: .4, side: T.DoubleSide })); f.rotation.x = -Math.PI / 2; f.position.copy(P(192, 1140, PIPE_Y)); scene.add(f);
}

// ---------------------------------------------------------------- pipes (in the direction the water moves)
const RM = 12, RB = 9, RS = 5.5;                              // same bores as screen 2's pipes, so the flow reads the same
const hump = (x) => [[x - 21, LOW], [x - 15, LOW - 20, PIPE_Y + 30], [x, LOW - 28, PIPE_Y + 34], [x + 15, LOW - 20, PIPE_Y + 30], [x + 21, LOW]];   // ⌒ bridging one riser (risers 552 / 600 are close)   // ⌒ as drawn
const under = (x) => [[x - 18, LOW], [x - 8, LOW, PIPE_Y - 28], [x + 8, LOW, PIPE_Y - 28], [x + 18, LOW]];   // ⌒ where the lower line crosses a riser
// supply: pump discharge → lower line → branches
pipe('DH0', 'DH', 'cold', [[1148, 728], [1148, 662]], 'cold', { r: RM });
pipe('DH', 'LJ', 'cold', [[1148, 662], [1148, LOW]], 'cold', { r: RM });
pipe('LJ', 'v41', 'cold', [[1148, LOW], [1108, LOW]], 'cold', { r: RM });
pipe('v41', 'L1', 'cold', [[1108, LOW], [900, LOW]], 'cold', { r: RM });
// where the supply line crosses the E/R and III risers it hops over each one in a flanged ⌒ bridge, as drawn
const hopArc = (x0, x1) => { const R = Math.abs(x0 - x1) / 2, pts = []; for (let i = 0; i <= 16; i++) { const t = i / 16, b = Math.sin(Math.PI * t) ** 2; pts.push([x0 + (x1 - x0) * t, LOW - R * 1.1 * b, PIPE_Y + 34 * b]); } return pts; };   // smooth bump: leaves and rejoins the line level, so it reads as one pipe
pipe('L1', 'HA', 'cold', [[900, LOW], [624, LOW]], 'cold', { r: RM });
pipe('HA', 'HB', 'cold', hopArc(624, 577), 'cold', { r: RM });
pipe('HB', 'HC', 'cold', hopArc(577, 528), 'cold', { r: RM });
pipe('HC', 'LE', 'cold', [[528, LOW], [457, LOW]], 'cold', { r: RM });
pipe('LE', 'LM', 'cold', [[457, LOW], ...under(357), [265, LOW]], 'cold', { r: RM });
pipe('LJ', 'BW', 'cold', [[1148, LOW], [1198, LOW]], 'cold', { r: RM });
pipe('BW', 'v49', 'cold', [[1198, LOW], [1232, LOW]], 'cold', { r: RM });
pipe('v49', 'LF', 'cold', [[1232, LOW], [1438, LOW]], 'cold', { r: RM });
// M/R panels
pipe('LM', 'MT', 'cold', [[265, LOW], [265, 564]], 'cold', { r: RB });
pipe('MT', 'ma1', 'cold', [[265, 564], [222, 564], [222, 617]], 'cold', { r: RB });
pipe('MT', 'mb1', 'cold', [[265, 564], [307, 564], [307, 617]], 'cold', { r: RB });
pipe('ma1', 'mca', 'cold', [[222, 617], [222, 830]], 'cold', { r: RB });
pipe('mca', 'MA3', 'warm', [[222, 830], [222, 1090]], 'warm', { r: RB });
pipe('MA3', 'ma2', 'warm', [[222, 1090], [222, 1150]], 'warm', { r: RB });
pipe('mb1', 'mcb', 'cold', [[307, 617], [307, 830]], 'cold', { r: RB });
pipe('mcb', 'mb2', 'warm', [[307, 830], [307, 1140]], 'warm', { r: RB });
pipe('ma2', 'MB', 'warm', [[222, 1150], [222, 1207], [265, 1207]], 'warm', { r: RB });
pipe('mb2', 'MB', 'warm', [[307, 1140], [307, 1207], [265, 1207]], 'warm', { r: RB });
pipe('MB', 'UM', 'warm', [[265, 1207], [265, 1247], [357, 1247], [357, UPL]], 'warm', { r: RB });
pipe('MA3', 'v116', 'warm', [[222, 1090], [192, 1090], [192, 1106]], 'warm', { r: RS });
pipe('v116', 'out116', 'warm', [[192, 1106], [192, 1128]], 'warm', { r: RS });
// E/R panels
pipe('LE', 'ET', 'cold', [[457, LOW], [457, 580]], 'cold', { r: RB });
pipe('ET', 'ep1', 'cold', [[457, 580], [405, 580], [405, 660]], 'cold', { r: RB });
pipe('ET', 'es1', 'cold', [[457, 580], [512, 580], [512, 660]], 'cold', { r: RB });
pipe('ep1', 'ecp', 'cold', [[405, 660], [405, 900]], 'cold', { r: RB }); pipe('ecp', 'ep2', 'warm', [[405, 900], [405, 1180]], 'warm', { r: RB });
pipe('es1', 'ecs', 'cold', [[512, 660], [512, 900]], 'cold', { r: RB }); pipe('ecs', 'es2', 'warm', [[512, 900], [512, 1180]], 'warm', { r: RB });
pipe('ep2', 'EB', 'warm', [[405, 1180], [405, 1227], [457, 1227]], 'warm', { r: RB });
pipe('es2', 'EB', 'warm', [[512, 1180], [512, 1227], [457, 1227]], 'warm', { r: RB });
pipe('EB', 'UE', 'warm', [[457, 1227], [457, 1270], [552, 1270], [552, UPL]], 'warm', { r: RB });
// III battery breaker and battery pit
// as drawn: the breaker branch leaves above 17 and its return joins above 26, so 17 / 26 serve the pit only
pipe('L1', 'T3', 'cold', [[900, LOW], [900, 712]], 'cold', { r: RB });
pipe('T3', 'v17', 'cold', [[900, 712], [900, 790]], 'cold', { r: RB });
pipe('T3', 'b3i', 'cold', [[900, 712], [856, 712], [856, 836]], 'cold', { r: RB });
pipe('b3i', 'hx3', 'cold', [[856, 836], [856, 975], [745, 975]], 'cold', { r: RB });
pipe('hx3', 'b3o', 'warm', [[745, 975], [634, 975], [634, 923]], 'warm', { r: RB });
pipe('b3o', 'J3b', 'warm', [[634, 923], [634, 640], [600, 640]], 'warm', { r: RB });
pipe('v17', 'P3i', 'cold', [[900, 790], [900, 1243], [843, 1243]], 'cold', { r: RB });   // client 8 Dec: ends at the pit wall
// pit: cooled water along a supply header over the cells, through every cell, back along a return header to 26
const coil3 = hiddenPipe('P3i', 'P3o', 'cold', [[843, 1243], [748, 1243], [748, 1272], [652, 1272]], 'cold', { r: RB });   // through the pit: not drawn (the pit is a closed box)
pipe('P3o', 'v26', 'warm', [[652, 1272], [600, 1272], [600, 700]], 'warm', { r: RB });   // leaves from the opposite wall
pipe('v26', 'J3b', 'warm', [[600, 700], [600, 640]], 'warm', { r: RB });
pipe('J3b', 'U3', 'warm', [[600, 640], [600, UPL]], 'warm', { r: RB });
// return (upper) line to the coolers
pipe('UM', 'UE', 'warm', [[357, UPL], [552, UPL]], 'warm', { r: RM });
pipe('UE', 'U3', 'warm', [[552, UPL], [600, UPL]], 'warm', { r: RM });
pipe('U3', 'U4', 'warm', [[600, UPL], [985, UPL]], 'warm', { r: RM });
pipe('U4', 'v35', 'warm', [[985, UPL], [1005, UPL]], 'warm', { r: RM });
pipe('v35', 'ca', 'warm', [[1005, UPL], [1060, UPL]], 'warm', { r: RM });
pipe('ca', 'v40', 'cold', [[1060, UPL], [1110, UPL]], 'cold', { r: RM });
pipe('v40', 'J', 'cold', [[1110, UPL], [1170, UPL]], 'cold', { r: RM });
// 46 cross-connects the two warm returns (shut in normal running). With cooler 1 (35/40) shut the aft return crosses
// to cooler 2; with cooler 2 (54/50) shut the F/E return crosses back to cooler 1. The second pair carries the water
// the other way through the same glass.
pipe('U4', 'v46', 'warm', [[985, UPL], [985, 380], [1180, 380]], 'warm', { r: RM }).x46 = 'af';
pipe('v46', 'U5', 'warm', [[1180, 380], [1360, 380], [1360, UPL]], 'warm', { r: RM }).x46 = 'af';
pipe('U5', 'v46', 'warm', [[1360, UPL], [1360, 380], [1180, 380]], 'warm', { r: RM, ghost: true }).x46 = 'fa';
pipe('v46', 'U4', 'warm', [[1180, 380], [985, 380], [985, UPL]], 'warm', { r: RM, ghost: true }).x46 = 'fa';
pipe('UF', 'U5', 'warm', [[1697, UPL], [1360, UPL]], 'warm', { r: RM });
pipe('U5', 'v54', 'warm', [[1360, UPL], [1330, UPL]], 'warm', { r: RM });
pipe('v54', 'cb', 'warm', [[1330, UPL], [1280, UPL]], 'warm', { r: RM });
pipe('cb', 'v50', 'cold', [[1280, UPL], [1225, UPL]], 'cold', { r: RM });
pipe('v50', 'J', 'cold', [[1225, UPL], [1170, UPL]], 'cold', { r: RM });
// cooled water down to the pump suction header
pipe('J', 'S77', 'cold', [[1170, UPL], [1170, 661], [1215, 661], [1215, 698], [1365, 698], [1365, 1100]], 'cold', { r: RM });
pipe('S77', 'SUC', 'cold', [[1365, 1100], [1365, 1165], [1158, 1165]], 'cold', { r: RM });
pipe('S77', 'v77', 'cold', [[1365, 1100], [1395, 1100]], 'cold', { r: RS }); pipe('v77', 'out77', 'cold', [[1395, 1100], [1395, 1132]], 'cold', { r: RS });
pipe('SUC', 'SH2', 'cold', [[1158, 1165], [1158, 1122]], 'cold', { r: RM });
pipe('SH2', 'S1', 'cold', [[1158, 1122], [1158, 990]], 'cold', { r: RM });
pipe('S1', 'v81', 'cold', [[1158, 990], [1298, 990], [1298, 936]], 'cold', { r: RM });   // branch off the suction vertical, then up through 81
pipe('v84', 'DH0', 'cold', [[D1, 750], [D1, 728], [1148, 728]], 'cold', { r: RM });
pipe('v83', 'DH0', 'cold', [[D2, 750], [D2, 728], [1148, 728]], 'cold', { r: RM });
// salinometer / ion-exchange side loop back to the suction, and the drain through 92 / 89
pipe('DH', 'v39', 'side', [[1148, 662], [1067, 662]], 'side', { r: RS });
pipe('v39', 'C36', 'side', [[1067, 662], [1067, 955]], 'side', { r: RS });
pipe('C36', 'v36', 'side', [[1067, 955], [1015, 955]], 'side', { r: RS });
pipe('v36', 'CMJ', 'side', [[1015, 955], [1015, 845]], 'side', { r: RS });
pipe('C36', 'C2', 'side', [[1067, 955], [1067, 1110]], 'side', { r: RS });
pipe('C2', 'ix', 'side', [[1067, 1110], [1002, 1110]], 'side', { r: RS });
pipe('ix', 'IXo', 'side', [[1002, 1110], [972, 1110]], 'side', { r: RS });
// Client, 25 Dec 2026, as drawn: the filter's outlet returns through 98, hops over the 39-92 line and runs down to the suction header
pipe('IXo', 'v98', 'side', [[972, 1110], [938, 1110]], 'side', { r: RS });
const hopH = (y, xa, xb) => Array.from({ length: 11 }, (_, i) => { const a = Math.PI * i / 10; return [(xa + xb) / 2 - (xb - xa) / 2 * Math.cos(a), y - 20 * Math.sin(a), PIPE_Y + 18 * Math.sin(a)]; });
pipe('v98', 'SUC', 'side', [[938, 1110], [938, 1028], ...hopH(1028, 1056, 1078), [1090, 1028], [1090, 1165], [1158, 1165]], 'side', { r: RS });
const hopV = (x, ya, yb) => Array.from({ length: 11 }, (_, i) => { const a = Math.PI * i / 10, R = Math.abs(ya - yb) / 2; return [x - R * 1.1 * Math.sin(a), (ya + yb) / 2 + (ya - yb) / 2 * Math.cos(a), PIPE_Y + 18 * Math.sin(a)]; });
pipe('IXo', 'v34', 'side', [[972, 1110], ...hopV(972, 1046, 1010), [972, 845]], 'side', { r: RS });   // hops over the 98 line, as drawn
{ const dot = new T.Mesh(new T.SphereGeometry(7, 16, 12), BLACK); dot.position.copy(P(972, 1110, PIPE_Y + 4)); scene.add(dot); }   // the drawing's junction dot
pipe('v34', 'CMJ', 'side', [[972, 845], [1015, 845]], 'side', { r: RS });
pipe('CMJ', 'cm', 'side', [[1015, 845], [1015, 760]], 'side', { r: RS });
pipe('cm', 'v91', 'side', [[1015, 700], [1015, 690], [1045, 690], [1045, 900], ...hopH(900, 1056, 1078), [1110, 900], [1110, 1092]], 'side', { r: RS });   // client, 26 Dec 2026: bridges over the 39-92 line, as drawn
pipe('v91', 'SH2', 'side', [[1110, 1092], [1110, 1122], [1158, 1122]], 'side', { r: RS });
pipe('C2', 'v92', 'side', [[1067, 1110], [1067, 1190]], 'side', { r: RS });
pipe('v92', 'v89', 'side', [[1067, 1190], [1067, 1262], [1138, 1262]], 'side', { r: RS });
pipe('v89', 'out89', 'side', [[1138, 1262], [1138, 1296]], 'side', { r: RS });
// air blowing (optional): compressed air in at 53, through 47 into the supply main to clear a blocked line; 51 vents
// the blowing line. Drawn in purple, apart from the water.
for (const [a, b, pts] of [['in53', 'v53', [[1298, 606], [1298, 575]]], ['v53', 'BH', [[1298, 575], [1250, 575]]], ['BH', 'BG', [[1250, 575], [1228, 575]]], ['BG', 'v47', [[1228, 575], [1198, 575]]], ['v47', 'BW', [[1198, 575], [1198, LOW]]],
  ['BH', 'v51', [[1250, 575], [1250, 610], [1272, 610]]], ['v51', 'out51', [[1272, 610], [1272, 640]]]]) pipe(a, b, 'air', pts, 'air', { r: RS }).isAir = true;
// expansion tank connections: the first three carry make-up water from the tank through 76 to the pump suction side
[[[1385, 722], [1385, 1045]], [[1385, 1045], [1365, 1045]], [[1365, 1050], [1295, 1050], [1295, 1165]], [[1415, 628], [1415, 1100]], [[1372, 700], [1366, 700]]].forEach((pts, i) => { const t = pipe('TK', 'TK', 'tank', pts, 'side', { r: RS }); t.static = true; t.feed = i < 3; });
// F/E battery breaker and battery pit
// as drawn: the F/E breaker branch leaves above 56, so 56 serves the pit only
pipe('LF', 'TF', 'cold', [[1438, LOW], [1438, 600]], 'cold', { r: RB });
pipe('TF', 'v56', 'cold', [[1438, 600], [1438, 700]], 'cold', { r: RB });
pipe('TF', 'bfi', 'cold', [[1438, 600], [1476, 600], [1476, 790]], 'cold', { r: RB });
pipe('bfi', 'hxf', 'cold', [[1476, 790], [1476, 950], [1585, 950]], 'cold', { r: RB });
pipe('hxf', 'v60', 'warm', [[1585, 950], [1697, 950], [1697, 815]], 'warm', { r: RB });
pipe('v60', 'JF', 'warm', [[1697, 815], [1697, 729]], 'warm', { r: RB });
pipe('JF', 'UF', 'warm', [[1697, 729], [1697, UPL]], 'warm', { r: RB });
pipe('v56', 'PFi', 'cold', [[1438, 700], [1438, 1370], [1520, 1370]], 'cold', { r: RB });   // client 8 Dec: ends at the pit wall
const coilF = hiddenPipe('PFi', 'PFo', 'cold', [[1520, 1370], [1610, 1370], [1610, 1340], [1700, 1340]], 'cold', { r: RB });   // through the pit: not drawn
pipe('PFo', 'vfp', 'warm', [[1700, 1340], [1738, 1340], [1738, 920]], 'warm', { r: RB });   // leaves from the opposite wall
pipe('vfp', 'JF', 'warm', [[1738, 920], [1738, 729], [1697, 729]], 'warm', { r: RB });
// each cell is cooled by water from the supply header (gold, in at one end of the lid) and returns it warm to the
// return header (red, out at the other end), so every cell sits in the closed loop and none is a dead end
// pumps last: their suction and discharge pipes run to the model's own flanges
pump('p1', 1140, 860, true, 'Pump 40/15', ([sx, sy, sh], [dx, dy, dh]) => {
  pipe('S1', 'p1', 'cold', [[1158, 990], [1158, 908], [sx, 908], [sx, sy], [sx - 2, sy, sh]], 'cold', { r: RM });   // straight up from the suction vertical into 40/15
  pipe('p1', 'v84', 'cold', [[dx, dy, dh], [dx, dy - 14, PIPE_Y], [D1, 790], [D1, 750]], 'cold', { r: RM });
});
pump('p2', 1275, 860, false, 'Pump 5/17', ([sx, sy, sh], [dx, dy, dh]) => {
  pipe('v81', 'p2', 'cold', [[1298, 936], [sx, 936], [sx, sy], [sx + 2, sy, sh]], 'cold', { r: RM });   // straight up from 81 into 5/17
  pipe('p2', 'v83', 'cold', [[dx, dy, dh], [dx, dy - 14, PIPE_Y], [D2, 790], [D2, 750]], 'cold', { r: RM });
});

// ---------------------------------------------------------------- instruments (schematic positions)
for (const [x, y, side] of [[222, 920, 1], [307, 920, -1], [405, 1000, 1], [512, 1000, -1], [600, 1125, 1], [1738, 1160, -1], [1148, 615, -1]]) sensor(x, y, side);
sensor(1148, 705, -1, 'P');
for (const [x, y, v, r] of FLEXES) flex(x, y, v, r);
gauge([[222, 735], [185, 735], [185, 700]], [185, 655], 'ma1'); gauge([[222, 1040], [185, 1040], [185, 1015]], [185, 975], 'mca');
gauge([[307, 740], [265, 740], [265, 700]], [265, 655], 'mb1'); gauge([[307, 1098], [265, 1098], [265, 1058]], [265, 1012], 'mcb');
gauge([[405, 860], [437, 860], [437, 830]], [437, 790], 'ep1'); gauge([[405, 1045], [437, 1045], [437, 1068]], [437, 1112], 'ecp', '', { cock: [437, 1068], R: 21 });
gauge([[512, 790], [480, 790], [480, 760]], [480, 718], 'es1'); gauge([[512, 1045], [482, 1045], [482, 1068]], [482, 1112], 'ecs', '', { cock: [482, 1068], R: 21 });
// battery breakers, as drawn: dial, needle valve, then the line bends into the column (smaller dials so the cock has room)
const BG = (c, x, y, side, key, vDown = false) => gauge([[x, c], [x, y], [x + side * 22, y]], [x + side * 58, y], key, '', { cock: [x + side * 22, y], R: 20, vDown });
BG(903, 722, 878, -1, 'b3i', true); BG(903, 768, 878, 1, 'b3i'); BG(1047, 722, 1062, -1, 'hx3'); BG(1047, 768, 1062, 1, 'hx3');
BG(878, 1562, 860, -1, 'bfi', true); BG(878, 1608, 860, 1, 'bfi'); BG(1022, 1562, 1045, -1, 'hxf'); BG(1022, 1608, 1045, 1, 'hxf');
for (const g of gauges.slice(-2)) g.up = true;   // F/E breaker's lower dials: value above, clear of the 'Battery Breaker' name
gauge([[D1, 778], [1104, 778]], [1088, 814], 'v84', 'PG', { cock: [1104, 778] }); gauge([[D2, 778], [1345, 778], [1345, 786]], [1345, 805], 'v83', '', { cock: [1314, 778], R: 19 });   // tapped off each discharge riser, cock then gauge, as drawn
gauge([[1228, 575], [1228, 600]], [1228, 628], 'v47'); gauge([[1033, 1112], [1033, 1180]], [1033, 1232], 'ix', 'PG ', { cock: [1033, 1165] }); gauge([[972, 1112], [972, 1180]], [972, 1232], 'ix', 'PG ', { cock: [972, 1165] });   // both from the filter's inlet / outlet, as drawn (compact value tags)   // both from the filter's inlet / outlet, as drawn

const ARROW_MAT = new T.MeshBasicMaterial({ color: '#0f3550', toneMapped: false });
function darrow(x, y, dir) { const m = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-9, -12), new T.Vector2(6, 0), new T.Vector2(-9, 12), new T.Vector2(-4, 0)])), ARROW_MAT);
  m.rotation.order = 'YXZ'; m.rotation.set(-Math.PI / 2, { r: 0, l: Math.PI, u: Math.PI / 2, d: -Math.PI / 2 }[dir], 0); m.position.copy(P(x, y, PIPE_Y + 18)); m.renderOrder = 9; scene.add(m); }
for (const [x, y, d] of [[700, UPL, 'r'], [715, LOW, 'l'], [1550, UPL, 'l'], [1405, LOW, 'r'], [600, 1185, 'u'], [634, 780, 'u'], [900, 950, 'd'], [856, 760, 'd'], [1170, 490, 'd'], [1148, 590, 'u'],
  [1438, 930, 'd'], [1476, 730, 'd'], [1138, 1318, 'u'], [1395, 1152, 'u'], [1045, 800, 'd'], [972, 940, 'u'], [1015, 800, 'u'], [1030, 1028, 'r'], [1045, 1110, 'l'], [1415, 1060, 'd'], [1697, 600, 'u'], [1738, 1100, 'u']].filter((_, i) => i % 2 === 0)) darrow(x, y, d);
{ const f = new T.LineLoop(new T.BufferGeometry().setFromPoints([P(140, 338, -18), P(1792, 338, -18), P(1792, 1478, -18), P(140, 1478, -18)]), new T.LineBasicMaterial({ color: '#2d4f66' })); scene.add(f); }
// ---------------------------------------------------------------- state and the water network
const valveIds = [...parts.values()].filter(p => p.type === 'valve').map(p => p.id);
const initial = () => ({ running: false, open: Object.fromEntries(valveIds.map(k => [k, false])), on: { p1: false, p2: false }, set: { p1: 1, p2: 1 } });
const S = initial();
const isOn = p => p.type === 'valve' ? S.open[p.key] : S.on[p.key];
const stateWord = p => p.type === 'pump' ? (S.on[p.key] ? 'RUNNING' : 'STOPPED') : isOn(p) ? 'OPEN' : 'CLOSED';
const isSink = n => n.startsWith('out');                                              // open drain ends
const passes = n => n in S.open ? S.open[n] : PUMPS.has(n) ? S.on[n] && parts.get(n).speed > .05 : true;
// water leaves each running pump, fills every pipe it can reach through open valves, and flows where it can get back to
// a running pump's suction (or out of an open drain); elsewhere it stands still against the closed valve.
function solve() {
  const got = new Set([...PUMPS].filter(passes)), back = new Set([...PUMPS].filter(passes));
  // valve 46: water crosses F/E → aft only when cooler 1 is the one open; otherwise aft → F/E (it moves only if cooler 1 is shut)
  const c1 = S.open.v35 && S.open.v40, c2 = S.open.v54 && S.open.v50, rev46 = c1 && !c2;
  const ok = p => !p.x46 || (p.x46 === 'fa') === rev46;
  for (const p of pipes) p.reached = false;
  for (let changed = true; changed;) { changed = false; for (const p of pipes) if (!p.reached && !p.static && !p.isAir && ok(p) && got.has(p.from) && passes(p.from)) { p.reached = true; changed = true; got.add(p.to); } }
  for (let changed = true; changed;) { changed = false; for (const p of pipes) if (!p.isAir && ok(p) && !back.has(p.from) && (back.has(p.to) || isSink(p.to)) && (passes(p.to) || isSink(p.to))) { back.add(p.from); changed = true; } }
  for (const p of pipes) {
    if (p.follow) { p.reached = p.follow.reached; p.flow = p.follow.flow; continue; }
    if (p.isAir) continue;
    if (p.static) { p.reached = S.running; p.flow = !!p.feed && tankFeeding(); continue; }
    p.flow = p.reached && (back.has(p.to) || isSink(p.to)) && (passes(p.to) || isSink(p.to)) && !(p.x46 === 'af' && c1);   // both coolers open: 46 stands still
  }
  // flow that exists only because a drain is open (it would stand still with the drains shut): shown moving down the line
  // pipe by pipe from where it leaves the circulating water, not all at once
  const loop = new Set([...PUMPS].filter(passes));
  for (let changed = true; changed;) { changed = false; for (const p of pipes) if (!p.isAir && ok(p) && !loop.has(p.from) && loop.has(p.to) && passes(p.to)) { loop.add(p.from); changed = true; } }
  for (const p of pipes) p.drainOnly = !!p.flow && !p.static && !(loop.has(p.to) && passes(p.to));
}
function advanceWater(dt) {
  const sources = [...PUMPS].filter(passes);
  if (S.running) sources.push('TK', 'in53');
  // On initial filling, join the active returns before colouring the next
  // section of the common header. A newly opened branch leaves a full header intact.
  const pending = new Set();
  for (const p of pipes) {
    if (p.flow && p.fill < 1 && p.key === 'warm') pending.add(p.to);
  }
  for (const p of pipes) {
    if (p.key === 'warm' && !p.fill && pending.has(p.from)) p.reached = false;
  }
  advanceFront(pipes, sources, dt, FILL_SPEED);
  for (const p of pipes) p.vflow = p.flow && p.fill === 1;
}
// air line: air from the 53 connection reaches every pipe behind open valves; it moves where it can leave (into the
// main through 47, or out of the 51 vent)
function solveAir() {
  const air = pipes.filter(p => p.isAir), got = new Set(S.running ? ['in53'] : []);
  for (const p of air) p.reached = false;
  for (let ch = true; ch;) { ch = false; for (const p of air) if (!p.reached && got.has(p.from) && passes(p.from)) { p.reached = ch = true; got.add(p.to); } }
  const out = new Set(['BW', 'out51']);
  for (let ch = true; ch;) { ch = false; for (const p of air) if (!out.has(p.from) && out.has(p.to) && passes(p.to)) { out.add(p.from); ch = true; } }
  for (const p of air) p.flow = p.reached && out.has(p.to) && (passes(p.to) || p.to === 'out51' || p.to === 'BW');
}
const blowing = () => pipes.some(p => p.isAir && p.flow && p.to === 'BW');
const tankFeeding = () => !!(S.open.v76 && INST.losing && INST.lvl > 0);
const pipeInto = to => pipes.filter(p => p.to === to);
const flowsAt = n => pipes.some(p => (p.from === n || p.to === n) && p.vflow);
// drains: water spray out of every open drain that has water behind it
const DRAINS = [['out116', 192, 1128], ['out89', 1138, 1296], ['out77', 1395, 1132], ['out51', 1272, 640]];
for (const [n, x, y] of DRAINS) plume(x, y, n === 'out116' ? -.35 : 0, n === 'out116' ? -1 : 1, () => pipeInto(n).some(p => p.vflow) ? 400 : 0);

// Client: same interface as circuits 1 and 2 (navy header, subtitle, pill tabs, green Start / amber Pause)
{ const st = document.createElement('style'); st.textContent = `
@media(max-width:1099px){header .header-title{display:none!important}}`; document.head.append(st); }
{ const st = document.createElement('style'); st.textContent = `#circuit{overflow:hidden!important}
#circuit::-webkit-scrollbar{height:12px}#circuit::-webkit-scrollbar-thumb{background:#1d4f6e;border-radius:6px}#circuit::-webkit-scrollbar-track{background:#dcebf4}
#viewport{inset:0 auto 0 0!important;height:100%}#labels{inset:0 auto 0 0!important}
#next-step,#vent-warning{position:fixed!important}#vent-warning{top:120px!important}`; document.head.append(st); }
{ let drag = null;                                                // mouse: drag the background or turn the wheel to scroll sideways
  /* drag-to-scroll at 100% is handled by the zoom control (baseDrag) */
  addEventListener('pointermove', e => { if (drag) circuit.scrollLeft = drag.s - (e.clientX - drag.x); });
  addEventListener('pointerup', () => { drag = null; });
}
// ---------------------------------------------------------------- DOM overlay: touch areas, banners
{
  const st = document.createElement('style');
  st.textContent = `#vent-warning{position:absolute;left:50%;transform:translateX(-50%);z-index:20;padding:10px 18px;border-radius:10px;font:700 15px/1.3 system-ui;box-shadow:0 6px 24px #0008;pointer-events:none;transition:opacity .3s;max-width:90%;text-align:center;background:#1d2224ee;top:18px;border:1.5px solid #e74c3c;color:#ff5a4d;opacity:0}#vent-warning.info{border-color:#22b45a;color:#bff5cf}
.vinfo{position:absolute;transform:translate(-50%,-50%);width:44px;height:44px;border:0;background:transparent;pointer-events:auto;padding:0;cursor:pointer}
.vinfo span{display:block;margin:auto;width:24px;height:24px;border-radius:50%;border:2px solid #1f3a33;color:#1f3a33;font:700 15px/20px Georgia,serif;text-align:center;background:#ffffffd9}`;
  document.head.append(st);
}
for (const p of parts.values()) {
  const b = document.createElement('button'); b.className = 'part-button'; b.setAttribute('aria-label', p.title); b.dataset.part = p.id;
  b.addEventListener('click', () => tap(p.id)); labelsRoot.append(b); p.button = b;
}
// Touch areas are at least 44 px, so on a small screen neighbours overlap: a tap always works the one whose centre is nearest.
circuit.addEventListener('click', e => {
  const hit = e.isTrusted && e.detail && e.target.closest?.('.part-button, .vinfo'); if (!hit) return;
  let best = hit, bd = Infinity;
  for (const b of labelsRoot.querySelectorAll('.part-button, .vinfo')) {
    const r = b.getBoundingClientRect(), dx = e.clientX - r.left - r.width / 2, dy = e.clientY - r.top - r.height / 2, d = Math.hypot(dx, dy);
    if (r.width && Math.max(Math.abs(dx), Math.abs(dy)) <= Math.max(22, r.width / 2) && d < bd) { bd = d; best = b; }
  }
  if (best !== hit) { e.stopImmediatePropagation(); e.preventDefault(); best.click(); }
}, true);
// next-step guide: the water only moves while a pump runs, so the screen says what to do next until it does
const guideEl = document.createElement('div'); guideEl.id = 'next-step'; guideEl.setAttribute('role', 'status'); circuit.append(guideEl);
{ const st = document.createElement('style'); st.textContent = '#next-step{position:absolute;left:50%;bottom:16px;transform:translateX(-50%);z-index:19;max-width:92%;padding:12px 20px;border-radius:12px;background:#1f3a33ee;color:#fff;font:700 clamp(14px,1.1vw,calc(30px*var(--ui,1)))/1.35 system-ui;text-align:center;box-shadow:0 6px 24px #0005;pointer-events:none}#next-step.ok{background:#1f6f4aee}#next-step:empty{display:none}'; document.head.append(st); }
// which process (requirements v2) is being run, read from the valves opened: 1 pump 415, 2 pump 517, 3 salinometer,
// 4 ion exchanger, 5 air blowing. Client: no mode screen or menu on Circuit 3 — the guide follows what is opened.
const SYS = [['ma1', 'ma2'], ['mb1', 'mb2'], ['ep1', 'ep2'], ['es1', 'es2']];   // panel inlet / outlet pairs
const processNow = () => o('v53') || o('v47') ? 5 : o('v34') ? 4 : o('v39') || o('v36') ? 3 : o('v81') || o('v83') ? 2 : 1;
const VNAME = { b3i: 'the III breaker inlet', b3o: 'the III breaker outlet', bfi: 'the F/E breaker inlet', vfp: 'the F/E pit outlet', v17: '17 (III pit inlet)', v26: '26 (III pit outlet)', v56: '56 (F/E pit inlet)', v60: '60 (F/E breaker outlet)' };
let guideNow = { text: '', ids: [], done: false };
function guide() {
  let t = '', ok = false, next = [];
  const cmode = processNow();
  const shut = ids => ids.filter(k => !o(k));
  if (!S.running) t = '▶ Press Start to switch the cooling circuit on.';
  else if (cmode === 5 && !o('v53') && (next = ['v53'])) t = 'Air blowing · Open 53 to let compressed air into the blowing line.';
  else if (cmode === 5 && !o('v47') && (next = ['v47'])) t = 'Open 47 to blow the air into the supply main and clear the blocked line.';
  else if (cmode === 5) { t = '✓ Air is blowing through the supply main (purple) — shut 47 and 53 once the line is clear.'; ok = true; }
  // Client (requirements v2 order): start at a pump — 84 for 40/15, or 81 + 83 for 5/17 — then 41 / 49, the system
  // valves, and the coolers last.
  else if (!S.on.p1 && !S.on.p2 && (next = cmode === 2 ? ['p2'] : ['p1'])) t = cmode === 2 ? 'Step 1 · Tap pump 5/17 to start it — the water comes up to its valves 81 / 83 and stops there.' : 'Step 1 · Tap pump 40/15 to start it — the water comes up to discharge valve 84 and stops there (one pump at a time).';
  else if (S.on.p1 && !o('v84') && (next = ['v84'])) t = 'Step 2 · Open discharge valve 84 — the water goes on up the main to 41 and 49.';
  else if (S.on.p2 && (next = shut(['v81', 'v83'])).length) t = 'Step 2 · Open ' + next.map(k => k.slice(1)).join(' and ') + ' — pump 5/17 sends the water on to 41 and 49.';
  else if (cmode === 3 && (next = shut(['v39', 'v36', 'v91'])).length) t = 'Salinometer · Open ' + next.map(k => k.slice(1)).join(', ') + ' — water from the pump outlet runs through the salinometer (CM) and back to the pump suction.';
  else if (cmode === 4 && (next = shut(['v39', 'v34', 'v91'])).length) t = 'Ion exchanger · Open ' + next.map(k => k.slice(1)).join(', ') + ' — water runs through the ion-exchange filter and back to the pump suction.';
  else if (cmode === 4 && o('v98') && (next = ['v98'])) t = 'Shut valve 98 so the filtered water passes the salinometer on its way back to the suction.';
  else if (cmode === 3 || cmode === 4) { const f = pipes.some(p => p.to === 'cm' && p.flow); t = !f ? 'Water is not reaching the salinometer yet — wait for the pump to come up to speed.' : cmode === 3 ? '✓ Water is passing the salinometer — CM shows the salinity.' : '✓ Water is passing the ion-exchange filter — it takes out the ions so the distilled water does not conduct.'; ok = f; }
  else if (!o('v41') && !o('v49') && (next = ['v41', 'v49'])) t = 'Step 3 · Open isolating valve 41 (to III, E/R, M/R) or 49 (to F/E) — the water goes into the cooling path.';
  else if (!SYS.some(([i, j]) => o(i) && o(j)) && (next = shut(['ma1', 'ma2']))) t = S.on.p2 ? 'Step 4 · Open the system valves of a panel (inlet and outlet: M/R main motor panel, grouper switch; E/R Port / Stbd) — 5/17 cools the panels only; the battery pit valves 17, 26, 56 and the F/E pit outlet stay shut.' : 'Step 4 · Open the system valves of a panel (inlet and outlet: M/R main motor panel, grouper switch; E/R Port / Stbd) so the water takes heat from the equipment.';
  else if (S.on.p1 && (next = shut([...(o('v41') ? ['b3i', 'b3o', 'v17', 'v26'] : []), ...(o('v49') ? ['bfi', 'v60', 'v56', 'vfp'] : [])])).length) t = 'Pump 40/15 cools the panels, the battery breakers and the cells · open ' + next.map(k => VNAME[k] || k.slice(1)).join(', ') + '.';
  else if (!coolerPath() && (next = shut(o('v54') || o('v50') ? ['v54', 'v50'] : ['v35', 'v40']))) t = 'Step 5 · Open the cooler valves 35 and 40 (or 54 and 50) — the warm water is cooled and goes back to the pump suction.';
  else if (!o('v46') && o('v49') && coolerOnly() === 1 && (next = ['v46'])) t = 'Cooler 2 (54 / 50) is shut · Open cross-connection 46 so the F/E return passes through cooler 1.';
  else if (!o('v46') && o('v41') && coolerOnly() === 2 && (next = ['v46'])) t = 'Cooler 1 (35 / 40) is shut · Open cross-connection 46 so the III, E/R and M/R return passes through cooler 2.';
  else if (!o('v76') && (next = ['v76'])) t = 'Open 76 so the 40 L expansion tank can feed the pump side when the circuit loses water.';
  else { t = '✓ Water is flowing — blue is the cooled supply, red the warm return; arrows show the direction.'; ok = true; }
  if (ok && cmode !== 5) {
    let total = 0, filled = 0;
    for (const p of pipes) {
      if (!p.flow || p.static || p.isAir || p.drainOnly) continue;
      total += p.len;
      filled += p.len * p.fill;
    }
    if (!total || filled < total) {
      ok = false;
      t = total ? 'Filling cooling circuit · ' + Math.floor(100 * filled / total) + '%' : 'Waiting for circulation';
    }
  }
  if (guideEl.textContent !== t) guideEl.textContent = t;
  guideEl.classList.toggle('ok', ok); guideNow = { text: t, ids: next, done: ok };
}
const NUM = id => /^v\d+$/.test(id) ? id.slice(1) : { p1: '40/15', p2: '5/17' }[id] || '';
// which side of its valve each number tag sits on (u/d/l/r and corners); default upper right
const TAG_SIDE = { v92: 'r', v91: 'r', v89: 'r', v98: 'd', v34: 'r', v36: 'r', v39: 'l', v76: 'l', v77: 'dl', v81: 'd', v83: 'l', v84: 'r', v17: 'd', v26: 'r', v56: 'r', v60: 'r', v47: 'dl', v51: 'dr', v53: 'l', v116: 'd', v41: 'u', v49: 'u', v35: 'u', v40: 'u', v50: 'u', v54: 'u', v46: 'u' };
const numEls = [...parts.values()].filter(p => NUM(p.id)).map(p => { const e = document.createElement('div'); e.className = 'vnum' + (p.type === 'pump' ? ' pump' : ''); e.textContent = NUM(p.id); if (p.type !== 'pump') { e.style.pointerEvents = 'auto'; e.style.cursor = 'pointer'; e.addEventListener('click', () => p.button.click()); }   // tapping a valve's number works the same as tapping the valve
  labelsRoot.append(e); return { p, e }; });
const runEls = ['p1', 'p2'].map(id => { const e = document.createElement('div'); e.className = 'vrun'; labelsRoot.append(e); return { p: parts.get(id), e }; });
for (const { p, e } of [...numEls, ...runEls]) if (p.id === 'p2') e.style.marginLeft = 'calc(var(--num,13px)*-2.9)';   // left of the suction pipe, so valve 81 is in view and can be tapped
{ const st = document.createElement('style'); st.textContent = `.vnum{position:absolute;transform:translate(-50%,-50%);font:800 var(--num,13px)/1 Arial,sans-serif;color:#123a52;background:#ffffffee;border:1px solid #cfdde7;border-left:.28em solid #1f7fbf;border-radius:.45em;padding:.2em .42em .2em .36em;box-shadow:0 .15em .5em #12405e22;pointer-events:none;white-space:nowrap}
.vnum.pump{font-size:calc(var(--num,13px)*1.15)}
#labels .vnum:not(.pump){transform:translate(0,-100%)}
#labels .vnum[data-side=ul]{transform:translate(-100%,-100%)}#labels .vnum[data-side=l]{transform:translate(-100%,-50%)}#labels .vnum[data-side=r]{transform:translate(0,-50%)}
#labels .vnum[data-side=u]{transform:translate(-50%,-100%)}#labels .vnum[data-side=d]{transform:translate(-50%,0)}#labels .vnum[data-side=dr]{transform:translate(0,0)}#labels .vnum[data-side=dl]{transform:translate(-100%,0)}
#labels .vnum:not(.pump)::after{content:'';position:absolute;width:.55em;height:2px;background:#1f7fbf;left:-.5em;bottom:-.1em;transform:rotate(-35deg);transform-origin:right}
#labels .vnum[data-side=ul]::after{left:auto;right:-.5em;transform:rotate(35deg);transform-origin:left}
#labels .vnum[data-side=r]::after{bottom:auto;top:50%;transform:none}#labels .vnum[data-side=l]::after{left:auto;right:-.5em;bottom:auto;top:50%;transform:none}
#labels .vnum[data-side=u]::after{left:50%;bottom:-.5em;width:2px;height:.5em;transform:none}#labels .vnum[data-side=d]::after{left:50%;bottom:auto;top:-.5em;width:2px;height:.5em;transform:none}
#labels .vnum[data-side=dr]::after{bottom:auto;top:-.1em;transform:rotate(35deg)}#labels .vnum[data-side=dl]::after{left:auto;right:-.5em;bottom:auto;top:-.1em;transform:rotate(-35deg);transform-origin:left}
.vrun{position:absolute;transform:translate(-50%,-50%);padding:.25em .7em;border-radius:999px;font:800 calc(var(--num,13px)*.85)/1.2 Arial,sans-serif;pointer-events:none;white-space:nowrap;background:#5d6b72;color:#fff}
.vrun.on{background:#1f9e5a;box-shadow:0 0 0 3px #1f9e5a55}
#labels .part-button.next::after{content:'';position:absolute;inset:-10px;border-radius:50%;border:4px solid #f5a623;animation:nextPulse 1.1s ease-in-out infinite;pointer-events:none}
@keyframes nextPulse{0%,100%{transform:scale(.85);opacity:.95}50%{transform:scale(1.15);opacity:.35}}`; document.head.append(st); }
const warnEl = document.createElement('div'); warnEl.id = 'vent-warning'; warnEl.setAttribute('role', 'alert'); circuit.append(warnEl);
let warnTimer = 0;
function notify(msg, info = false) { warnEl.textContent = msg; warnEl.className = info ? 'info' : ''; warnEl.style.opacity = '1'; clearTimeout(warnTimer); warnTimer = setTimeout(() => { warnEl.style.opacity = '0'; }, info ? 2200 : 4000); }
const warn = msg => notify(msg);

// ---------------------------------------------------------------- operating rules
const o = k => S.open[k];
const coolerPath = () => (o('v35') && o('v40')) || (o('v54') && o('v50'));
const coolerOnly = () => { const a = o('v35') && o('v40'), b = o('v54') && o('v50'); return a && !b ? 1 : b && !a ? 2 : 0; };   // the one cooler in service, if only one is
// pump 5/17 is the smaller pump: panels only, so the battery pit inlets 17 and 56 stay shut while it runs (requirements v2)
const PIT_VALVES = ['v17', 'v26', 'v56', 'vfp'];   // the four battery pit valves; the breakers are not pits
function blockedFor(k) {                                         // what must be shut before pump k starts
  if (k === 'p2') { const open = PIT_VALVES.filter(o).map(v => VNAME[v] || v.slice(1)); if (o('v84')) open.unshift('84 (pump 40/15 discharge)'); return open; }
  return o('v83') ? ['83 (pump 5/17 discharge)'] : [];
}
function missingFor(k) {
  const m = [];
  if (k === 'p1' && !o('v84')) m.push('84'); if (k === 'p2' && !o('v83')) m.push('83'); if (k === 'p2' && !o('v81')) m.push('81');
  return m;
}
function closeBlocker(p) {
  const k = p.key, run = S.on.p1 || S.on.p2;
  if (k === 'v84' && S.on.p1) return 'Stop pump 40/15 before closing 84.';
  if ((k === 'v83' || k === 'v81') && S.on.p2) return 'Stop pump 5/17 before closing ' + k.slice(1) + '.';
  return '';
}
const tapAt = {};
function tap(id) {
  const now = performance.now(); if (now - (tapAt[id] ?? -1e9) < 450) return; tapAt[id] = now;
  const p = parts.get(id);
  if (!S.running) { warn('⚠ Circuit is OFF — press Start first.'); return; }
  if (p.type === 'valve') {
    if (S.open[id]) { const b = closeBlocker(p); if (b) { warn('⚠ ' + b); return; } }
    else if (id === 'v84' && (o('v81') || o('v83'))) { warn('⚠ Only one pump at a time — pump 5/17 is lined up (81 / 83 open). Shut 81 and 83 before opening 84 for pump 40/15.'); return; }
    else if ((id === 'v81' || id === 'v83') && o('v84')) { warn('⚠ Only one pump at a time — pump 40/15 is lined up (84 open). Shut 84 before opening ' + id.slice(1) + ' for pump 5/17.'); return; }
    else if (S.on.p2 && PIT_VALVES.includes(id)) { warn('⚠ Pump 5/17 cools the panels only — the battery pits need pump 40/15. Change over pumps before opening ' + (VNAME[id] || id.slice(1)) + '.'); return; }
    S.open[id] = !S.open[id]; p.wheelTarget = S.open[id] ? p.openAngle : p.closedAngle;
  } else if (p.type === 'pump') {
    if (!S.on[id]) {
      const sh = blockedFor(id); if (sh.length) { warn('⚠ ' + p.title + ' cannot start — shut ' + sh.join(', ') + ' first' + (id === 'p2' ? ' (5/17 cools the panels only).' : '.')); return; }
      const other = id === 'p1' ? 'p2' : 'p1'; if (S.on[other]) { warn('⚠ ' + parts.get(other).title + ' is running — one pump at a time; stop it first.'); return; }
    }
    S.on[id] = !S.on[id];
  }
  notify(p.title + ' · ' + stateWord(p), true);
}
// i on the major parts: the pump viewer (Blender model) for each pump, the battery cell view for each pit
const pumpView = (id, title) => openBlowerDetail({
  kind: 'pump', title, flow: () => S.on[id] ? 42 * parts.get(id).speed : 0, speed: () => parts.get(id).speed, running: () => S.on[id], setPoint: () => S.set[id], setSpeed: v => { S.set[id] = v; },
  toggle: () => { const before = S.on[id]; tapAt[id] = -1e9; tap(id); return S.on[id] === before ? warnEl.textContent : ''; }
});
// client, 25 Dec 2026: the battery pits open in 3D like the battery cell, with the cells and the water pipes connected
const pitView = name => openPitDetail(name === 'III'
  ? { title: 'III battery pit', inlet: 'Water in · valve 17', outlet: 'Water out · valve 26', inletSide: 'right', flowing: () => coil3.vflow > 0 }
  : { title: 'F/E battery pit', inlet: 'Water in · valve 56', outlet: 'Water out · pit outlet valve', inletSide: 'left', flowing: () => coilF.vflow > 0 });
const SPOTS = [
  ['pit3', 748, 1205, () => pitView('III')], ['pitF', 1610, 1301, () => pitView('FE')],
  ['p1', 1192, 805, () => pumpView('p1', 'Pump 40/15')], ['p2', 1335, 805, () => pumpView('p2', 'Pump 5/17')]
].map(([id, x, y, open]) => { const b = document.createElement('button'); b.className = 'vinfo'; b.setAttribute('aria-label', id + ' details'); b.innerHTML = '<span>i</span>'; b.addEventListener('click', open); labelsRoot.append(b); return { id, x, y, button: b }; });
const startBtn = document.querySelector('#start'), resetBtn = document.querySelector('#reset');
function allOff() {
  for (const p of pipes) p.fill = p.show = 0;
  for (const pl of plumes) pl.level = 0;
 for (const k in S.open) S.open[k] = false; for (const k in S.on) S.on[k] = false; for (const p of parts.values()) if (p.wheel) p.wheelTarget = p.closedAngle; }
function showRunState() { startBtn.innerHTML = S.running ? '<span>Ⅱ</span> Pause' : '<span>▶</span> Start'; startBtn.setAttribute('aria-pressed', String(S.running)); }
const LINEUP = ['v84', 'v41', 'v49', 'ma1', 'ma2', 'mb1', 'mb2', 'ep1', 'ep2', 'es1', 'es2', 'b3i', 'b3o', 'v17', 'v26', 'bfi', 'v60', 'v56', 'vfp', 'v35', 'v40', 'v54', 'v50', 'v76'];
function startUp() {                                              // client: Start runs the motor at once, with the 40/15 cooling line-up open
  for (const k of LINEUP) { S.open[k] = true; const p = parts.get(k); if (p?.wheel) p.wheelTarget = p.openAngle; }
  S.on.p1 = true;
}
startBtn.addEventListener('click', () => { S.running = !S.running; if (!S.running) allOff(); showRunState(); });   // client: Start only switches the circuit on — valves and pump are opened one by one     // Pause: everything closes and stops, as on screens 1 and 2
resetBtn?.addEventListener('click', () => { S.running = false; allOff(); INST.sal = INST_START.sal; INST.lvl = INST_START.lvl; showRunState(); notify('Circuit reset — all valves closed, pumps stopped.', true); });
showRunState();

// ---------------------------------------------------------------- the drawing's own text (client: match the sheet)
const DTEXT = [
  ['M/R', 280, 372, 'zone'], ['E/R', 495, 372, 'zone'], ['III', 740, 372, 'zone'], ['C/R', 945, 372, 'zone'], ['F/E', 1580, 372, 'zone'],
  // names as on the sheet: plain text in the free space beside each part, not boxes over the pipes
  ['Main motor panel', 178, 842, 'rot nm'], ['Grouper switch', 333, 700, 'rot nm'], ['Port', 445, 905, 'rot nm'], ['Stbd', 472, 905, 'rot nm'],
  ['Battery pit', 748, 1205, 'big nm'], ['Battery pit', 1610, 1301, 'big nm'],
  ['Battery Breaker', 745, 800, 'big nm'], ['Battery Breaker', 1585, 1095, 'big nm'],
  ['Cooler', 1060, 502, 'nm'], ['Cooler', 1280, 502, 'nm'], ['Expansion tank', 1401, 673, 'rot tank nm'], ['For blowing', 1316, 575, 'left nm'],
  ['Ion-Exchange filter', 1002, 1305, 'nm'], ['90', 1101, 1234, 'b'], ['86', 1185, 1065, 'b'],
  ['P', 1112, 705, 'sym'], ['CM', 986, 730, 'sym'], ['PG', 1088, 866, 'pg'], ['PG', 972, 1284, 'pg'], ['PG', 1033, 1284, 'pg']
].map(([t, x, y, k]) => { const e = document.createElement('div'); e.className = 'dtext ' + k; e.innerHTML = t; labelsRoot.append(e); return { e, x, y }; });
{ const st = document.createElement('style'); st.textContent = `.dtext{position:absolute;transform:translate(-50%,-50%);pointer-events:none;white-space:nowrap;text-align:center;font:700 calc(var(--num,13px)*.95)/1.2 Arial,sans-serif;color:#123a52;background:#ffffffee;border:1px solid #cfdde7;border-left:.28em solid #1f7fbf;border-radius:.55em;padding:.28em .65em .32em;box-shadow:0 .25em .7em #12405e22}
.dtext.rot{transform:translate(-50%,-50%) rotate(-90deg)}
.dtext.nm{background:none;border:0;box-shadow:none;padding:0;font:700 calc(var(--num,13px)*.82)/1.1 Arial,sans-serif;letter-spacing:.01em;color:#0f3550;text-shadow:0 0 2px #fff,0 0 3px #fff,0 0 4px #fff,0 0 6px #fffc}
.dtext.nm.big{font-size:calc(var(--num,13px)*.92)}.dtext.left{transform:translate(0,-50%)}
.dtext.tank{pointer-events:auto;cursor:pointer}.dtext.nm.tank{font-size:calc(var(--num,13px)*.7)}
.dtext.sym{font:700 calc(var(--num,13px)*1.15)/1 'Times New Roman',serif;background:none;border:0;box-shadow:none;padding:.1em .2em;color:#15191c;pointer-events:auto;cursor:pointer}
.dtext.pg{font:700 calc(var(--num,13px)*.8)/1 'Times New Roman',serif;background:none;border:0;box-shadow:none;padding:0;color:#15191c}
#labels .dtext .vinfo,#labels .vnum .vinfo{position:relative;transform:none;left:auto!important;top:auto!important;display:inline-block;vertical-align:middle;width:1.45em;height:1.45em;margin:-.25em -.25em -.2em .45em;pointer-events:auto}
#labels .dtext .vinfo::after,#labels .vnum .vinfo::after{content:'';position:absolute;inset:-.6em}
#labels .dtext .vinfo span,#labels .vnum .vinfo span{width:1.45em;height:1.45em;font:700 1em/1.3em Georgia,serif;border-width:.12em}
#labels .dtext.rot .vinfo span{transform:rotate(90deg)}
.dlegend{position:absolute;z-index:6;pointer-events:none;transform-origin:0 0;display:grid;grid-template-columns:auto auto;gap:.1em 1.4em;font:400 calc(var(--num,13px)*.9)/1.45 Arial,sans-serif;color:#123a52;background:#ffffffee;border:1px solid #cfdde7;border-left:.28em solid #8aa0ad;border-radius:.55em;padding:.55em .9em;box-shadow:0 .25em .7em #12405e22;white-space:nowrap}
.dlegend .lg-h{grid-column:1/-1;font-weight:700;margin-bottom:.1em}
.dtext.big{font-size:calc(var(--num,13px)*1.08);letter-spacing:.02em}
.dtext.b{font:800 calc(var(--num,13px)*.95)/1 Arial,sans-serif;padding:.2em .42em .2em .36em;border-radius:.45em}
.dtext.zone{font:700 calc(var(--num,13px)*1.05)/1 Arial,sans-serif;letter-spacing:.12em;color:#fff;background:#1d4f6e;border-radius:999px;padding:.35em 1em;text-shadow:none}
.dlegend .lg-sw{display:inline-block;width:1.6em;height:.45em;border-radius:.3em;vertical-align:middle;margin-right:.3em}.dlegend .lg-air{background:#8e44ad}.dlegend .lg-sup{background:#1f6fe0}.dlegend .lg-ret{background:#d93025}`; document.head.append(st); }
// legend: under the drawing when the screen has room there, otherwise in the free corner below M/R and E/R
const legendEl = document.createElement('div'); legendEl.className = 'dlegend';
legendEl.innerHTML = '<div class="lg-h">Closed loop · distilled water · 650 L</div><div>t = thermocouple</div><div><span class="lg-sw lg-sup"></span>supply (cooled)</div><div>P = pressure sensor</div><div><span class="lg-sw lg-ret"></span>return (warm)</div><div>CM = salinometer</div><div><span class="lg-sw lg-air"></span>air blowing (optional)</div><div>M = motor</div>';
labelsRoot.append(legendEl);
for (const g of gauges) { const e = document.createElement('div'); e.className = 'gval' + (g.tag.endsWith(' ') ? ' compact' : ''); e.innerHTML = '<span>PG</span><small><b>0.00</b></small>'; /* as circuit 1: name and value (unit is on the dial) */ labelsRoot.append(e); g.chip = e; }
{ const st = document.createElement('style'); st.textContent = `.gval{position:absolute;transform:translate(-50%,0);pointer-events:none;white-space:nowrap;text-align:center;font:700 calc(var(--num,13px)*.9)/1.15 Arial,sans-serif;color:#123a52;background:#ffffffec;border:1px solid #cfdde7;border-left:.28em solid #1f7fbf;border-radius:.55em;padding:.25em .55em .3em;box-shadow:0 .25em .7em #12405e22}
.gval span{display:block}.gval small{display:block;font-size:.92em;color:#8aa0ad;margin-top:.1em}.gval.live small{color:#1f7a70}.gval.compact small{font-size:.75em}
.gval:not(.inst){font-size:calc(var(--num,13px)*.62);padding:.12em .38em .14em;border-left-width:.22em;border-radius:.4em;line-height:1}.gval:not(.inst) span{display:none}.gval:not(.inst) small,.gval.compact:not(.inst) small{font-size:1em;margin:0;color:#8aa0ad}.gval.live:not(.inst) small{color:#1f7a70}
#next-step{background:linear-gradient(90deg,#0d2536,#1b5574)!important;border:1px solid #ffffff30}#next-step.ok{background:linear-gradient(90deg,#0f5b3a,#16a34a)!important}
.vinfo span{border-color:#1d4f6e!important;color:#1d4f6e!important;background:#fff!important;box-shadow:0 .1em .4em #12405e33}`; document.head.append(st); }
// ---------------------------------------------------------------- live instruments (client: P, CM and the tank level respond)
// P: pump discharge pressure (higher against a closed circuit, lower with drains open); CM: salinity of the cooling water,
// creeping up while it circulates and falling while it passes the ion-exchange filter; L: expansion-tank level, falling
// slowly with circulation and quickly through open drains, topped up through 77.
const INST_START = { sal: 13.6, lvl: 72 }, INST = { P: 0, sal: INST_START.sal, lvl: INST_START.lvl, al: {} };
const instChip = (label, x, y, unit) => { const e = document.createElement('div'); e.className = 'gval inst'; e.innerHTML = '<span>' + label + '</span><small><b>0</b> ' + unit + '</small>'; labelsRoot.append(e); return { e, x, y }; };
const INST_EL = { P: instChip('P', 1090, 690, 'kg/cm²'), CM: instChip('CM', 972, 712, 'ppm'), L: instChip('L', 1401, 770, '%') };   // the drawing's own P / CM / L letters carry the live reading
{ const st = document.createElement('style'); st.textContent = `.gval.inst small{color:#1f7a70}.gval.inst.warn{border-left-color:#e8a21a}.gval.inst.warn small{color:#a86a00}
.gval.inst.alarm{border-left-color:#e8a21a;animation:instAlarm 1s ease-in-out infinite}.gval.inst.alarm small{color:#a86a00}
@keyframes instAlarm{50%{box-shadow:0 0 0 .3em #e8a21a55}}`; document.head.append(st); }
const INST_SYM = {};
function instAlarm(k, on, msg) { if (on && !INST.al[k]) warn('⚠ ' + msg); INST.al[k] = on; }
function instruments(dt, spd) {
  const anyFlow = pipes.some(p => p.flow), drains = ['v89', 'v51', 'v116'].filter(k => S.open[k]).length, pumping = (S.on.p1 || S.on.p2) && spd > .05;
  const wantP = pumping ? Math.max(0, 3.2 * spd * (anyFlow ? 1 : 1.12) - .55 * drains) : 0;
  INST.P += (wantP - INST.P) * Math.min(1, dt * 2.5); if (INST.P < .005) INST.P = 0;
  const ionFlow = pipes.some(p => p.flow && (p.to === 'ix' || p.from === 'ix'));
  if (anyFlow) INST.sal += (ionFlow ? -.22 : .015) * dt; INST.sal = Math.min(25, Math.max(2, INST.sal));
  INST.losing = S.running && (anyFlow || (pumping && drains > 0)); INST.drains = drains;   // the circuit loses a little water while it runs (leaks, expansion), a lot through open drains
  if (S.running) INST.lvl += ((tankFeeding() ? -(.04 + (pumping ? .7 * drains : 0)) : 0) + (S.open.v77 ? 2.5 : 0)) * dt;   // the tank level falls only while it is feeding the circuit through 76 INST.lvl = Math.min(100, Math.max(0, INST.lvl));
  const lowP = pumping && spd > .9 && INST.P < 2.2, salHi = INST.sal > 15, lvlLo = INST.lvl < 30;
  instAlarm('P', lowP, 'Low pressure at P (' + INST.P.toFixed(2) + ' kg/cm²) — close the open drains (89, 51, 53, 116).');
  instAlarm('CM', salHi, 'Salinity high (' + INST.sal.toFixed(1) + ' ppm) — open 39, 34 and 91 to pass the water through the ion-exchange filter.');
  instAlarm('L', lvlLo, 'Expansion tank level low (' + Math.round(INST.lvl) + '%) — open 77 to top up.');
  const set = (el, v, cls) => { const b = el.e.querySelector('b'); if (b.textContent !== v) b.textContent = v; el.e.classList.toggle('warn', cls === 'warn'); el.e.classList.toggle('alarm', cls === 'alarm'); const d = Z.z >= 1.6 || cls === 'alarm' ? '' : 'none'; if (el.e.style.display !== d) el.e.style.display = d; };
  set(INST_EL.P, INST.P.toFixed(2), lowP ? 'alarm' : '');
  set(INST_EL.CM, INST.sal.toFixed(1), salHi ? 'alarm' : INST.sal > 10 ? 'warn' : '');
  set(INST_EL.L, String(Math.round(INST.lvl)), lvlLo ? 'alarm' : INST.lvl < 45 ? 'warn' : '');
  for (const [k, t] of [['P', 'P'], ['CM', 'CM']]) { const sym = INST_SYM[t] ||= DTEXT.find(d => d.e.textContent === t)?.e, v = INST_EL[k].e.style.display === 'none' ? '' : 'hidden'; if (sym && sym.style.visibility !== v) sym.style.visibility = v; }   // the letter steps aside while its reading shows
  if (tankWater) { const depth = Math.max(1, 115 * INST.lvl / 100); tankWater.scale.z = depth / 72; tankWater.position.z = P(1401, 731 - depth / 2).z; }
}
// ---------------------------------------------------------------- live temperatures on the drawing's t thermocouples
// Cooled water leaves the coolers at ~26 °C (35 °C if no cooler path is open); each panel / battery pit warms the water
// a few degrees while its branch flows, and heats up toward its idle temperature when its water is shut off.
const TSENS = [
  ['Main motor panel', 256, 920, () => flowsAt('mca'), 8, 52], ['Grouper switch', 273, 920, () => flowsAt('mcb'), 7, 50],
  ['Port panel', 439, 1000, () => flowsAt('ecp'), 8, 52], ['Stbd panel', 478, 1000, () => flowsAt('ecs'), 8, 52],
  ['III battery pit', 634, 1125, () => coil3.flow, 6, 48], ['F/E battery pit', 1704, 1160, () => coilF.flow, 6, 48],
  ['Cooled water (pump discharge)', 1114, 615, null, 0, 0]
].map(([name, x, y, flow, rise, hot]) => { const e = document.createElement('div'); e.className = 'dtext tval'; e.innerHTML = 't<small>30 °C</small>'; labelsRoot.append(e); const t = { name, x, y, flow, rise, hot, e, T: 30 };
  e.addEventListener('click', () => infoCard('t · thermocouple', name + ': temperature of the cooling water at this thermocouple.', () => [['Temperature now', t.T.toFixed(0) + ' °C'], ['Water', t.flow ? (t.flow() ? 'Flowing' : 'No flow') : (pipes.some(p => p.flow) ? 'Flowing' : 'No flow')], ['Warning', 'above 40 °C'], ['Alarm', 'above 45 °C']])); return t; });
{ const st = document.createElement('style'); st.textContent = `.dtext.tval{font:700 calc(var(--num,13px)*1.2)/1 'Times New Roman',serif;line-height:1;background:none;border:0;box-shadow:none;padding:.1em .2em;color:#15191c;pointer-events:auto;cursor:pointer}.dtext.tval small{display:none;position:absolute;left:50%;top:100%;transform:translateX(-50%);white-space:nowrap}.dtext.tval small{display:none!important}.dtext.tval{pointer-events:none!important;cursor:default}.dtext.tval small{margin-top:.15em;font:800 calc(var(--num,13px)*.85)/1.1 Arial,sans-serif;color:#1f7a70;background:#ffffffe6;border:1px solid #cfdde7;border-radius:.4em;padding:.12em .3em}
.dtext.tval.warn small{color:#a86a00;border-color:#e8a21a}.dtext.tval.alarm small{color:#fff;background:#e08a12;border-color:#e08a12;animation:instAlarm 1s ease-in-out infinite}`; document.head.append(st); }
const supplyTemp = () => !S.running ? 30 : coolerPath() && pipes.some(p => p.flow) ? 26 : 35;
function temps(dt) {
  const anyFlow = pipes.some(p => p.flow), sup = supplyTemp();
  for (const t of TSENS) {
    const want = !S.running ? 30 : !t.flow ? (anyFlow ? sup : 30) : t.flow() ? sup + t.rise : t.hot;
    t.T += (want - t.T) * Math.min(1, dt * .12);
    const hot = t.T > 45, warm = t.T > 40, v = t.T.toFixed(0) + ' °C', sm = t.e.querySelector('small');
    if (sm.textContent !== v) sm.textContent = v; t.e.classList.toggle('live', S.running); t.e.classList.toggle('alarm', hot); t.e.classList.toggle('warn', warm && !hot);
    if (false) instAlarm('T' + t.name, hot && !!t.flow, 'High temperature at ' + t.name + ' (' + t.T.toFixed(0) + ' °C) — open its cooling-water valves.');
  }
}
// ---------------------------------------------------------------- info cards (as on screen 2), refreshed live while open
{ const st = document.createElement('style'); st.textContent = `.vinfo-card{position:fixed;inset:0;background:#0b2a3d55;display:grid;place-items:center;z-index:50}
.vinfo-card>div{width:min(480px,92vw);background:#fff;border-radius:16px;padding:20px 22px;font:15px/1.5 Arial,sans-serif;color:#173f57;box-shadow:0 20px 60px #0008}
.vinfo-card h2{margin:0 0 6px;font-size:20px}.vinfo-card p{margin:6px 0;color:#3f5f72}.vinfo-card dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:12px 0}.vinfo-card dt{color:#5a7586}.vinfo-card dd{margin:0;font-weight:700;text-align:right}
.vinfo-card button{margin-top:8px;width:100%;height:46px;border-radius:10px;border:0;background:#1d4f6e;color:#fff;font:700 15px Arial}
.gval.inst{pointer-events:auto;cursor:pointer}`; document.head.append(st); }
function infoCard(title, text, rows) {
  const w = document.createElement('div'); w.className = 'vinfo-card'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', title);
  const dl = () => '<dl>' + rows().map(([a, b]) => '<dt>' + a + '</dt><dd>' + b + '</dd>').join('') + '</dl>';
  w.innerHTML = '<div><h2>' + title + '</h2><p>' + text + '</p>' + dl() + '<button type="button">Close</button></div>'; document.body.append(w);
  const t = setInterval(() => { const d = w.querySelector('dl'); if (d) d.outerHTML = dl(); }, 400);
  w.addEventListener('click', e => { if (e.target === w || e.target.tagName === 'BUTTON') { clearInterval(t); w.remove(); } });
}
const OC = k => S.open[k] ? 'OPEN' : 'CLOSED', tOf = name => TSENS.find(t => t.name === name).T.toFixed(0) + ' °C', flowing = n => flowsAt(n) ? 'Flowing' : 'No flow';
const coolerCard = (n, a, b, key) => () => infoCard('Cooler ' + n, 'Sea-water cooled heat exchanger on the warm return line. Water coming back from the panels and battery pits gives up its heat here before the pumps send it out again. Valve 46 cross-connects the two warm returns: shut in normal running, opened so one cooler takes both returns while the other is shut for maintenance.', () => [
  ['Inlet valve ' + a.slice(1), OC(a)], ['Outlet valve ' + b.slice(1), OC(b)], ['Cross-connection 46', OC('v46')], ['Water', flowing(key)]]);   // client 10 Dec: no temperatures on Circuit 3
const breakerCard = (where, inV, outV, key, coil, pit) => () => infoCard(where + ' battery breaker', 'Water-cooled battery breaker: cooling water passes up two columns and through the exchanger between them (flexible hoses either side), then on to cool the ' + where + ' battery pit.', () => [
  ['Inlet valve', OC(inV)], ['Outlet valve', OC(outV)], ['Breaker water', flowing(key)], ['Battery pit water', coil.flow ? 'Flowing' : 'No flow']]);
// client: no i on the coolers, battery breakers or ion-exchange filter — only the pumps keep one
// the live P / CM / L readings open their instrument's card
const cardP = () => infoCard('P · pressure sensor', 'Pump discharge pressure, measured on the riser above the pumps. It falls when drains are open or the pump slows.', () => [['Pressure now', INST.P.toFixed(2) + ' kg/cm²'], ['Pump running', S.on.p1 ? '40/15' : S.on.p2 ? '5/17' : 'none'], ['Drains open', ['v89', 'v51', 'v116'].filter(k => S.open[k]).map(k => k.slice(1)).join(', ') || 'none'], ['Low-pressure alarm', 'below 2.2 kg/cm²']]);
const cardCM = () => infoCard('CM · salinometer', 'Measures the salt content of the battery cooling water. It creeps up while the water circulates; passing water through the ion-exchange filter brings it down.', () => [['Salinity now', INST.sal.toFixed(1) + ' ppm'], ['Water through filter', flowing('ix')], ['Normal', 'below 10 ppm'], ['Alarm', 'above 15 ppm']]);
const cardL = () => infoCard('Expansion tank · 40 L', 'The base circuit holds 650 L of distilled water, used again and again in a closed loop. The 40 L expansion tank makes up water lost through small pipeline leaks or temperature changes: with valve 76 open it feeds the pump suction side whenever the circuit loses water. Top the tank up through valve 77.', () => [['Level now', Math.round(INST.lvl) + ' %  (' + (INST.lvl * .4).toFixed(0) + ' L)'], ['Feed to pump side 76', OC('v76') + (tankFeeding() ? ' · feeding' : '')], ['Top-up 77', OC('v77')], ['Low-level alarm', 'below 30 %']]);
INST_EL.P.e.addEventListener('click', cardP); INST_EL.CM.e.addEventListener('click', cardCM); INST_EL.L.e.addEventListener('click', cardL);
for (const d of DTEXT) { const t = d.e.textContent; if (t === 'P') d.e.addEventListener('click', cardP); else if (t === 'CM') d.e.addEventListener('click', cardCM); else if (t === 'Expansion tank') d.e.addEventListener('click', cardL); }
// i buttons ride inside the name they belong to, so they never sit on top of it
{ const byText = (t, n = 0) => DTEXT.filter(d => d.e.textContent === t)[n].e, pumpTag = id => numEls.find(n => n.p.id === id).e;
  const HOST = { p1: pumpTag('p1'), p2: pumpTag('p2'), pit3: byText('Battery pit'), pitF: byText('Battery pit', 1) };
  for (const sp of SPOTS) if (HOST[sp.id]) { HOST[sp.id].append(sp.button); sp.inLabel = true; } }
// double-click a PG (its dial or its chip): the gauge in 3D, reading the live pressure at that tapping
const gaugeView = g => openBlowerDetail({ kind: 'gauge', title: g.id + ' · Pressure gauge' + (g.pipeKey === 'ix' ? ' · ion-exchange filter' : /^v8[34]$/.test(g.pipeKey) ? ' · pump discharge' : ''), pressure: () => g.p });
for (const g of gauges) { g.chip.style.pointerEvents = 'auto'; g.chip.style.cursor = 'zoom-in'; g.chip.title = g.id + ' · Double-tap for the 3D view'; }
// Client, 22 Dec 2026: the browser's own double-click needs both taps on the same spot, which fingers miss. Two taps on the
// same gauge within 0.6 s open it, wherever on (or just beside) its dial or value tag each one lands.
let finger = null;                                          // where the finger really landed: browsers shift a tap onto the nearest button
circuit.addEventListener('pointerdown', e => { finger = { x: e.clientX, y: e.clientY }; }, true);
function gaugeAt(e) {
  const X = e.detail && finger ? finger.x : e.clientX, Y = e.detail && finger ? finger.y : e.clientY;
  const chip = e.target.closest?.('.gval'); if (chip) return gauges.find(g => g.chip === chip) || null;
  const hr = host.getBoundingClientRect(), x = X - hr.left, y = Y - hr.top; let best = null, bd = Math.max(30, 34 * pxPerUnit);
  const btn = e.target.closest?.('button, input, select, a');
  if (btn) {
    // On small screens a valve's invisible 44 px touch area reaches over the gauge beside it: a tap on the gauge or tag as
    // drawn is the gauge's, unless it is right on the valve. detail 0 = keyboard, or SHIVAI pressing the valve.
    if (!btn.matches('.part-button') || !e.detail) return null;
    const br = btn.getBoundingClientRect(), bx = br.left + br.width / 2, by = br.top + br.height / 2, near = Math.hypot(X - bx, Y - by);
    if (near < Math.max(8, 13 * pxPerUnit)) return null;
    for (const g of gauges) {
      const [sx, sy] = screenPoint(g.at[0], g.at[1], PIPE_Y + 6), d = Math.hypot(sx - x, sy - y), c = g.chip.getBoundingClientRect();
      const onChip = X >= c.left && X <= c.right && Y >= c.top && Y <= c.bottom;
      const dd = onChip ? Math.min(d, Math.hypot(X - (c.left + c.width / 2), Y - (c.top + c.height / 2))) : d;
      if ((onChip || d <= g.R * pxPerUnit + 3) && dd < bd) { bd = dd; best = g; }
    }
    return best;
  }
  for (const g of gauges) { const [sx, sy] = screenPoint(g.at[0], g.at[1], PIPE_Y + 6), d = Math.hypot(sx - x, sy - y); if (d < bd) { bd = d; best = g; } }
  return best;
}
let gaugeTap = { g: null, t: 0 };
addEventListener('click', e => {                             // on the window, so SHIVAI's Learning mode does not count it as a valve tap
  if (!circuit.contains(e.target)) return;
  if (!e.target.closest('button, input, select, a, dialog')) {          // a tap on the pit itself opens its 3D view (not after dragging the zoomed circuit)
    const hr = host.getBoundingClientRect(), x = e.clientX - hr.left, y = e.clientY - hr.top;
    if (!finger || Math.hypot(e.clientX - finger.x, e.clientY - finger.y) < 12) for (const [name, q] of Object.entries(PITS)) {
      const [ax, ay] = screenPoint(q.x0, q.y0), [bx, by] = screenPoint(q.x1, q.y1); if (x > ax && x < bx && y > ay && y < by) { pitView(name); return; }
    }
  }
  const g = gaugeAt(e), t = e.timeStamp; if (g && e.target.closest('.part-button')) { e.stopPropagation(); e.preventDefault(); }   // when the finger landed, even if the screen is busy
  if (g && g === gaugeTap.g && t - gaugeTap.t < 600) { gaugeTap = { g: null, t: 0 }; gaugeView(g); }
  else gaugeTap = { g, t };
}, true);
// ---------------------------------------------------------------- layout and screen positions
const v3 = new T.Vector3();
function screenPoint(x, y, h = PIPE_Y) { v3.copy(P(x, y, h)).project(camera); return [(v3.x + 1) / 2 * host.clientWidth, (1 - v3.y) / 2 * host.clientHeight]; }
let pxPerUnit = 1;
function layout() {
  { const ch = circuit.clientHeight, need = circuit.clientWidth;   // single page: the plan is fitted inside the screen
    if (host.style.width !== need + 'px') { host.style.width = need + 'px'; labelsRoot.style.width = need + 'px'; } }
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  const pr = Math.min(sharpRatio(), 8192 / Math.max(1, w)); if (renderer.getPixelRatio() !== pr) renderer.setPixelRatio(pr);   // wide canvas: keep it within the GPU's size limit
  renderer.setSize(w, h);
  const PW = (WX(1813) - WX(123)) * 1.035, PH = 1150 * 1.035, cx = (WX(1813) + WX(123)) / 2, cz = 905 - 786;
  // fit the drawing to the screen, clear of the zoom buttons (bottom right) and the next-step bar (bottom centre):
  // on a tall screen it sits at the top with the buttons below it; otherwise it keeps a strip free on the right
  const cr = circuit.getBoundingClientRect(), zc = document.querySelector('.zoom-ctl')?.getBoundingClientRect(), ui = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui')) || 1;
  const zW = zc?.width ? cr.right - zc.left + 10 : 96 * ui, zH = zc?.height ? cr.bottom - zc.top + 10 : 290 * ui, bH = Math.max(guideEl.offsetHeight, 46 * ui) + 26;
  let fs = Math.min(w / PW, (h - bH) / PH), ox, oy;
  if (h - PH * fs >= zH) { ox = (w - PW * fs) / 2; oy = Math.min(10, (h - PH * fs - zH) / 2); }
  else { fs = Math.min((w - zW) / PW, (h - bH) / PH); ox = Math.max(0, (w - zW - PW * fs) / 2); oy = Math.max(0, (h - bH - PH * fs) / 2); }
  const hw0 = w / fs / 2, hh0 = h / fs / 2, bx = cx - PW / 2 - ox / fs + hw0, bz = cz - PH / 2 - oy / fs + hh0;
  let hw = hw0 / Z.z, hh = hh0 / Z.z; Z.px = Math.max(-hw0 * (1 - 1 / Z.z), Math.min(hw0 * (1 - 1 / Z.z), Z.px)); Z.py = Math.max(-hh0 * (1 - 1 / Z.z), Math.min(hh0 * (1 - 1 / Z.z), Z.py));   // zoom / pan
  Object.assign(camera, { left: bx + Z.px - hw, right: bx + Z.px + hw, top: -(bz + Z.py) + hh, bottom: -(bz + Z.py) - hh }); camera.updateProjectionMatrix();
  pxPerUnit = h / (2 * hh);
  for (const p of parts.values()) {
    const [sx, sy] = screenPoint(p.x, p.y), s = Math.max(44, p.size * pxPerUnit);
    Object.assign(p.button.style, { left: sx + 'px', top: sy + 'px', width: s + 'px', height: s + 'px', minWidth: '44px', minHeight: '44px' });
  }
  labelsRoot.style.setProperty('--num', Math.min(34, Math.max(6, 18 * pxPerUnit)).toFixed(1) + 'px');   // client: labels readable on the big screen
  for (const { p, e } of numEls) {
    if (p.type === 'pump') { const [sx, sy] = screenPoint(p.x, p.y + 50, 80); Object.assign(e.style, { left: sx + 'px', top: sy + 'px' }); continue; }
    const [sx, sy] = screenPoint(p.x, p.y, 80), r = Math.max(14, p.size * pxPerUnit * .42), side = TAG_SIDE[p.id] || 'ur';
    const dx = side.includes('l') ? -1 : side.includes('r') ? 1 : 0, dy = side.includes('u') ? -1 : side.includes('d') ? 1 : 0;
    e.dataset.side = side; Object.assign(e.style, { left: sx + dx * (r + 6) + 'px', top: sy + dy * (r + 4) + 'px' });
  }
  for (const { p, e } of runEls) { const [sx, sy] = screenPoint(p.x, p.y + 92, 80); Object.assign(e.style, { left: sx + 'px', top: sy + 'px' }); }
  for (const s of SPOTS) { if (s.inLabel) continue; const [sx, sy] = screenPoint(s.x, s.y, 80); Object.assign(s.button.style, { left: sx + 'px', top: sy + 'px' }); }
  for (const g of gauges) { const [sx, sy] = screenPoint(g.at[0], g.at[1] + (g.up ? -24 : 20), 80); Object.assign(g.chip.style, { left: sx + 'px', top: sy + 'px', transform: g.up ? 'translate(-50%,-100%)' : '', display: '' }); }   // the dial itself shows the reading (as circuit 1); no extra box over the drawing: the dial shows the reading; the value box appears once zoomed in
  for (const k in INST_EL) { const d = INST_EL[k], [sx, sy] = screenPoint(d.x, d.y, 80); Object.assign(d.e.style, { left: sx + 'px', top: sy + 'px' }); }
  for (const t of TSENS) { const [sx, sy] = screenPoint(t.x, t.y, 80); Object.assign(t.e.style, { left: sx + 'px', top: sy + 'px' }); }
  for (const d of DTEXT) { const [sx, sy] = screenPoint(d.x, d.y, 80); Object.assign(d.e.style, { left: sx + 'px', top: sy + 'px' }); }
  { const lw = legendEl.offsetWidth, lh = legendEl.offsetHeight, [l0] = screenPoint(140, 338, -18), [, b0] = screenPoint(1792, 1478, -18);
    let x, y, k = 1;
    if (Z.z === 1 && h - b0 >= lh + 12 + bH) { x = Math.max(8, l0); y = b0 + 10; }                     // room under the drawing
    else { const [ax, ay] = screenPoint(148, 1290, -18), [ex, ey] = screenPoint(585, 1470, -18); k = Math.min(1, (ex - ax) / lw, (ey - ay) / lh); x = ax; y = ay; }   // free corner below M/R and E/R
    Object.assign(legendEl.style, { left: x + 'px', top: y + 'px', transform: k < 1 ? 'scale(' + k.toFixed(3) + ')' : '' }); }
}
new ResizeObserver(layout).observe(circuit);
window.visualViewport?.addEventListener('resize', layout);
layout();
Z = attachZoom(renderer.domElement, { worldPerPx: () => 1 / pxPerUnit, apply: layout });   // client: zoom + pan

// ---------------------------------------------------------------- loop
const DIA_IDLE = new T.Color('#ffffff'), DIA_ON = new T.Color('#c4ecd9'), DIA_OFF = new T.Color('#eef1f2');
const tint = (d, flowing) => { d.col.lerp(!S.running ? DIA_IDLE : flowing ? DIA_ON : DIA_OFF, .12); d.face.color.copy(d.col); };
const DIAMOND_PIPE = { ca: 'ca', cb: 'cb', mca: 'mca', mcb: 'mcb', ecp: 'ecp', ecs: 'ecs', hx3: 'hx3', hxf: 'hxf', ix: 'ix' };
let last = 0;
function frame(now) {
  if (!flangeMeshes) buildFlanges();
  const elapsed = Math.max(0, last ? (now - last) / 1000 : .016);
  last = Math.max(last, now);
  const dt = Math.min(.05, elapsed) * demoSpeed.rate;
  // Preserve elapsed travel time at low frame rates, with a cap after tab suspension.
  const travelTime = Math.min(.25, elapsed) * demoSpeed.rate;
  for (const p of parts.values()) if (p.type === 'pump') {                          // spin up / coast down
    const target = S.on[p.key] ? S.set[p.key] : 0, tau = target > p.speed ? PUMP_SPIN_UP_S : PUMP_COAST_S;
    p.speed += (target - p.speed) * (1 - Math.exp(-dt / tau)); if (!target && p.speed < .002) p.speed = 0;
    p.angle += p.speed * PUMP_REV_PER_S * Math.PI * 2 * dt; if (p.rotor) p.rotor.rotation.x = p.angle;
    if (p.base) { const j = p.speed * .35; p.group.position.set(p.base.x + Math.sin(now * .09) * j, p.base.y, p.base.z + Math.cos(now * .113) * j); p.runGlow.material.opacity = .55 * p.speed; }
  }
  solve();
  solveAir();
  advanceWater(travelTime);
  guide();
  for (const { p, e } of runEls) { const on = S.on[p.id], t = !S.running ? '' : on ? (p.speed > .95 ? 'RUNNING · 1450 rpm' : 'STARTING…') : p.speed > .02 ? 'STOPPING…' : 'STOPPED'; if (e.textContent !== t) e.textContent = t; e.classList.toggle('on', on); e.style.display = t ? '' : 'none'; }
  const px = pxPerUnit * renderer.getPixelRatio();
  for (const p of pipes) pipeUpdate(p, travelTime, p.flow && p.ready ? 500 * Math.max(.3, Math.max(parts.get('p1').speed, parts.get('p2').speed)) : 0, AIR[p.air], px, now);
  for (const p of parts.values()) {
    if (p.wheel) p.wheel.rotation.y += (p.wheelTarget - p.wheel.rotation.y) * Math.min(1, dt * 6);
    const target = !S.running ? (p.lamp.idle || LAMP_IDLE) : isOn(p) ? (p.lamp.on || LAMP_ON) : LAMP_OFF;
    p.lamp.color.lerp(target, Math.min(1, dt * 8)); p.lamp.ring.material.color.copy(p.lamp.color); p.lamp.glow.material.color.copy(p.lamp.color);
  }
  for (const k in DIAMONDS) tint(DIAMONDS[k], pipes.some(p => p.to === DIAMOND_PIPE[k] && p.vflow));
  const spd = Math.max(parts.get('p1').speed, parts.get('p2').speed);
  for (const g of gauges) {
    const near = pipes.filter(p => p.from === g.pipeKey || p.to === g.pipeKey), want = near.some(p => p.vflow || p.fill === 1) ? g.nom * spd : 0;
    g.p += (want - g.p) * Math.min(1, dt * 2.5); if (g.p < .005) g.p = 0;
    g.set(g.p); const t = g.p.toFixed(2); const vb = g.chip.querySelector('b'); if (vb.textContent !== t) vb.textContent = t; g.chip.classList.toggle('live', g.p > .05);
  }
  for (const pl of plumes) plumeUpdate(pl, dt, pl.key());
  instruments(dt, spd); temps(dt);
  for (const { b, sc, pit } of batteries) {
    const coil = pit === 'III' ? coil3 : coilF;
    b.update(dt, coil.vflow ? .45 : 0, px * sc);
  }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// leaving the screen frees its graphics memory at once (phones keep the previous page alive otherwise)
addEventListener('pagehide', () => { renderer.dispose(); renderer.forceContextLoss(); });
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });   // coming back to it: rebuild

// ---------------------------------------------------------------- Cherry, the trainer chat (Learning / Training)
{
  const WHY = {
    start: 'Start switches the cooling circuit on, so the pumps and valves can be worked.',
    p1: 'Pump 40/15 is the larger pump. It cools the panels, the battery breakers and the battery cells.',
    p2: 'Pump 5/17 is the smaller pump. It cools the panels only.',
    v84: 'Discharge valve 84 lets the water from pump 40/15 go up the supply main.',
    v81: 'Valve 81 is the suction of pump 5/17.', v83: 'Valve 83 is the discharge of pump 5/17; it sends the water up the main.',
    v41: 'Isolating valve 41 sends the cooled water to the III, E/R and M/R side.', v49: 'Isolating valve 49 sends the cooled water to the F/E side.',
    ma1: 'The system valves, inlet and outlet, let the cooled water through the panel and back, taking heat away from the equipment.',
    b3i: 'The battery breaker carries the battery current and gets hot; the cooling water takes that heat away.', bfi: 'The battery breaker carries the battery current and gets hot; the cooling water takes that heat away.',
    v17: 'Valves 17 and 26 pass the cooling water through the III battery pit to cool the cells.', v56: 'Valve 56 and the F/E pit outlet pass the cooling water through the F/E battery pit to cool the cells.',
    v35: 'The cooler takes the heat out of the warm return water with sea water, before it goes back to the pump.', v54: 'The cooler takes the heat out of the warm return water with sea water, before it goes back to the pump.',
    v46: 'Valve 46 cross-connects the two warm returns, so one cooler can take both while the other is shut.',
    v76: 'Valve 76 lets the 40 litre expansion tank feed the pump side, making up water the loop loses.',
    v39: 'Valve 39 takes water from the pump outlet to the salinometer and ion-exchange filter.', v53: 'Valve 53 lets compressed air into the blowing line.', v47: 'Valve 47 blows the air into the supply main to clear a blocked line.'
  };
  const SAME = { ma2: 'ma1', mb1: 'ma1', mb2: 'ma1', ep1: 'ma1', ep2: 'ma1', es1: 'ma1', es2: 'ma1', b3o: 'b3i', v60: 'bfi', v26: 'v17', vfp: 'v56', v40: 'v35', v50: 'v54' };
  const BTN = new Map([...parts.values()].map(p => [p.button, p.id]));
  initCoach({
    circuit: 'Circuit 3 · Battery & pannel cooling system',
    intro: 'This circuit sends cooled distilled water round a closed loop to cool the battery pits, the battery breakers and the panels.',
    // client 10 Dec: Learning follows the same complete procedure as Training (every system, both pumps, salinometer,
    // ion exchanger, air blowing), step by step; a step is done when its valves / pumps are in the state it asks for.
    plan() {
      if (this._plan) return this._plan;
      const now = {}, steps = [];
      for (const sec of this.tour) for (const st of sec.steps) {
        if (!st.ids.length) continue;
        let chunk = [];                                      // a step that taps the same part twice (open 51, then shut it) becomes two steps
        const flush = () => { if (!chunk.length) return; const want = {}; for (const id of chunk) want[id] = now[id]; steps.push({ ids: chunk, want, after: { ...now }, text: st.text, why: st.why, part: sec.title }); chunk = []; };
        for (const id of st.ids) { if (chunk.includes(id)) flush(); now[id] = id === 'start' ? true : !now[id]; chunk.push(id); }
        flush();
      }
      return this._plan = steps;
    },
    stateOf: id => id === 'start' ? !!S.running : id === 'p1' || id === 'p2' ? !!S.on[id] : !!S.open[id],
    pos() {
      const P = this.plan(); if (!S.running) this._k = 0; let k = this._k || 0;
      while (k < P.length && P[k].ids.every(id => this.stateOf(id) === P[k].want[id])) k++;
      return this._k = k;
    },
    current() {
      guide(); const P = this.plan(), k = this.pos();
      if (k >= P.length) return { text: this.tourEnd.text, ids: [], done: true };
      const st = P[k], ids = st.ids.filter(id => this.stateOf(id) !== st.want[id]);
      return { text: 'Step ' + (k + 1) + ' of ' + P.length + ' · ' + st.text, ids, done: false, why: st.why || WHY[ids[0]] || WHY[SAME[ids[0]]] || '' };
    },
    whyNot(id) {
      const P = this.plan(), k = this.pos(), j = P.findIndex((s, i) => i > k && s.ids.includes(id));
      const t = id === 'start' ? 'Start' : parts.get(id)?.title || id, v = /^(Valve \d+|Pump [\d/]+)/.exec(t);
      const name = v ? v[1] : 'The ' + t.replace(' · ', ' ').replace(/^(III|F\/E)\b/, '$1');   // spoken short name: 'Valve 49', 'The Main motor panel inlet valve'
      return j < 0 ? 'Not that one. ' + name + ' is not needed now.' : 'Not yet. ' + name + ' comes at step ' + (j + 1) + ' of ' + P.length + '. You are on step ' + (k + 1) + '.';
    },
    // tapping a part out of order again puts it back as it was: that is a correction, not another mistake
    undid(id) { const P = this.plan(), k = this.pos(); if (k >= P.length || P[k].ids.includes(id)) return false; const before = k ? P[k - 1].after : {}; return this.stateOf(id) === !!before[id]; },
    wrong: () => warnEl.className === '' && warnEl.style.opacity === '1' ? warnEl.textContent.replace(/^⚠\s*/, '') : '',
    transientWrong: true,
    perform(id) { if (id === 'start') { if (!S.running) startBtn.click(); } else parts.get(id)?.button.click(); },
    async prepare() { resetBtn?.click(); this._k = 0; return 'I have reset the circuit: all valves are closed and the pumps are stopped.'; },
    // client: Training shows the whole circuit, not only the first panel — every system, both pumps, salinometer, ion exchange, air blowing
    tour: [
      { title: 'Pump 40/15', say: 'Pump 40/15 is the larger pump. It cools the panels, the battery breakers and the battery cells.', steps: [
        { ids: ['start'], text: 'Press Start to switch the cooling circuit on.', why: 'Nothing opens by itself. Every valve is opened by hand.' },
        { ids: ['p1'], text: 'Start pump 40/15. The water comes up to discharge valve 84 and waits there.', why: 'Only one pump runs at a time.' },
        { ids: ['v84'], text: 'Open discharge valve 84. The water goes up the supply main to valves 41 and 49.', why: WHY.v84 },
        { ids: ['v41'], text: 'Open isolating valve 41.', why: WHY.v41 },
        { ids: ['v49'], text: 'Open isolating valve 49.', why: WHY.v49 },
        { ids: ['ma1', 'ma2'], text: 'In M/R, open the main motor panel inlet and outlet valves.', why: WHY.ma1 },
        { ids: ['mb1', 'mb2'], text: 'Open the grouper switch inlet and outlet valves.', why: 'The grouper switch is cooled side by side with the main motor panel.' },
        { ids: ['ep1', 'ep2'], text: 'In E/R, open the Port panel inlet and outlet valves.', why: 'The E/R panels take heat from the generator switchboards.' },
        { ids: ['es1', 'es2'], text: 'Open the Stbd panel inlet and outlet valves.', why: 'The Port and Stbd panels are cooled side by side.' },
        { ids: ['b3i', 'b3o'], text: 'Open the III battery breaker inlet and outlet valves.', why: WHY.b3i },
        { ids: ['v17', 'v26'], text: 'Open valves 17 and 26 to cool the III battery pit.', why: WHY.v17 },
        { ids: ['bfi', 'v60'], text: 'Open the F/E battery breaker inlet valve and outlet valve 60.', why: WHY.bfi },
        { ids: ['v56', 'vfp'], text: 'Open valve 56 and the F/E pit outlet valve to cool the F/E battery pit.', why: WHY.v56 },
        { ids: ['v35', 'v40'], text: 'Open cooler valves 35 and 40. The warm return from III, E/R and M/R goes through cooler 1.', why: WHY.v35 },
        { ids: ['v54', 'v50'], text: 'Open cooler valves 54 and 50. The warm return from F/E goes through cooler 2.', why: 'Both coolers send the cooled water back to the pump suction.' },
        { ids: ['v76'], text: 'Open valve 76 so the 40 litre expansion tank can feed the pump side.', why: WHY.v76 + ' Valve 77 is used to top the tank up.' },
        { ids: [], show: 'p1', text: 'Now every part of the circuit is cooled. Blue is the cooled supply and red is the warm return.', why: 'The arrows show the direction of the flow.' }] },
      { title: 'Cooler change-over', say: 'If one cooler has to be shut for maintenance, valve 46 lets the other cooler take both returns.', steps: [
        { ids: ['v54', 'v50'], text: 'Shut cooler valves 54 and 50 to take cooler 2 out of service.', why: 'The F/E return now has no cooler of its own.' },
        { ids: ['v46'], text: 'Open cross-connection valve 46. The F/E return crosses over to cooler 1.', why: WHY.v46 },
        { ids: ['v46', 'v54', 'v50'], text: 'Shut 46, then open 54 and 50 again. Both coolers are back in service.', why: 'Valve 46 is normally kept shut.' }] },
      { title: 'Salinometer', say: 'The salinometer, CM, checks that the distilled water stays pure.', steps: [
        { ids: ['v39'], text: 'Open valve 39. Water from the pump outlet goes towards the salinometer.', why: WHY.v39 },
        { ids: ['v36', 'v91'], text: 'Open valves 36 and 91. The water passes the salinometer and returns to the pump suction.', why: 'CM shows the salinity. A rise means sea water is getting into the loop.' }] },
      { title: 'Ion exchanger', say: 'The ion-exchange filter takes the ions out of the water, so the distilled water does not conduct electricity.', steps: [
        { ids: ['v36', 'v34'], show: 'v34', text: 'Shut valve 36 and open valve 34. The water now runs through the ion-exchange filter, past the salinometer and back to the suction.', why: 'Valve 98 stays shut, so the filtered water passes the salinometer before it returns to the suction.' },
        { ids: ['v34', 'v39', 'v91'], text: 'Shut valves 34, 39 and 91 once the water is pure again.', why: 'The loop is back to normal cooling.' }] },
      { title: 'Pump 5/17', say: 'Pump 5/17 is the smaller pump. It cools the panels only, so the battery pits are shut first.', steps: [
        { ids: ['p1'], text: 'Stop pump 40/15.', why: 'Only one pump runs at a time.' },
        { ids: ['v84'], text: 'Shut discharge valve 84.', why: 'Only one pump is lined up at a time.' },
        { ids: ['v17', 'v26', 'v56', 'vfp'], text: 'Shut the battery pit valves 17, 26, 56 and the F/E pit outlet.', why: 'The battery cells need pump 40/15. With pump 5/17 only the panels and breakers are cooled.' },
        { ids: ['p2'], text: 'Start pump 5/17. The water comes up to valves 81 and 83.', why: WHY.p2 },
        { ids: ['v81', 'v83'], text: 'Open suction valve 81 and discharge valve 83. Pump 5/17 sends the water on to the panels.', why: WHY.v83 }] },
      { title: 'Air blowing', say: 'Air blowing clears a blocked line with compressed air.', steps: [
        { ids: ['p2'], text: 'Stop pump 5/17 before blowing.', why: 'The line is blown with the pump stopped.' },
        { ids: ['v53'], text: 'Open valve 53 to let compressed air into the blowing line.', why: WHY.v53 },
        { ids: ['v47'], text: 'Open valve 47. The air, shown in purple, blows into the supply main and clears the blockage.', why: WHY.v47 },
        { ids: ['v47', 'v53'], text: 'Shut 47 and 53 once the line is clear.', why: 'The blowing line is closed off again.' },
        { ids: ['v51', 'v51'], text: 'Open vent valve 51 to let the air out of the blowing line, then shut it.', why: 'This leaves no trapped air in the line.' }] },
      { title: 'Drains', say: 'Finally, the drains.', steps: [
        { ids: [], show: 'v116', text: 'Valve 116 drains the M/R return.', why: 'Valves 92 and 89 drain the ion-exchange filter line. The drains are opened only when the circuit is emptied.' }] }
    ],
    tourEnd: { text: 'You have now seen the whole cooling circuit: both pumps, every panel, both battery pits, the coolers, the salinometer, the ion exchanger and air blowing.' },
    idOf: el => el === startBtn ? 'start' : BTN.get(el) || null,
    label: id => id === 'start' ? 'Start' : parts.get(id)?.title || id,
    settle: 500
  });
}
