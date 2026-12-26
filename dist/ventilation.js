// Screen 2 — 3rd Battery Pit Ventilation. Fixed top view of the circuit from the supplied drawing, in the same style as
// the agitation screen: glass pipes with moving air, tap-to-operate valves with turning handwheels, white/red/green
// states, warnings and interlocks. Blowers 1, 2 and the galley blower are the supplied P-31 model, sitting in their
// pipelines and turned so the top view shows them exactly as in the supplied blower picture.
// Plan coordinates are the supplied drawing's (2000 × 1572, x right, y down, skew straightened); world = (x − 1000, h, y − 786).
import './offline-support.js';
import { advanceFront } from './pipe-front.js';
import {newHeater, stepHeater} from './ventilation-heater.js';
import {attachZoom} from './zoom-control.js';
let Z = { z: 1, px: 0, py: 0 };   // zoom state (zoom-control.js)
import * as T from 'three';
import {battery3D, facing, openBatteryDetail} from './battery-detail.js';
import {openBlowerDetail} from './blower-detail.js';
import {loadBlower, MAX_REV_PER_S, SPIN_UP_S, COAST_S} from './blower-model.js';
import {EST, ALARM, DANGER, ventFlows, stepPit} from './ventilation-model.js';
import {modePicker} from './mode-picker.js';
import {initCoach, demoSpeed} from './coach.js';

const host = document.querySelector('#viewport'), labelsRoot = document.querySelector('#labels'), circuit = document.querySelector('#circuit');
// The drawing is spread sideways to suit the screen it opens on (wide touchscreen: more), so the circuit fills the
// width instead of leaving empty strips. Symbols keep their true shape; only the distances between them grow.
const XS = (() => {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h || w <= 740) return 1;
  const normal = (w * .8 - 64) / h / 1.47, engine = (w - 64) / h / 1.49;
  return Math.max(1, Math.min(1.3, .35 * normal + .65 * engine));
})();
const P = (x, y, h = 0) => new T.Vector3((x - 1000) * XS, h, y - 786);
const PIPE_Y = 24, SIM_SPEED = 60;                       // 1 s on screen = 1 simulated minute for the pit hydrogen
const AIRFLOW_PLAYBACK_RATE = 0.35;
const FILL_SPEED = 520;                                  // plan units / s at which released air fills a pipe up to the next closed part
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
// Extension shown only in Modes 3 and 4 (engine room + duct under the pit): everything created while TAG = 'ext' goes
// into extGroup; TAG = 'base' marks what only the normal view shows (58's own overboard outlet).
let TAG = null, extOn = false;
const extGroup = new T.Group(), baseGroup = new T.Group(); scene.add(extGroup, baseGroup); extGroup.visible = false;
{ const add = scene.add.bind(scene); scene.add = (...o) => TAG === 'ext' ? extGroup.add(...o) : TAG === 'base' ? baseGroup.add(...o) : add(...o); }
const tagged = (t, fn) => (...a) => { const prev = TAG; TAG = t; try { return fn(...a); } finally { TAG = prev; } };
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
const floorTex = canvasTexture(512, (c, s) => { const g = c.createRadialGradient(s / 2, s * .42, 10, s / 2, s / 2, s * .72); g.addColorStop(0, '#f6f8f9'); g.addColorStop(1, '#d9e1e5'); c.fillStyle = g; c.fillRect(0, 0, s, s); });
const sprite = (tex, color, scale, opacity = 1) => { const m = new T.Sprite(new T.SpriteMaterial({ map: tex, color, transparent: true, opacity, depthWrite: false, blending: T.AdditiveBlending })); m.scale.setScalar(scale); return m; };

// ---------------------------------------------------------------- materials
const mat = {
  metal: new T.MeshStandardMaterial({ color: '#b9c2c8', metalness: .85, roughness: .32 }),
  dark: new T.MeshStandardMaterial({ color: '#2a3237', metalness: .5, roughness: .5 }),
  red: new T.MeshStandardMaterial({ color: '#c8322b', metalness: .3, roughness: .4 }),
  glass: new T.MeshPhysicalMaterial({ color: '#8fb3c6', metalness: 0, roughness: .06, transparent: true, opacity: .34, clearcoat: 1, clearcoatRoughness: .05, envMapIntensity: 1.6 }),   // writes depth: overlapping pipes show one glass surface, so joints blend
  flange: new T.MeshStandardMaterial({ color: '#9aa6ad', metalness: .8, roughness: .35 }),
  pit: new T.MeshBasicMaterial({ color: '#3b6fb5', transparent: true, opacity: .09, depthWrite: false })   // light see-through tint, as on screen 1
};

// ---------------------------------------------------------------- backdrop and battery pit
// Interactive backdrop (as on screen 1): soft sea-blue light drifting over a faint engineering grid, a ripple where the
// screen is touched and a light that follows the pointer. It tints blue while the circuit runs, green when the chosen
// mode is complete, and pulses red on an H₂ alarm or a wrong-process warning. Drawn first, filling the camera frame.
const RIPPLES = 8;
const backdrop = (() => {
  const u = { uTime: { value: 0 }, uCenter: { value: new T.Vector2() }, uHalf: { value: new T.Vector2(1, 1) }, uFlow: { value: 0 }, uOk: { value: 0 }, uVent: { value: 0 },
    uMouse: { value: new T.Vector3() }, uRip: { value: Array.from({ length: RIPPLES }, () => new T.Vector4(0, 0, -99, 0)) } };
  const m = new T.Mesh(new T.PlaneGeometry(1, 1), new T.ShaderMaterial({ uniforms: u, depthWrite: false, depthTest: false, toneMapped: false,
    vertexShader: 'varying vec2 vP;void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xz;gl_Position=projectionMatrix*viewMatrix*w;}',
    fragmentShader: `varying vec2 vP;uniform float uTime,uFlow,uOk,uVent;uniform vec2 uCenter,uHalf;uniform vec3 uMouse;uniform vec4 uRip[${RIPPLES}];
float gl(vec2 p,float s){vec2 g=abs(fract(p/s-.5)-.5)/fwidth(p/s);return 1.-min(min(g.x,g.y),1.);}
void main(){vec2 q=(vP-uCenter)/uHalf;float t=uTime,r=length(q*vec2(.85,1.));
 vec3 col=mix(vec3(.894,.925,.961),vec3(.80,.855,.918),smoothstep(.05,1.35,r));   /* Dec 2026: same floor as circuits 1 and 3 */
 vec2 a=vec2(.55*sin(t*.071),.35*cos(t*.053)),b=vec2(-.6*cos(t*.047),.4*sin(t*.061+1.3));
 col+=vec3(.012,.016,.02)*exp(-dot(q-a,q-a)*2.2)+vec3(.006,.012,.02)*exp(-dot(q-b,q-b)*2.6);
 float wave=.55+.45*sin(t*.9-r*5.);
 col=mix(col,vec3(.80,.89,.98),.14*uFlow*wave);
 float lit=0.,md=length(vP-uMouse.xy);lit+=uMouse.z*exp(-md*md/(260.*260.));col+=vec3(.06,.10,.13)*uMouse.z*exp(-md*md/(420.*420.));
 for(int i=0;i<${RIPPLES};i++){vec4 R=uRip[i];float age=t-R.z;if(age<0.||age>2.4)continue;float d=length(vP-R.xy),rad=age*520.,f=1.-age/2.4;
  float ring=exp(-pow((d-rad)/34.,2.))*f*f;col=mix(col,vec3(.38,.72,.97),ring*.45*R.w);lit+=ring*1.6+exp(-d*d/(rad*rad+1.))*f*.4;}
 col+=vec3(.03,.045,.06)*min(lit,1.);col*=1.-.10*smoothstep(.7,1.5,r);gl_FragColor=vec4(col,1.);}` }));
  m.rotation.x = -Math.PI / 2; m.position.y = -700; m.renderOrder = -10; m.frustumCulled = false; scene.add(m);
  let next = 0, hover = 0;
  const toWorld = e => { const r = host.getBoundingClientRect(); return new T.Vector3((e.clientX - r.left) / r.width * 2 - 1, -((e.clientY - r.top) / r.height * 2 - 1), 0).unproject(camera); };
  circuit.addEventListener('pointerdown', e => { const v = toWorld(e); u.uRip.value[next].set(v.x, v.z, u.uTime.value, 1); next = (next + 1) % RIPPLES; }, { capture: true, passive: true });
  circuit.addEventListener('pointermove', e => { const v = toWorld(e); u.uMouse.value.x = v.x; u.uMouse.value.y = v.z; hover = e.pointerType === 'mouse' ? 1 : 0; }, { passive: true });
  circuit.addEventListener('pointerleave', () => { hover = 0; }, { passive: true });
  return {
    fit() { const w = camera.right - camera.left, h = camera.top - camera.bottom, cx = (camera.left + camera.right) / 2, cz = -(camera.top + camera.bottom) / 2;
      m.scale.set(w * 1.02, h * 1.02, 1); m.position.x = cx; m.position.z = cz; u.uCenter.value.set(cx, cz); u.uHalf.value.set(w / 2, h / 2); },
    update(dt, run, ok, alarm) { const k = Math.min(1, dt * 2.5), ease = (o, t) => o.value += (t - o.value) * k; u.uTime.value += dt;
      ease(u.uFlow, run ? 1 : 0); ease(u.uOk, ok ? 1 : 0); ease(u.uVent, 0);   /* client: no red pulse */ u.uMouse.value.z += (hover - u.uMouse.value.z) * k; }
  };
})();
{
  const pit = new T.Mesh(new T.PlaneGeometry(1780 * XS, 370), mat.pit); pit.rotation.x = -Math.PI / 2; pit.position.copy(P(1000, 1340, -20)); scene.add(pit);
  const edge = new T.LineSegments(new T.EdgesGeometry(new T.PlaneGeometry(1780 * XS, 370)), new T.LineBasicMaterial({ color: '#1b4a8a' })); edge.rotation.x = -Math.PI / 2; edge.position.copy(P(1000, 1340, -19)); scene.add(edge);
  const dash = new T.Line(new T.BufferGeometry().setFromPoints([P(90, 1150, -18), P(1890, 1150, -18)]), new T.LineDashedMaterial({ color: '#7d94a0', dashSize: 16, gapSize: 12 })); dash.computeLineDistances(); scene.add(dash);
}
const batteries = [];
for (const x of [460, 545, 630, 715, 1265, 1350, 1435, 1520]) {                // 4 + 4 cells, as drawn
  const b = battery3D({ opaque: true, coverColor: 0xf6e9b0, edgeColor: 0xb8a05a }), sc = 34,   // client 16 Dec: light yellow shade (was the bright 6 Dec cream-yellow), top and all four sides
    q = facing(new T.Vector3(0, 0, -1), new T.Vector3(0, 1, 0));
  b.group.scale.setScalar(sc); b.group.quaternion.copy(q);
  const mid = new T.Vector3(0, b.size.H / 2 * sc, 0).applyQuaternion(q);
  b.group.position.copy(P(x, 1400, 30)).sub(mid); scene.add(b.group); b.group.updateMatrixWorld(true);
  const n = b.group.localToWorld(b.nipple.clone()); batteries.push({ b, sc, x, nip: n, up: new T.Vector3(0, 1, 0).applyQuaternion(q) });   // vent nipple on the lid
}
const haze = [588, 1392].map(x => { const s = sprite(glowTex, '#e0a21c', 1, 0); s.material.blending = T.NormalBlending; s.scale.set(520 * XS, 150, 1); s.position.copy(P(x, 1330, 80)); scene.add(s); return s; });

// ---------------------------------------------------------------- pipe network
// Each pipe runs from one node to the next in the direction air moves. Nodes are the valves, flaps, blowers, junctions,
// air sources and outlets of the drawing. Air "reaches" a pipe when everything upstream of it is open (it then fills
// the pipe and rests against the closed part at its end); it "flows" only where the model gives it a flow rate.
const AIR = { dirty: new T.Color('#2a4fc0'), clean: new T.Color('#2457d6'), room: new T.Color('#1f86d1') };   // circuit 1's air blues   // air in cool blue-greys (pit air greyer, treated air bluer), dark enough for the light backdrop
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
const FACE = { v123: 24, v122: 24, v134: 24, v109: 24, v110: 24, v114: 24, v117: 24, vin: 24, fg: 24, v58: 27, fa: 14, fb: 14, flt: 50, clr: 50, chk: 15 };
const JUNCTIONS = new Set(['J', 'H', 'S1', 'J2', 'S2', 'J3', 'T117', 'J4', 'TV', 'R0', 'MR0']);
const BLOWERS = new Set(['b1', 'b2', 'bg']);
// Joints as on screen 1: a thin steel flange ring with bolt heads at every face a pipe meets, the pipes themselves
// clear glass right through tees and bends (no metal balls or sleeves).
const steel = new T.MeshStandardMaterial({ color: '#c4cbd0', metalness: .95, roughness: .28 }), boltMat = new T.MeshStandardMaterial({ color: '#4a5156', metalness: .9, roughness: .35 });
const UP = new T.Vector3(0, 1, 0);
// every flange ring and bolt is one instance of two shared meshes (two draw calls in all), rebuilt when flanges are added
const FLANGE_RING = new T.CylinderGeometry(1.5, 1.5, .34, 32), FLANGE_BOLT = new T.CylinderGeometry(.13, .13, .62, 10), FL = { null: [[], []], ext: [[], []], base: [[], []] };
let flangeMeshes = null;
function flange(at, dir, r) {
  const q = new T.Quaternion().setFromUnitVectors(UP, dir.clone().normalize()), s = new T.Vector3(r, r, r);
  const [flangeRings, flangeBolts] = FL[TAG];
  flangeRings.push(new T.Matrix4().compose(at, q, s));
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; flangeBolts.push(new T.Matrix4().compose(at.clone().add(new T.Vector3(Math.cos(a) * r * 1.26, 0, Math.sin(a) * r * 1.26).applyQuaternion(q)), q, s)); }
  flangeMeshes = null;
}
function buildFlanges() {
  let i = 0;
  for (const [key, host] of [[null, scene], ['ext', extGroup], ['base', baseGroup]]) for (const [geo, matl, list] of [[FLANGE_RING, steel, FL[key][0]], [FLANGE_BOLT, boltMat, FL[key][1]]]) {
    const old = buildFlanges.meshes?.[i]; if (old) { old.parent?.remove(old); old.dispose(); }
    const m = new T.InstancedMesh(geo, matl, list.length); list.forEach((x, k) => m.setMatrixAt(k, x)); m.frustumCulled = false; host === scene ? Object.getPrototypeOf(scene).add.call(scene, m) : host.add(m);
    (buildFlanges.meshes ||= [])[i++] = m;
  }
  flangeMeshes = buildFlanges.meshes;
}
// shine: an additive reflection layer over the glass (as on screen 1) so the pipes keep bright highlight streaks
const shineMat = new T.MeshPhysicalMaterial({ color: '#000000', roughness: .02, metalness: 0, envMapIntensity: 1.1, transparent: true, blending: T.AdditiveBlending, depthWrite: false });
// Client, 6 Dec 2026: joints must be clean, as on screen 1. Every glass tube and joint first writes only its depth
// (after the air inside is drawn, before the glass), so where tubes, bends and joint spheres overlap only the front
// surface is coloured: one continuous glass wall, no doubled rings or seams at tees and corners.
const glassDepth = new T.MeshBasicMaterial({ colorWrite: false, depthWrite: true, transparent: true });
function depthTwin(geo, at) { const d = new T.Mesh(geo, glassDepth); d.renderOrder = 5.5; if (at) d.position.copy(at); scene.add(d); return d; }
function glassTube(geo) { depthTwin(geo); const t = new T.Mesh(geo, mat.glass); t.renderOrder = 6; scene.add(t); const sh = new T.Mesh(geo, shineMat); sh.renderOrder = 7; scene.add(sh); return t; }
const fittedJunctions = new Set();
function junction(name, at, r) { if (fittedJunctions.has(name)) return; fittedJunctions.add(name); const g = new T.SphereGeometry(r, 32, 20); depthTwin(g, at); const m = new T.Mesh(g, mat.glass); m.position.copy(at); m.renderOrder = 6; scene.add(m); const sh = new T.Mesh(g, shineMat); sh.position.copy(at); sh.renderOrder = 7; scene.add(sh); }
// shorten a plan polyline at either end so it stops at the face of the part it enters
function trimEnds(pts, a, b) {
  const q = pts.map(p => p.slice()), mv = (i, j, d) => { const [x0, y0] = q[i], [x1, y1] = q[j], L = Math.hypot((x1 - x0) * XS, y1 - y0); if (!d || !L) return; const t = Math.min(d, L - 1) / L; q[i][0] = x0 + (x1 - x0) * t; q[i][1] = y0 + (y1 - y0) * t; };
  mv(0, 1, a); mv(q.length - 1, q.length - 2, b); return q;
}
const chevronShape = new T.Shape([new T.Vector2(-9, -11), new T.Vector2(3, 0), new T.Vector2(-9, 11), new T.Vector2(-3, 0)]);
// from / to: node names; key: which flow (m³/h) it carries; air: 'dirty' (pit air with H₂), 'clean' (treated) or 'room'
const hoseMat = new T.MeshPhysicalMaterial({ color: '#efe4b8', roughness: .12, transmission: PHONE ? 0 : .35, thickness: 3, transparent: true, opacity: .85, side: T.DoubleSide });   // no transmission pass on phones   // screen 1 battery hose
function pipe(from, to, key, pts, air, { r = 13, curve = null } = {}) {
  if (!curve) pts = trimEnds(pts, FACE[from] || 0, FACE[to] || 0);
  const path = curve || roundedPath(pts), len = path.getLength();
  const geo = new T.TubeGeometry(path, Math.max(16, Math.round(len / 6)), r, 16, false);
  if (curve) { const h = new T.Mesh(geo, hoseMat); h.renderOrder = 6; scene.add(h); } else glassTube(geo);
  if (!curve && r > 9) {
    for (const [node, u, sgn] of [[from, 0, 1], [to, 1, -1]]) {
      const at = path.getPointAt(u), t = path.getTangentAt(u).multiplyScalar(sgn);   // t points from the end into the pipe
      if (BLOWERS.has(node) || (/^M[LR]\d/.test(node) && !JUNCTIONS.has(node))) continue;   // blower ports and manifold tees have their own
      if (JUNCTIONS.has(node)) { junction(node, at, r); continue; }   // tees and corners: one smooth glass passage, no flanges crowding them
      else flange(at, t, r);
    }
  }
  // air as on screen 1: a bundle of light filaments across the bore with a gentle twist; a bright head with a fading
  // tail runs along each at the pipe's flow speed, and only as far as the air has reached
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { uPhase: { value: Math.random() * 10 }, uAlpha: { value: 0 }, uReach: { value: 0 }, uCut: { value: new T.Vector2() }, uLen: { value: len }, uColor: { value: AIR[air].clone() } },
    vertexShader: 'attribute float aU;attribute float aSeed;varying float vU;varying float vS;void main(){vU=aU;vS=aSeed;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float uPhase;uniform float uAlpha;uniform float uReach;uniform float uLen;uniform vec3 uColor;varying float vU;varying float vS;uniform vec2 uCut;void main(){if(vU/uLen>uReach||vU<uCut.x||vU>uLen-uCut.y)discard;float x=fract(uPhase*(.8+.4*vS)-vU/90.+vS*7.);float head=pow(1.-x,4.);float a=uAlpha*(.3+.7*head);if(a<.01)discard;gl_FragColor=vec4(mix(uColor,uColor*.5,head*.6),a);}' });
  const streams = new T.Group(); scene.add(streams); const sPos = [], sU = [], sSeed = [];
  const pts3 = path.getSpacedPoints(Math.max(4, Math.ceil(len / 5))), K = r > 9 ? 22 : 8;   // as circuit 1 (22 trails per pipe)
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
  let chevron = null;                                                // direction arrow in the middle of the pipe
  if (len > 70) {
    chevron = new T.Mesh(new T.ShapeGeometry(chevronShape), new T.MeshBasicMaterial({ color: AIR[air], transparent: true, opacity: 0, depthWrite: false }));
    const mid = path.getPointAt(.5), t = path.getTangentAt(.5);
    chevron.rotation.order = 'YXZ'; chevron.rotation.set(-Math.PI / 2, Math.atan2(-t.z, t.x), 0); chevron.position.copy(mid).add(new T.Vector3(0, r + 4, 0)); chevron.renderOrder = 7; scene.add(chevron);
  }
  const coreMat = new T.ShaderMaterial({ transparent: true, depthWrite: false,
    uniforms: { uColor: { value: AIR[air].clone() }, uAlpha: { value: 0 }, uReach: { value: 0 }, uPhase: { value: Math.random() }, uLen: { value: len }, uCut: { value: new T.Vector2() } },
    vertexShader: 'varying float vU;void main(){vU=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader: 'uniform float uAlpha;uniform float uReach;uniform float uPhase;uniform float uLen;varying float vU;uniform vec2 uCut;void main(){if(vU>uReach||vU*uLen<uCut.x||vU*uLen>uLen-uCut.y)discard;float x=fract(vU*uLen/60.-uPhase);float band=smoothstep(.05,.2,x)*(1.-smoothstep(.32,.55,x));vec3 blue=vec3(.03,.15,.46);vec3 pulse=vec3(.3,.74,1.);gl_FragColor=vec4(mix(blue,pulse,band),uAlpha*.94);}' });
  const core = new T.Mesh(new T.TubeGeometry(path, Math.max(16, Math.round(len / 6)), r * .72, 12, false), coreMat); core.renderOrder = 3; scene.add(core); core.visible = false;   // dark-blue flow band
  // round flow body at each tee / corner, so the flow of one pipe runs into the next with no square gap
  const knees = [[from, 0], [to, 1]].filter(([n]) => !curve && r > 9 && JUNCTIONS.has(n)).map(([, end]) => {
    const k = new T.Mesh(new T.SphereGeometry(r * .72, 24, 16), new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uAlpha: { value: 0 } },
      vertexShader: 'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'uniform float uAlpha;void main(){gl_FragColor=vec4(.03,.15,.46,uAlpha*.94);}' }));
    k.position.copy(path.getPointAt(end)); k.renderOrder = 2; k.visible = false; k.userData.end = end; k.userData.dir = path.getTangentAt(end).multiplyScalar(end ? -1 : 1); k.userData.node = end ? to : from; k.userData.r = r * .72; scene.add(k); return k;
  });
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
  const p = { from, to, key, air, path, len, mat: m, streams, chevron, fill: 0, show: 0, reached: false, lut, N, bubbles, bpos, bal, bgeo, bmat, bpts, snow, spos, sal, sgeo, smat, spts, core, coreMat, knees };
  pipes.push(p); return p;
}
// Where a branch meets a straight run, its flow starts at the side of the run (no dark half-disc or square notch at the tee);
// at a corner one round body joins the two flows.
let teeArms = null;
function joinFlows() {
  if (!teeArms || teeArms.n !== pipes.length) { teeArms = new Map(); teeArms.n = pipes.length; for (const p of pipes) for (const k of p.knees) { const n = k.userData.node; (teeArms.get(n) || teeArms.set(n, []).get(n)).push({ p, k }); } }
  for (const arms of teeArms.values()) {
    const on = arms.filter(a => a.k.visible), straight = on.filter(a => on.some(b => b !== a && a.k.userData.dir.dot(b.k.userData.dir) < -.95));
    for (const a of arms) {
      const cut = straight.length && on.includes(a) && !straight.includes(a) ? a.k.userData.r : 0, c = a.k.userData.end ? 'y' : 'x';
      a.p.mat.uniforms.uCut.value[c] = cut; a.p.coreMat.uniforms.uCut.value[c] = cut;
      if (straight.length || a !== on[0]) a.k.visible = false;
    }
  }
}
function pipeUpdate(p, dt, q, color, px, now) {
  const flowing = q > 1, filling = !flowing && p.fill > 0 && p.fill < 1, target = p.fill > 0 ? (flowing || filling ? 1 : .8) : 0;     // full strength while it travels; a little softer once it waits at a closed valve
  p.show += (target - p.show) * Math.min(1, dt * 4);
  const u = p.mat.uniforms; u.uAlpha.value = p.show; u.uReach.value = p.fill; u.uColor.value.copy(color);
  u.uPhase.value += dt * (flowing ? .2 + 1 * Math.min(1.5, q / 600) : filling ? .5 : .12);
  p.streams.visible = p.show > .01;
  const cu = p.coreMat.uniforms; cu.uAlpha.value = p.show; cu.uReach.value = p.fill; cu.uColor.value.copy(color); p.core.visible = p.streams.visible;
  for (const k of p.knees) { k.visible = p.show > .01 && (k.userData.end ? p.fill > .995 : p.fill > 0); k.material.uniforms.uAlpha.value = p.show; }   // the dark-blue flow, clear on large displays
  cu.uPhase.value += dt * (flowing ? .5 + .9 * Math.min(1.5, q / 600) : filling ? .8 : .15);       // pulses travel with the flow; still when blocked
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
  if (p.chevron) { p.chevron.visible = false; p.chevron.material.color.copy(color); p.chevron.material.opacity = p.fill > .5 ? (flowing ? .55 + .4 * Math.sin(now / 200 + p.len) : .3) : 0; }
}
// plumes: where air leaves the circuit (overboard past 58, TO COMPT louvre, galley discharge) a thick blue-white snowy
// cloud pours out, narrow at the mouth, slowing and spreading as it mixes; strength follows the flow. Appearance only.
const plumes = [];
const outletFlow = f => f.m3 + f.exq;
function plume(x, y, dx, dy, key, intake = false, idle = intake) {   // idle: an intake that keeps drawing gently while shown
  const n = 560, pos = new Float32Array(n * 3), al = new Float32Array(n), sz = new Float32Array(n), geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.BufferAttribute(pos, 3).setUsage(T.DynamicDrawUsage)); geo.setAttribute('aAlpha', new T.BufferAttribute(al, 1).setUsage(T.DynamicDrawUsage)); geo.setAttribute('aSize', new T.BufferAttribute(sz, 1).setUsage(T.DynamicDrawUsage));
  const m = new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uScale: { value: 1 } },
    vertexShader: 'attribute float aAlpha;attribute float aSize;uniform float uScale;varying float vA;void main(){vA=aAlpha;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);gl_PointSize=aSize*uScale;}',
    fragmentShader: 'varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;if(d>1.)discard;float a=pow(1.-d,1.8)*vA;if(a<.004)discard;gl_FragColor=vec4(mix(vec3(.42,.58,.66),vec3(.80,.89,.93),pow(1.-d,2.)),a);}' });
  const pts = new T.Points(geo, m); pts.frustumCulled = false; pts.renderOrder = 8; scene.add(pts);
  const parts = Array.from({ length: n }, () => ({ age: Math.random(), life: 1.6 + Math.random() * 1.2, live: false }));
  const vapour = key === outletFlow;
  plumes.push({ vapour, o: P(x, y, PIPE_Y + 6), d: new T.Vector3(dx, 0, dy).normalize(), key, pos, al, sz, geo, mat: m, pts, parts, level: 0, intake, idle });
}
function plumeUpdate(pl, dt, q) {
  const tgt = q > 1 ? Math.min(1, .75 + q / 700) : 0;   // nothing is drawn in until the air really moves
  pl.level += (tgt - pl.level) * Math.min(1, dt * 2);
  pl.mat.uniforms.uScale.value = pxPerUnit * renderer.getPixelRatio(); pl.pts.visible = pl.level > .01;
  if (!pl.pts.visible) return;
  const side = new T.Vector3(-pl.d.z, 0, pl.d.x);
  for (let i = 0; i < pl.parts.length; i++) {
    const p = pl.parts[i]; p.age += dt / p.life / (pl.intake ? 2.2 : 1);   // intake drifts in slowly
    if (p.age >= 1) { p.age %= 1; p.live = Math.random() < pl.level; p.sp = .75 + Math.random() * .5; p.sw = (Math.floor(Math.random() * 5) - 2) / 2 + (Math.random() - .5) * .12; p.up = Math.random(); p.ph = Math.random() * 6.28; }   // five jets
    if (!p.live) { pl.al[i] = 0; continue; }
    const t = pl.intake ? 1 - p.age : p.age;                                  // intake: same cloud run backwards, wide and far → narrow into the mouth
    const run = (1 - Math.pow(1 - t, 1.6)) * (pl.intake ? 85 : 230) * p.sp, spread = (pl.intake ? 3 : 10) + t * (pl.intake ? 42 : 60);   // fast at the mouth, slowing as it mixes
    const q3 = pl.o.clone().addScaledVector(pl.d, run).addScaledVector(side, p.sw * spread + Math.sin(t * 5 + p.ph) * 2);
    if (pl.vapour) {
      // Broaden the exhaust into a drifting mist as it leaves the outlet.
      q3.z -= t * t * 55 + Math.sin(7 * t + p.ph) * t * 18;
      pl.sz[i] = 25 + t * 95;
      pl.al[i] = pl.level * .38 * Math.min(1, t / .08) * (1 - t) ** 1.5;
    }
    pl.pos[i * 3] = q3.x; pl.pos[i * 3 + 1] = q3.y + p.up * 10; pl.pos[i * 3 + 2] = q3.z;
    if (!pl.vapour) { pl.sz[i] = 12 + t * 30; pl.al[i] = pl.intake ? pl.level * 1 * Math.min(1, p.age / .15) * Math.min(1, t / .08) : pl.level * .95 * Math.min(1, t / .06) * Math.pow(1 - t, 1.2); }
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
  arrows.push({ m, key, g, x0: g.position.x });
}

// ---------------------------------------------------------------- parts
const parts = new Map();
function lamp(group, r, y = 2) {
  const ring = new T.Mesh(new T.RingGeometry(r - 3, r + 3, 48), new T.MeshBasicMaterial({ color: LAMP_IDLE.clone(), transparent: true, opacity: .95, depthWrite: false }));
  ring.rotation.x = -Math.PI / 2; ring.position.y = y; group.add(ring);
  const glow = sprite(glowTex, LAMP_IDLE.clone(), r * 3, .35); glow.position.y = y - 1; group.add(glow);
  return { ring, glow, color: LAMP_IDLE.clone() };
}
function addPart(id, type, x, y, title, size, extra) { const p = { id, type, x, y, title, size, tag: TAG, ...extra }; parts.set(id, p); return p; }

function valve(id, x, y, vertical, title, side = 'top') {
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y)); scene.add(g);
  const L = 44, W = 30, along = vertical ? new T.Vector3(0, 0, 1) : new T.Vector3(1, 0, 0);
  g.add(new T.Mesh(new T.BoxGeometry(vertical ? W : L, 30, vertical ? L : W), mat.metal));
  const lineM = new T.MeshBasicMaterial({ color: '#1d2327' }), dl = Math.hypot(L, W) - 4, da = Math.atan2(W, L);
  for (const sgn of [1, -1]) { const d = new T.Mesh(new T.BoxGeometry(dl, 1, 2.6), lineM); d.position.y = 15.5; d.rotation.y = (vertical ? Math.PI / 2 : 0) + sgn * da; g.add(d); }
  const out = { top: new T.Vector3(0, 0, -1), bottom: new T.Vector3(0, 0, 1), left: new T.Vector3(-1, 0, 0), right: new T.Vector3(1, 0, 0) }[side];
  const wheel = new T.Group(); wheel.position.copy(out.clone().multiplyScalar((vertical ? W : W) / 2 + 2)).setY(20); g.add(wheel);
  const arm = new T.Mesh(new T.BoxGeometry(30, 4, 5), mat.red); arm.position.x = 15; wheel.add(arm);
  const knob = new T.Mesh(new T.SphereGeometry(6, 14, 10), mat.red); knob.position.x = 31; wheel.add(knob);
  const tee = new T.Mesh(new T.BoxGeometry(3, 4, 14), mat.red); tee.position.x = 22; wheel.add(tee);
  const closed = Math.atan2(-out.z, out.x), open = Math.atan2(-along.z, along.x);
  wheel.rotation.y = closed;
  return addPart(id, 'valve', x, y, title, 64, { key: id, lamp: lamp(g, 32, -10), wheel, wheelTarget: closed, closedAngle: closed, openAngle: closed + Math.sign(Math.sin(open - closed) || 1) * Math.PI / 2 });
}
// Exhaust Klinket 58 as a gate valve: two cones meeting point to point on the pipe, a stem and a round handwheel.
// Drawing symbols: flat black line-work lying on top of the pipes, exactly as on the supplied drawing.
const INK = new T.MeshBasicMaterial({ color: '#111518' }), SYM_Y = PIPE_Y + 18;
function symLine(g, x0, y0, x1, y1, w = 4) {          // a straight stroke in plan units, relative to the group
  const L = Math.hypot(x1 - x0, y1 - y0), m = new T.Mesh(new T.PlaneGeometry(L + w, w), INK);
  m.rotation.x = -Math.PI / 2; m.rotation.z = -Math.atan2(y1 - y0, x1 - x0); m.position.set((x0 + x1) / 2, 0, (y0 + y1) / 2); m.renderOrder = 12; g.add(m); return m;
}
function symFill(g, pts, matl) {                      // filled polygon (plan points, relative)
  const sh = new T.Shape(pts.map(([x, y]) => new T.Vector2(x, -y))), m = new T.Mesh(new T.ShapeGeometry(sh), matl);
  m.rotation.x = -Math.PI / 2; m.position.y = -.5; m.renderOrder = 11; g.add(m); return m;
}
function symText(text, x, y, size = 15) {
  const c = document.createElement('canvas'), k = 8; c.width = text.length * size * k * .7 + 20; c.height = size * k * 1.3;
  const g = c.getContext('2d'); g.font = 'bold ' + size * k + 'px Arial, sans-serif'; g.fillStyle = '#111518'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, c.width / 2, c.height / 2);
  const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const m = new T.Mesh(new T.PlaneGeometry(c.width / k, c.height / k), new T.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.copy(P(x, y, SYM_Y)); m.renderOrder = 12; scene.add(m);
}
// Exhaust Klinket 58, as drawn: a gate valve (two triangles point to point, ▶◀) on the line, a stem rising from the
// centre and turning right into the handle bar. The triangles are black like the drawing before Start, then carry the
// state colour (red shut, green open) with a black outline.
const GATE_ON = new T.Color('#1f9e7a'), INK_COL = new T.Color('#111518');
function gateValve(id, x, y, title, words = ['EXHAUST', 'KLINKET'], box = false) {
  const g = new T.Group(); g.position.copy(P(x, y, SYM_Y)); scene.add(g);
  const GLASS = new T.Color('#8fb3c6'), fillMat = new T.MeshBasicMaterial({ color: GLASS.clone(), transparent: true, opacity: .42, depthWrite: false }), state = { color: LAMP_IDLE.clone() };   // clear glass like the pipes
  if (box) {                                                   // engine-room drawing symbol: flange | box with a slash | flange
    const f = symFill(g, [[-17, -13], [17, -13], [17, 13], [-17, 13]], fillMat); f.onBeforeRender = () => { fillMat.color.copy(S.running ? state.color : GLASS); fillMat.opacity = S.running ? .5 : .42; };
    symLine(g, -17, -13, 17, -13, 2.6); symLine(g, 17, -13, 17, 13, 2.6); symLine(g, 17, 13, -17, 13, 2.6); symLine(g, -17, 13, -17, -13, 2.6);
    symLine(g, -11, 11, 11, -11, 3);                                                  // the slash
    symLine(g, -25, -20, -25, 20, 4); symLine(g, 25, -20, 25, 20, 4);                 // flange bars
    return addPart(id, 'valve', x, y, title, 64, { key: id, lamp: { ring: { material: state }, glow: { material: { color: new T.Color() } }, color: LAMP_IDLE.clone(), on: GATE_ON } });
  }
  const tri = [[[-26, -17], [-26, 17], [0, 0]], [[26, -17], [26, 17], [0, 0]]], INKC = new T.Color('#161b1f');   // solid black triangles, as on the drawing
  for (const t of tri) { const f = symFill(g, t, fillMat); f.onBeforeRender = () => { fillMat.color.copy(S.running ? state.color : INKC); fillMat.opacity = S.running ? .75 : .95; }; }
  for (const t of tri) for (let i = 0; i < 3; i++) symLine(g, ...t[i], ...t[(i + 1) % 3], 2.6);
  symLine(g, 0, 0, 0, -40, 4); symLine(g, -16, -40, 34, -40, 4); symLine(g, 34, -40, 34, -66, 4);   // handle as drawn: stem up, arm out BOTH sides of the stem (short end left), then up at the right end
  // client: crossbar on the stem removed
  words.forEach((w, i) => symText(w, x + (words.length > 1 ? 96 : 8), y - 86 - (words.length - 1 - i) * 22, 15));
  return addPart(id, 'valve', x, y, title, 64, { key: id, lamp: { ring: { material: state }, glow: { material: { color: new T.Color() } }, color: LAMP_IDLE.clone(), on: GATE_ON } });
}
function flap(id, key, x, y, title) {
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y)); scene.add(g);
  g.add(new T.Mesh(new T.BoxGeometry(24, 30, 32), mat.metal));
  const blade = new T.Mesh(new T.BoxGeometry(30, 3, 4), new T.MeshBasicMaterial({ color: '#14191c' })); blade.position.y = 16; g.add(blade);
  g.add(new T.Mesh(new T.CylinderGeometry(3.5, 3.5, 3, 12), new T.MeshBasicMaterial({ color: '#ffcf5a' }))).position.y = 18;
  const stem = new T.Mesh(new T.BoxGeometry(3, 3, 18), mat.dark); stem.position.set(0, 16, -24); g.add(stem);
  const tbar = new T.Mesh(new T.BoxGeometry(16, 3, 3), mat.dark); tbar.position.set(0, 16, -33); g.add(tbar);
  blade.rotation.y = Math.PI / 2;
  return addPart(id, 'flap', x, y, title, 60, { key, lamp: lamp(g, 26, -10), blade, bladeTarget: Math.PI / 2 });
}
// Client angle (Nov 2026): side view — perforated inlet face on the left, red outlet flange on top, motor to the right
// (viewer orbit th = −π/2 + 0.2, ph = 1.36). Earlier: the blower picture's camera (1.6, 1.0, 1.15) was turned onto
// this screen's top camera, so from above each blower looks exactly like the picture: volute face with the inlet eye in
// front, motor behind on the left, red outlet flange on top. The eye sits on its suction pipe; the outlet feeds the
// discharge pipe, which leaves upward as in the drawing.
const PICTURE = (() => {
  const basis = (z, up) => { const x = new T.Vector3().crossVectors(up, z).normalize(), y = new T.Vector3().crossVectors(z, x); return new T.Matrix4().makeBasis(x, y, z); };
  const from = basis(new T.Vector3(0.1943, 0.2092, -0.9584).normalize(), new T.Vector3(0, 1, 0)), to = new T.Matrix4().makeBasis(new T.Vector3(1, 0, 0), new T.Vector3(0, 0, -1), new T.Vector3(0, 1, 0));
  return new T.Quaternion().setFromRotationMatrix(to.multiply(from.transpose()));
})();
function blower(id, x, y, width, title, connect, mirror = false) {
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y)); scene.add(g);
  const lg = new T.Group(); lg.position.set(-width * .8, 40, -width * .42); g.add(lg);
  const p = addPart(id, 'blower', x, y, title, width, { key: id, rotor: null, speed: 0, angle: 0, group: g, lamp: lamp(lg, 10, 0) });
  loadBlower().then(src => {
    const model = src.clone(true), turn = new T.Group(); turn.add(model); turn.quaternion.copy(PICTURE); g.add(turn);
    const inl = model.getObjectByName('Air_Inlet'), out = model.getObjectByName('Air_Outlet');
    const eye = inl ? inl.position.clone() : new T.Vector3(.2, .345, 0), flangeC = new T.Vector3(.09, out ? out.position.y : .722, -.265);
    turn.updateMatrixWorld(true); const box = new T.Box3().setFromObject(turn);
    turn.scale.setScalar(width / (box.max.x - box.min.x)); if (mirror) { const mw = new T.Group(); mw.scale.x = -1; g.add(mw); mw.add(turn); } turn.updateMatrixWorld(true);
    g.updateMatrixWorld(true); const e = turn.localToWorld(eye.clone()).sub(g.position); if (mirror) e.x = -e.x; turn.position.sub(e); turn.updateMatrixWorld(true);   // eye on (x, y) at pipe height
    const f = turn.localToWorld(flangeC.clone()), axis = new T.Vector3(0, 1, 0).applyQuaternion(PICTURE);
    p.rotor = model.getObjectByName('Rotor');
    const plan = v => [v.x / XS + 1000, v.z + 786, v.y];
    const top = new T.Box3().setFromObject(turn).max.y + 14;           // suction runs over the motor, then drops into the eye
    connect(plan(f), plan(f.clone().addScaledVector(axis, 28)), top);
    layout();
  }).catch(e => { console.error('Blower model failed', e); const w = document.querySelector('#vent-warning'); if (w) { w.textContent = '⚠ Blower model did not load: ' + (e?.message || e); w.className = ''; w.style.opacity = '1'; } });
  return p;
}
// H₂ burner: a steel box with a smoked-glass top, so the fire inside shows from above. A row of nozzles on the burner
// bed carries flames that flicker and grow with the burner temperature; the bed and walls glow when hot.
function burner(id, key, x, y, title) {
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y)); scene.add(g);
  const m = new T.MeshStandardMaterial({ color: '#3b4448', metalness: .5, roughness: .45, emissive: '#ff5a10', emissiveIntensity: 0 });
  const W = 110, H = 44, D = 80;
  const bed = new T.Mesh(new T.BoxGeometry(W - 8, 4, D - 8), m); bed.position.y = -H / 2 + 4; g.add(bed);                     // burner bed
  for (const [w, d, ox, oz] of [[W, 4, 0, -D / 2 + 2], [W, 4, 0, D / 2 - 2], [4, D, -W / 2 + 2, 0], [4, D, W / 2 - 2, 0]]) {      // walls
    const wall = new T.Mesh(new T.BoxGeometry(w, H, d), m); wall.position.set(ox, 0, oz); g.add(wall);
  }
  g.add(new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(W, H, D)), new T.LineBasicMaterial({ color: '#1d2327' })));
  const nozzles = [];
  for (let row = 0; row < 2; row++) for (let i = 0; i < 6; i++) {
    const nx = -W / 2 + 14 + i * (W - 28) / 5, nz = row ? 13 : -13;
    const n = new T.Mesh(new T.CylinderGeometry(2.6, 3.2, 4, 10), new T.MeshStandardMaterial({ color: '#20262a', metalness: .6, roughness: .4 })); n.position.set(nx, -H / 2 + 8, nz); g.add(n);
    const f = sprite(flameTex, '#ffffff', 1, 0); f.position.set(nx, -2, nz - 7); f.renderOrder = 8; g.add(f);
    nozzles.push({ f, x0: nx, ph: Math.random() * 6.28, sp: 9 + Math.random() * 6 });
  }
  const ember = sprite(glowTex, '#ff6a1a', 1, 0); ember.scale.set(W * 1.1, D * 1.1, 1); ember.position.y = -6; ember.renderOrder = 7; g.add(ember);
  const lid = new T.Mesh(new T.BoxGeometry(W - 6, 2, D - 6), new T.MeshPhysicalMaterial({ color: '#3a2a22', roughness: .05, transparent: true, opacity: .32, clearcoat: 1, depthWrite: false }));
  lid.position.y = H / 2 - 1; lid.renderOrder = 9; g.add(lid);                                                                   // smoked-glass top
  const glow = sprite(glowTex, '#ff8a2a', 230, 0); glow.position.y = 10; glow.renderOrder = 9; g.add(glow);
  // top face: the band colour fills the whole burner, with its name, the temperature and COOL / WARM / HOT
  const fc = document.createElement('canvas'); fc.width = 640; fc.height = 460; const ftex = new T.CanvasTexture(fc); ftex.colorSpace = T.SRGBColorSpace; ftex.anisotropy = 8;
  const face = new T.Mesh(new T.PlaneGeometry(W - 4, D - 4), new T.MeshBasicMaterial({ map: ftex, transparent: true, toneMapped: false }));
  face.rotation.x = -Math.PI / 2; face.position.y = H / 2 + 1.5; face.renderOrder = 10; g.add(face);
  const lg = new T.Group(); lg.position.set(66, 0, -46); g.add(lg);
  return addPart(id, 'burner', x, y, title, 110, { key, lamp: lamp(lg, 9, 24), mat: m, glow, nozzles, ember, face: { c: fc, tex: ftex, shown: '' }, label: title.replace('H₂ burner', 'H₂ BURNER') });
}
function diamond(x, y, kind) {
  const coil = on => canvasTexture(128, (c, s) => {          // cooler face: serpentine water coil, blue when running, grey when off
    c.fillStyle = on ? '#4e94c4' : '#b4bcc1'; c.fillRect(0, 0, s, s);
    c.strokeStyle = on ? '#e9f6ff' : '#f1f3f4'; c.lineWidth = 7; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath();
    for (let i = 0; i < 5; i++) { const yy = s * (.16 + i * .17); if (i % 2 === 0) { c.moveTo(s * .14, yy); c.lineTo(s * .86, yy); } else { c.moveTo(s * .86, yy); c.lineTo(s * .14, yy); } if (i < 4) { const nx = i % 2 === 0 ? s * .86 : s * .14; c.moveTo(nx, yy); c.lineTo(nx, yy + s * .17); } }
    c.stroke();
  });
  const top = kind === 'cool' ? coil(false) : canvasTexture(128, (c, s) => {
    c.fillStyle = '#ffffff'; c.fillRect(0, 0, s, s);
    c.fillStyle = '#1d2327'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(s * (.15 + i * .0875), s * (.15 + i * .0875), 4, 0, 7); c.fill(); }
  });
  const side = new T.MeshStandardMaterial({ color: kind === 'cool' ? '#7b868c' : '#46525a', metalness: .5, roughness: .4 }), face = new T.MeshStandardMaterial({ map: top, metalness: .3, roughness: .5 });
  const b = new T.Mesh(new T.BoxGeometry(68, 40, 68), [side, side, face, side, side, side]);
  b.rotation.y = Math.PI / 4; b.position.copy(P(x, y, PIPE_Y)); scene.add(b);
  return { side, face, texOn: kind === 'cool' ? coil(true) : null, texOff: kind === 'cool' ? top : null };
}
function louvre(x, y, dir) {
  const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y)); g.rotation.y = -{ r: 0, l: Math.PI }[dir]; scene.add(g);
  const sh = new T.Shape([new T.Vector2(-14, -30), new T.Vector2(16, -46), new T.Vector2(16, 46), new T.Vector2(-14, 30)]);
  const body = new T.Mesh(new T.ExtrudeGeometry(sh, { depth: 30, bevelEnabled: false }), mat.metal); body.rotation.x = -Math.PI / 2; body.position.y = -15; g.add(body);
  for (let i = -3; i <= 3; i++) { const s = new T.Mesh(new T.BoxGeometry(16, 3, 3), mat.dark); s.position.set(8, 16, i * 11); g.add(s); }
}
const wireMat = new T.MeshStandardMaterial({ color: '#8d989f', metalness: .7, roughness: .4 });
function wire(pts, r = 2.5) { const path = new T.CurvePath(); for (let i = 1; i < pts.length; i++) path.add(new T.LineCurve3(P(pts[i - 1][0], pts[i - 1][1], PIPE_Y - 4), P(pts[i][0], pts[i][1], PIPE_Y - 4))); scene.add(new T.Mesh(new T.TubeGeometry(path, pts.length * 4, r, 8, false), wireMat)); }
function boss(x, y) { const b = new T.Mesh(new T.CylinderGeometry(5, 5, 8, 14), steel); b.position.copy(P(x, y, PIPE_Y + 14)); scene.add(b); }
function probe(x, y) { boss(x, y); const m = new T.Mesh(new T.CylinderGeometry(6, 6, 10, 14), mat.metal); m.position.copy(P(x, y, PIPE_Y + 14)); scene.add(m); const t = new T.Mesh(new T.SphereGeometry(7, 14, 10), mat.dark); t.position.copy(P(x, y - 14, PIPE_Y + 18)); scene.add(t); wire([[x, y], [x, y - 14]], 2); }
function pitMouth(x, y, dir) {             // flared open pipe end standing in the pit air (no connection to any cell)
  const g = new T.Group(); g.position.copy(P(x, y + 18, PIPE_Y)); scene.add(g);
  const bell = new T.Mesh(new T.CylinderGeometry(16, 30, 26, 32, 1, true), mat.glass); bell.rotation.x = Math.PI / 2; bell.renderOrder = 6; g.add(bell);
  const rim = new T.Mesh(new T.TorusGeometry(30, 2.4, 8, 32), steel); rim.position.z = 13; g.add(rim);
  const grid = new T.Mesh(new T.CircleGeometry(28, 32), new T.MeshBasicMaterial({ color: '#5d6b72', transparent: true, opacity: .35 })); grid.position.z = 12; g.add(grid);
}
function openEnd(x, y, rot) { const g = new T.Group(); g.position.copy(P(x, y, PIPE_Y)); g.rotation.y = rot; scene.add(g); const c = new T.Mesh(new T.CylinderGeometry(4, 4, 40, 10), mat.metal); c.rotation.x = Math.PI / 2; g.add(c); }
function checkValve(x, y) { const sh = new T.Shape([new T.Vector2(-14, -14), new T.Vector2(14, -14), new T.Vector2(0, 12)]); const m = new T.Mesh(new T.ShapeGeometry(sh), mat.dark); m.rotation.x = -Math.PI / 2; m.position.copy(P(x, y, PIPE_Y + 16)); scene.add(m); const b = new T.Mesh(new T.CylinderGeometry(16, 16, 26, 20), mat.metal); b.rotation.z = Math.PI / 2; b.position.copy(P(x, y, PIPE_Y)); scene.add(b); }
// small round dial on a canvas (thermometers, V meter); redrawn only when the value changes
function dial(x, y, kind = 'arrow') {
  const c = document.createElement('canvas'); c.width = c.height = 256; const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = renderer.capabilities.getMaxAnisotropy();
  const top = new T.MeshBasicMaterial({ map: tex }), side = new T.MeshStandardMaterial({ color: '#c9d2d7', metalness: .7, roughness: .3 });
  const m = new T.Mesh(new T.CylinderGeometry(20, 20, 8, 32), [side, top, side]); m.position.copy(P(x, y, PIPE_Y)); scene.add(m);
  let shown = null;
  return v => {
    const r = Math.round(v); if (r === shown) return; shown = r; const g = c.getContext('2d');
    g.fillStyle = '#ffffff'; g.beginPath(); g.arc(128, 128, 120, 0, 7); g.fill(); g.strokeStyle = '#1d2327'; g.lineWidth = 16; g.stroke();
    g.fillStyle = g.strokeStyle = '#1d2327';
    if (kind === 'V') {
      // The cylinder cap rotates the texture by a quarter turn.
      g.save(); g.translate(128, 128); g.rotate(-Math.PI / 2);
      g.font = 'bold 150px Georgia, serif';
      g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(kind, 0, 10); g.restore();
    }
    else {                                                                            // ↗ arrow across the face, swinging with temperature
      const a = -Math.PI * (.85 - .7 * Math.min(1, Math.max(0, (v - 20) / 200))), dx = Math.cos(a), dy = Math.sin(a);
      const x0 = 128 - dx * 72, y0 = 128 - dy * 72, x1 = 128 + dx * 78, y1 = 128 + dy * 78;
      g.lineWidth = 12; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1 - dx * 20, y1 - dy * 20); g.stroke();
      g.beginPath(); g.moveTo(x1, y1); g.lineTo(x1 - dx * 40 - dy * 22, y1 - dy * 40 + dx * 22); g.lineTo(x1 - dx * 40 + dy * 22, y1 - dy * 40 - dx * 22); g.closePath(); g.fill();
    }
    tex.needsUpdate = true;
  };
}

// ---- layout: positions and connections taken from the supplied drawing
// pit air → riser → junction J → 123 → 58 → overboard; J → header → 122 / 134
// every cell is piped: the left cells' vents feed a collecting manifold into the riser; the inlet line feeds a
// distribution manifold with a drop to each right-hand cell
const MAN_Y = 1288, left = batteries.filter(c => c.x < 1000).sort((a, b) => b.x - a.x), right = batteries.filter(c => c.x > 1000).sort((a, b) => b.x - a.x);
// each cell joins its manifold with a clear hose to the vent nipple, as the batteries do on screen 1
// as on screen 1, each cell's hose leaves its tee beside the cell and curves down onto the vent nipple
const teeX = c => c.nip.x / XS + 1000 - 46;
const hose = c => {
  const N = c.nip, nx = N.x / XS + 1000, ny = N.z + 786, tx = teeX(c), h = PIPE_Y;
  return [P(tx, MAN_Y, h), P(tx - 3, MAN_Y + 26, h + 18), P(tx + 6, ny - 8, h + 26), P(nx - 20, ny + 2, N.y + 20), P(nx - 7, ny, N.y + 7), N.clone()];
};
// Client: the batteries in the pit are NOT connected to the circuit. Pit air is drawn from an open intake in the pit
// (riser at x 270) and fresh / returned air is discharged into the pit through an open outlet (x 1640).
pipe('pitOut', 'J', f => f.out + outletFlow(f), [[270, 1300], [270, 1095]], 'dirty');
pitMouth(270, 1300, 'in'); 
pipe('J', 'v123', f => f.draught + outletFlow(f), [[270, 1095], [270, 1000]], 'dirty');
pipe('v123', 'TV', f => f.draught + outletFlow(f), [[270, 1000], [270, 360]], 'dirty');
pipe('TV', 'v58', f => f.draught + outletFlow(f), [[270, 360], [196, 360]], 'dirty');
pipe('vent', 'TV', 'draught', [[300, 320], [300, 360], [270, 360]], 'room');   // open vent head joining the exhaust
{ const g = new T.Group(); g.position.copy(P(300, 312, PIPE_Y + 18)); scene.add(g); symLine(g, -22, 0, 22, 0, 6); }   // ⊤ cap on the vent end, as drawn
pipe('J', 'H', 'header', [[270, 1095], [385, 1095]], 'dirty');
pipe('H', 'v122', 'qm', [[385, 1095], [385, 1000]], 'dirty');
pipe('H', 'v134', 'qgPit', [[385, 1095], [520, 1095], [520, 990]], 'dirty');
// treatment: 122 → 101 → filter → flaps 103 → H₂ burners → TC → cooler → TC → split to 109 / 110
pipe('v122', 'flt', 'qm', [[385, 1000], [385, 760]], 'dirty');
pipe('flt', 'S1', 'qm', [[385, 760], [385, 585]], 'dirty');
pipe('S1', 'fa', 'qa', [[385, 585], [385, 440], [490, 440]], 'dirty');
pipe('S1', 'fb', 'qb', [[385, 585], [490, 585]], 'dirty');
const HB = 56 / XS;   // client, 26 Dec 2026: "see the space and connection" - the burner's pipes end on its box, at every screen width
pipe('fa', 'h1', 'qa', [[490, 440], [640 - HB, 440]], 'dirty');
pipe('fb', 'h2', 'qb', [[490, 585], [650 - HB, 585]], 'dirty');
pipe('h1', 'J2', 'qa', [[640 + HB, 440], [790, 440], [790, 512]], 'clean');
pipe('h2', 'J2', 'qb', [[650 + HB, 585], [790, 585], [790, 512]], 'clean');
pipe('J2', 'clr', 'qm', [[790, 512], [910, 512]], 'clean');
pipe('clr', 'S2', 'qm', [[910, 512], [1035, 512]], 'clean');
pipe('S2', 'v109', 'q1', [[1035, 512], [1035, 420], [1140, 420]], 'clean');
pipe('S2', 'v110', 'q2', [[1035, 512], [1035, 665], [1150, 665]], 'clean');
// blower outlets → common line → 114 (compartment) and 117 (return to the pit through the non-return valve)
pipe('J3', 'T117', 'qm', [[1445, 450], [1545, 450]], 'clean');
pipe('T117', 'v114', 'toCompt', [[1545, 450], [1580, 450]], 'clean');
pipe('v114', 'compartment', 'toCompt', [[1580, 450], [1625, 450]], 'clean');
pipe('T117', 'v117', 'recirc', [[1545, 450], [1545, 960]], 'clean');
pipe('v117', 'chk', 'recirc', [[1545, 960], [1545, 1020], [1595, 1020]], 'clean');
pipe('chk', 'J4', 'recirc', [[1595, 1020], [1640, 1020]], 'clean');
// fresh compartment air → inlet valve → pit
pipe('compt', 'vin', 'inlet', [[1675, 790], [1640, 790], [1640, 950]], 'room');
pipe('vin', 'J4', 'inlet', [[1640, 950], [1640, 1020]], 'room');
pipe('J4', 'pitIn', 'pitIn', [[1640, 1020], [1640, 1300]], 'room');
pitMouth(1640, 1300, 'out');
// galley: compartment → galley flap (the 134 and blower pipes are added once the blower model is placed)
pipe('compt', 'fg', 'qgRoom', [[625, 750], [560, 750], [560, 825]], 'room');

valve('v123', 270, 1000, true, 'Valve 123', 'left');
gateValve('v58', 196, 360, 'Exhaust Klinket 58');                              // client v2: outside the engine-room box
valve('v122', 385, 1000, true, 'Valve 122', 'right');
valve('v109', 1140, 420, false, 'Valve 109');
valve('v110', 1150, 665, false, 'Valve 110');
valve('v114', 1580, 450, false, 'Valve 114');
valve('v117', 1545, 960, true, 'Valve 117', 'left');
valve('vin', 1640, 950, true, 'Valve 118 (inlet from outside)', 'right');
valve('v134', 520, 990, true, 'Valve 134', 'right');
flap('fa', 'a', 490, 440, 'Flap 103 (burner 1)');
flap('fb', 'b', 490, 585, 'Flap 103 (burner 2)');
Object.assign(valve('fg', 560, 825, true, 'Galley flap', 'right'), { type: 'flap', key: 'g' });   // drawn as a valve
burner('h1', 'a', 640, 440, 'H₂ burner 1');
burner('h2', 'b', 650, 585, 'H₂ burner 2');
// blowers: suction pipe into the eye, discharge from the red outlet up to the common line (drawing: outlets up, then right)
// blowers: suction pipe into the eye, discharge from the red outlet up to the common line (drawing: outlets up, then right)
const suction = (x0, y, x1, h) => [[x0, y], [x0 + 45, y], [x0 + 70, y, h], [x1, y, h], [x1, y, PIPE_Y]];
// the glass suction pipe disappears over the cream blower body, so its run over the motor and down into the inlet eye
// is a solid duct, ending in a collar at the eye — the connection reads clearly from above
// blower inlet: the suction pipe runs over the motor and drops into the inlet eye, flanged onto the eye
function inletDuct(pts) {
  const path = roundedPath(pts.slice(1)); glassTube(new T.TubeGeometry(path, 48, 12, 16, false));
  const [x, y] = pts[pts.length - 1]; flange(P(x, y, PIPE_Y + 3), new T.Vector3(0, 1, 0), 12);
}
blower('b1', 1300, 420, 140, 'Blower 1', ([fx, fy, fh], [ax, ay, ah], h) => {
  pipe('v109', 'b1', 'q1', [[1140, 420], [1300, 420]], 'clean'); flange(P(1298, 420, PIPE_Y), new T.Vector3(1, 0, 0), 13);
  pipe('b1', 'J3', 'q1', [[fx, fy, fh], [ax, ay, ah], [1445, ay, ah], [1445, 450]], 'clean');   // as drawn: out of the top, straight right, down to the common line
});
blower('b2', 1300, 665, 140, 'Blower 2', ([fx, fy, fh], [ax, ay, ah], h) => {
  pipe('v110', 'b2', 'q2', [[1150, 665], [1300, 665]], 'clean'); flange(P(1298, 665, PIPE_Y), new T.Vector3(1, 0, 0), 13);
  pipe('b2', 'J3', 'q2', [[fx, fy, fh], [ax, ay, ah], [1445, ay, ah], [1445, 450]], 'clean');   // out of the top, straight right, up to the common line
});
blower('bg', 650, 880, 122, 'Galley blower', ([fx, fy, fh], [ax, ay, ah], h) => {
  pipe('v134', 'bg', 'qgPit', [[520, 990], [520, 880], [650, 880]], 'dirty'); flange(P(648, 880, PIPE_Y), new T.Vector3(1, 0, 0), 13);
  pipe('fg', 'bg', 'qgRoom', [[560, 825], [560, 880]], 'room');
  junction('GJ', P(560, 880, PIPE_Y), 13);                                        // tee where the galley flap line joins the suction
  pipe('bg', 'galley', 'qg', [[fx, fy, fh], [ax, ay, ah], [780, ay, ah]], 'dirty');   // straight right to the galley
  plume(782, ay, 1, 0, 'qg');
  arrow(830, ay, 'r', 'dirty', 'qg', 2, 26);
});
const filterBox = diamond(385, 760, 'filter'); const cooler = diamond(910, 512, 'cool');
// Cooler water lines (WATER IN / WATER OUT): grey while the cooler is off, blue with water running when it is on.
const coolWater = new T.MeshStandardMaterial({ color: '#8f999f', metalness: .4, roughness: .45 });
{ const tube = pts => { const path = new T.CurvePath(); for (let i = 1; i < pts.length; i++) path.add(new T.LineCurve3(P(pts[i - 1][0], pts[i - 1][1], PIPE_Y - 2), P(pts[i][0], pts[i][1], PIPE_Y - 2))); scene.add(new T.Mesh(new T.TubeGeometry(path, pts.length * 4, 4.5, 8, false), coolWater)); };
  tube([[890, 528], [890, 610]]); tube([[930, 528], [930, 600]]);
  const inEnd = new T.Mesh(new T.SphereGeometry(9, 16, 12), coolWater); inEnd.position.copy(P(890, 612, PIPE_Y - 2)); scene.add(inEnd);
  const arrow = new T.Mesh(new T.ConeGeometry(10, 18, 3), coolWater); arrow.position.copy(P(930, 612, PIPE_Y - 2)); arrow.rotation.x = Math.PI / 2; scene.add(arrow);
  symText('WATER IN', 852, 640, 11); symText('WATER OUT', 976, 640, 11); }
const COOL_ON = new T.Color('#2a95cf'), COOL_OFF = new T.Color('#8f999f'), COOL_SIDE_ON = new T.Color('#2f6f9e'), COOL_SIDE_OFF = new T.Color('#7b868c');
let coolerOn = null;
function coolerLook(on) {
  if (on === coolerOn) return; coolerOn = on;
  cooler.face.map = on ? cooler.texOn : cooler.texOff; cooler.face.needsUpdate = true;
  cooler.side.color.copy(on ? COOL_SIDE_ON : COOL_SIDE_OFF); coolWater.color.copy(on ? COOL_ON : COOL_OFF);
  coolWater.emissive.set(on ? '#0d4d73' : '#000000'); coolWater.emissiveIntensity = on ? .5 : 0;
}
const FILTER_IDLE = new T.Color('#8e9ca3'), filterCol = FILTER_IDLE.clone();
{ // 101 · H₂ sensor, as drawn ( -ᑕ‖—| ): short tail, a cup open to the right, a double bar, then the line into the pipe
  const g = new T.Group(); g.position.copy(P(372, 890, SYM_Y)); g.position.x -= 372; scene.add(g);
  symLine(g, 318, 0, 328, 0, 3.5);                                   // tail
  symLine(g, 330, -11, 330, 11, 3.5); symLine(g, 330, -11, 342, -11, 3.5); symLine(g, 330, 11, 342, 11, 3.5);   // ᑕ
  symLine(g, 347, -13, 347, 13, 3.5); symLine(g, 352, -13, 352, 13, 3.5);                                      // ‖
  symLine(g, 352, 0, 372, 0, 3.5);                                   // into the pipe
}
// Burner temperature gauges (client): a 0–150 °C dial with the blue / orange / red bands, a needle that sweeps to the
// burner temperature and a live °C readout. Left = burner 1, right = burner 2. Drawn on a flat face so it reads upright.
function tempGauge(x, y, tag) {
  const c = document.createElement('canvas'); c.width = c.height = 512; const tex = new T.CanvasTexture(c); tex.colorSpace = T.SRGBColorSpace; tex.anisotropy = 8;
  const R = 29, rim = new T.Mesh(new T.CylinderGeometry(R + 3, R + 3, 8, 40), new T.MeshStandardMaterial({ color: '#c9d2d7', metalness: .75, roughness: .3 }));
  rim.position.copy(P(x, y, PIPE_Y)); scene.add(rim);
  const face = new T.Mesh(new T.CircleGeometry(R, 48), new T.MeshBasicMaterial({ map: tex, toneMapped: false }));
  face.rotation.x = -Math.PI / 2; face.position.copy(P(x, y, PIPE_Y + 4.2)); face.renderOrder = 3; scene.add(face);
  let shown = -1;
  const A = v => (-225 + Math.min(150, Math.max(0, v)) / 150 * 270) * Math.PI / 180;   // 0 °C bottom-left → 150 °C bottom-right
  return cur => {
    const key = cur; if (key === shown) return; shown = key;
    const g = c.getContext('2d'), m = 256; g.clearRect(0, 0, 512, 512);
    g.fillStyle = '#fbfcfd'; g.beginPath(); g.arc(m, m, 250, 0, 7); g.fill(); g.lineWidth = 12; g.strokeStyle = '#26323a'; g.stroke();
    for (const [a, b, col] of [[0, 40, '#2f7fd0'], [40, 70, '#f08a24'], [70, 150, '#d8322b']]) { g.beginPath(); g.arc(m, m, 205, A(a), A(b)); g.lineWidth = 26; g.strokeStyle = col; g.stroke(); }
    g.strokeStyle = '#26323a'; g.fillStyle = '#26323a'; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let v = 0; v <= 150; v += 10) { const a = A(v), big = v % 50 === 0, r1 = big ? 165 : 180; g.lineWidth = big ? 7 : 4; g.beginPath(); g.moveTo(m + 218 * Math.cos(a), m + 218 * Math.sin(a)); g.lineTo(m + r1 * Math.cos(a), m + r1 * Math.sin(a)); g.stroke(); if (big) { g.font = 'bold 38px Arial'; g.fillText(v, m + 132 * Math.cos(a), m + 132 * Math.sin(a)); } }
    const col = cur < 40 ? '#2f7fd0' : cur <= 70 ? '#e07b14' : '#d8322b';
    g.font = 'bold 40px Arial'; g.fillStyle = '#4a5a64'; g.fillText(tag, m, m - 70);
    g.font = 'bold 66px Arial'; g.fillStyle = col; g.fillText(Math.round(cur) + '°C', m, m + 118);
    const a = A(cur); g.strokeStyle = '#c8261c'; g.lineWidth = 12; g.lineCap = 'round'; g.beginPath(); g.moveTo(m - 40 * Math.cos(a), m - 40 * Math.sin(a)); g.lineTo(m + 190 * Math.cos(a), m + 190 * Math.sin(a)); g.stroke();
    g.fillStyle = '#26323a'; g.beginPath(); g.arc(m, m, 22, 0, 7); g.fill();
    tex.needsUpdate = true;
  };
}
const thermo = [tempGauge(632, 690, 'B1'), tempGauge(694, 690, 'B2')];                // burner 1 / burner 2 temperature
wire([[580, 585], [580, 690], [612, 690]]); wire([[652, 690], [674, 690]]); wire([[714, 690], [745, 690], [745, 585]]);
wire([[845, 512], [845, 345], [877, 345]]); wire([[917, 345], [950, 345], [950, 512]]);   // V meter across the cooler
const vDial = dial(897, 345, 'V');
// Instrument line from the pressure card to the pit boundary.
wire([[1000, 1108], [1000, 1155]]);
boss(1000, 1155);
[[580, 585], [745, 585], [845, 512], [950, 512]].forEach(([x, y]) => boss(x, y));
probe(755, 440); probe(770, 585); probe(990, 512);                               // thermocouples (TC)
checkValve(1595, 1020);
// small fittings on the lines, as drawn: ╤ test points, the joint / nipple / flexible joint on the 122 line, ▲ on the riser
function testPoint(x, y) { const g = new T.Group(); g.position.copy(P(x, y - 22, PIPE_Y + 10)); scene.add(g); g.add(new T.Mesh(new T.BoxGeometry(2.5, 3, 12), mat.dark)); for (const z of [-6, -11]) { const b = new T.Mesh(new T.BoxGeometry(14, 3, 2.5), mat.dark); b.position.z = z; g.add(b); } }
[[445, 440], [455, 585], [728, 440], [740, 585], [1468, 450], [1498, 450], [1563, 450]].forEach(([x, y]) => testPoint(x, y));
for (const o of [-5, 5]) { const d = new T.Mesh(new T.CylinderGeometry(17, 17, 3, 20), mat.dark); d.rotation.x = Math.PI / 2; d.position.copy(P(385, 1060 + o, PIPE_Y)); scene.add(d); }   // ⊣⊢
{ const g = new T.Group(); g.position.copy(P(385, 950, PIPE_Y)); scene.add(g); const st = new T.Mesh(new T.BoxGeometry(18, 3, 2.5), mat.dark); st.position.x = -22; g.add(st); const cb = new T.Mesh(new T.BoxGeometry(2.5, 3, 10), mat.dark); cb.position.x = -31; g.add(cb); }   // ⊢
for (const o of [-6, 0, 6]) { const r = new T.Mesh(new T.TorusGeometry(15, 2, 8, 24), mat.dark); r.position.copy(P(385, 842 + o, PIPE_Y)); scene.add(r); }   // {⊢
{ const t = new T.Mesh(new T.ShapeGeometry(new T.Shape([new T.Vector2(-13, -10), new T.Vector2(13, -10), new T.Vector2(0, 14)])), new T.MeshBasicMaterial({ color: '#5d6b72' })); t.rotation.x = -Math.PI / 2; t.position.copy(P(270, 630, PIPE_Y + 18)); scene.add(t); }   // ▲
louvre(1645, 450, 'r'); louvre(1690, 790, 'l');
plume(1665, 450, 1, 0, 'toCompt');
arrow(1720, 450, 'r', 'clean', 'toCompt'); arrow(1765, 790, 'l', 'room', 'inlet');
plume(1712, 790, 1, 0, 'inlet', true, false);                              // client v2: air being taken in at 118 (only while it flows)
arrow(680, 750, 'l', 'room', 'qgRoom', 1); arrow(365, 345, 'l', 'room', 'draught', 1);
arrow(360, 1345, 'l', 'dirty', 'out', 2, 40); arrow(1600, 1285, 'l', 'room', 'pitIn', 2, 40);

TAG = 'ext';
// ---- below the battery pit (client sketch + drawing): Air Induction Unit → cooler 806 4C → duct along the bottom.
// M/R valve at the left end, through the engine room (E/R) to the Klinket, under the pit with three outlets up into
// the pit (↑), and the E/R valve at the right end. Air in this line comes with Modes 3 / 4.
const DUCT_Y = 20, AIU_X = -32, AIU_Y = 218, CLR_X = 53, CLR_Y = 105, KL_X = 535;
for (const n of ['J5', 'D1', 'D2', 'D3']) JUNCTIONS.add(n);
Object.assign(FACE, { vmr: 24, ver: 24, kl: 27, aclr: 50 });
pipe('J5', 'vmr', 'aiuQ', [[CLR_X, DUCT_Y], [-440, DUCT_Y]], 'room');   // client v2: M/R sits outside the engine-room box
pipe('aclr', 'J5', 'aiuQ', [[CLR_X, CLR_Y], [CLR_X, DUCT_Y]], 'room');
pipe('J5', 'kl', 'aiuQ', [[CLR_X, DUCT_Y], [KL_X, DUCT_Y]], 'room');
pipe('kl', 'D1', 'aiuQ', [[KL_X, DUCT_Y], [620, DUCT_Y]], 'room');
pipe('D1', 'D2', 'aiuQ', [[620, DUCT_Y], [1000, DUCT_Y]], 'room');
pipe('D2', 'D3', 'aiuQ', [[1000, DUCT_Y], [1380, DUCT_Y]], 'room');
pipe('D3', 'ver', 'aiuQ', [[1380, DUCT_Y], [1880, DUCT_Y]], 'room');
for (const [i, x] of [[1, 620], [2, 1000], [3, 1380]]) {
  pipe('D' + i, 'pitUp' + i, 'aiuQ', [[x, DUCT_Y], [x, DUCT_Y + 52]], 'room');
  const g = new T.Group(); g.position.copy(P(x, DUCT_Y - 42, SYM_Y)); g.rotation.y = Math.PI; scene.add(g);    // ↑ client: marked under the duct, not on the pit outlet
  symLine(g, 0, 18, 0, -14, 4); symLine(g, 0, -16, -9, -4, 4); symLine(g, 0, -16, 9, -4, 4);
}
valve('vmr', -440, DUCT_Y, false, 'M/R valve', 'top');
valve('ver', 1880, DUCT_Y, false, 'E/R valve', 'top');
gateValve('kl', KL_X, DUCT_Y, 'Klinket', ['KLINKET']);
diamond(CLR_X, CLR_Y, 'cool');
blower('aiu', AIU_X, AIU_Y, 122, 'Air Induction Unit blower', tagged('ext', ([fx, fy, fh], [ax, ay, ah]) => {
  pipe('aiu', 'aclr', 'aiuQ', [[fx, fy, fh], [ax, ay, ah], [CLR_X, ay, ah], [CLR_X, CLR_Y]], 'room');
  arrow(AIU_X - 55, AIU_Y, 'r', 'room', 'aiuQ', 1); arrows[arrows.length - 1].glide = true;   // air drawn in from outside (glides into the inlet)
}));
symText('M/R', -440, DUCT_Y + 44, 17); symText('E/R', 120, DUCT_Y - 40, 17); symText('E/R', 1880, DUCT_Y + 44, 17);
symText('ENGINE ROOM', 85, 1100, 18); symText('AIR INDUCTION UNIT', AIU_X - 106, AIU_Y - 73, 15); symText('COOLER 806 4C', CLR_X - 120, CLR_Y, 15);
plume(AIU_X + 12, AIU_Y, -1, 0, 'aiuQ', true, false);   // client: draws air only while the AIU blower runs                                    // mouth on the inlet face (eye at x -150)                                    // client: air being drawn into the AIU blower (Mode 4)
TAG = null; symText('BATTERY PIT', 1000, 1180, 18); symText('III rd COMPARTMENT', 1000, 1500, 14);

TAG = 'ext';
// ---- engine room (original drawing): the exhaust line carries on LEFT from Klinket 58.
// 58 → K1 (128 drops to the standard blower) → valve → Exhaust Blower → valve → X → up and out overboard (⇐).
// X → 125 → lower line: 124 (left end) · 126 (cracked) · Standard Blower 127 blowing left; 127 draws from the right,
// from 128 and from the CO₂ air purification unit through 129. Mode 3: pit → 123 → 58 → 128 → 127 → 125 → overboard.
for (const n of ['K1', 'K2', 'XJ', 'LJ', 'T6']) JUNCTIONS.add(n);
Object.assign(FACE, { v124: 24, v125: 24, v126: 20, v128: 24, v129: 24, vexA: 24, vexB: 24 });
const TOP = 360, OUT_Y = 250, LOW = 620, SUC = 880, V128_Y = 700;   // client 9 Dec: lower section spread out (was LOW 600 / SUC 700, too tight)
pipe('v58', 'K1', f => f.m3 + f.exq, [[196, TOP], [40, TOP]], 'dirty');
pipe('K1', 'vexA', 'exq', [[40, TOP], [-20, TOP]], 'dirty');
pipe('vexA', 'exb', 'exq', [[-20, TOP], [-110, TOP]], 'dirty');
pipe('vexB', 'XJ', 'exq', [[-205, OUT_Y], [-260, OUT_Y]], 'dirty');
pipe('XJ', 'out3', outletFlow, [[-260, OUT_Y], [-260, 185], [-320, 185]], 'dirty');   // overboard
pipe('K1', 'v128', 'm3', [[40, TOP], [40, V128_Y]], 'dirty');
pipe('v128', 'K2', 'm3', [[40, V128_Y], [40, SUC]], 'dirty');
pipe('co2', 'v129', 'co2', [[184, SUC], [120, SUC]], 'room');   // ends just inside the engine-room box line
pipe('v129', 'K2', 'co2', [[120, SUC], [40, SUC]], 'room');
pipe('K2', 'std', f => f.m3 + f.co2, [[40, SUC], [-60, SUC]], 'dirty');
pipe('T6', 'LJ', 'm3', [[-160, LOW], [-260, LOW]], 'dirty');
pipe('T6', 'v126', 'ex', [[-160, LOW], [-160, LOW + 95]], 'dirty');                                // cracked vent, 50 L/min
pipe('LJ', 'v124', 'none', [[-260, LOW], [-325, LOW]], 'dirty');
pipe('LJ', 'v125', 'm3', [[-260, LOW], [-260, 430]], 'dirty');
pipe('v125', 'XJ', 'm3', [[-260, 430], [-260, OUT_Y]], 'dirty');
valve('vexA', -20, TOP, false, 'Exhaust blower inlet valve', 'bottom');   // client: same valve style as 126
valve('vexB', -205, OUT_Y, false, 'Exhaust blower outlet valve', 'top');
valve('v129', 120, SUC, false, 'Valve 129 (CO₂ unit)', 'top');
valve('v128', 40, V128_Y, true, 'Valve 128', 'right');
valve('v125', -260, 430, true, 'Valve 125', 'left');
valve('v124', -325, LOW, false, 'Valve 124', 'top');
valve('v126', -160, LOW + 95, true, 'Valve 126', 'right');
blower('exb', -110, TOP, 140, 'Exhaust Blower', tagged('ext', ([fx, fy, fh], [ax, ay, ah]) => {
  pipe('exb', 'vexB', 'exq', [[fx, fy, fh], [fx, OUT_Y, ah], [-205, OUT_Y]], 'dirty');
}), true);
blower('std', -60, SUC, 140, 'Standard Blower 127', tagged('ext', ([fx, fy, fh], [ax, ay, ah]) => {
  pipe('std', 'T6', 'm3', [[fx, fy, fh], [fx, LOW, ah], [-160, LOW]], 'dirty');
}), true);;
plume(-322, 185, -1, -.18, outletFlow); arrow(-345, 185, 'l', 'dirty', outletFlow, 1); arrow(235, SUC, 'l', 'room', 'co2', 1);
{ const g = new T.Group(); g.position.copy(P(-260, 215, SYM_Y)); scene.add(g); symLine(g, 0, 12, 0, -14, 3.5); symLine(g, 0, -16, -8, -5, 3.5); symLine(g, 0, -16, 8, -5, 3.5); }   // ↑ on the outlet
symText('FROM CARBON', 118, 760, 12); symText('DIOXIDE AIR', 118, 776, 12); symText('PURIFICATION UNIT', 118, 792, 12);   // clear of the 123 tag
{ // Keep the induction assembly and exhaust equipment inside the engine room.
  const pts = [P(-370, 52, 2), P(192, 52, 2), P(192, 1130, 2), P(-370, 1130, 2), P(-370, 52, 2)];
  const l = new T.Line(new T.BufferGeometry().setFromPoints(pts), new T.LineDashedMaterial({ color: '#1d2327', dashSize: 14, gapSize: 9 })); l.computeLineDistances(); scene.add(l); }
TAG = 'base';                                            // normal view: 58 vents straight overboard, as before
pipe('v58', 'overboard', 'draught', [[196, 360], [60, 360]], 'dirty'); plume(60, 360, -1, 0, 'draught'); arrow(30, 360, 'l', 'dirty', 'draught', 1);
TAG = null;

// ---------------------------------------------------------------- state
const initial = () => ({
  running: false,
  open: { v58: false, v123: false, v122: false, v134: false, v109: false, v110: false, v114: false, v117: false, vin: false, vmr: false, ver: false, kl: false, v124: false, v125: false, v126: false, v128: false, v129: false, vexA: false, vexB: false },
  flap: { a: false, b: false, g: false },
  on: { b1: false, b2: false, bg: false, aiu: false, std: false, exb: false },
  set: { b1: 1, b2: 1, bg: 1, aiu: 1, std: 1, exb: 1 },                          // speed set point 0.2..1 (blower viewer Speed)
  burn: { a: false, b: false },
  pit: { h2: 0, Ta: EST.ambient, Tb: EST.ambient, Tcool: EST.ambient, after: 0, burnt: 0 }
});
const S = initial();
let flows = ventFlows({ open: S.open, flap: S.flap, speed: { b1: 0, b2: 0, bg: 0 } });
const isOn = p => p.type === 'valve' ? S.open[p.key] : p.type === 'flap' ? S.flap[p.key] : p.type === 'blower' ? S.on[p.key] : heating && S.burn[p.key];
const stateWord = p => p.type === 'blower' ? (S.on[p.key] ? 'RUNNING' : 'STOPPED') : p.type === 'burner' ? (isOn(p) ? 'ON' : 'OFF') : isOn(p) ? 'OPEN' : 'CLOSED';

// Which pipes the air has reached: from the pit (and the compartment intakes) through every open valve / flap and
// running blower; it stops at the first closed one.
const passes = n => n in S.open ? S.open[n] : n === 'fa' ? S.flap.a : n === 'fb' ? S.flap.b : n === 'fg' ? S.flap.g : n in S.on ? S.on[n] : true;
// the outlet pipe an exit cloud or arrow belongs to: it shows moving air only once the air has got that far
function arrivedAt(o, pos) {
  if (o.outlet === undefined) {
    let best = null, bd = 140;
    for (const p of pipes) { if (pipes.some(q => q.from === p.to)) continue; const e = p.path.getPoint(1), d = Math.hypot(e.x - pos.x, e.z - pos.z); if (d < bd) { bd = d; best = p; } }
    o.outlet = best;
  }
  return !o.outlet || o.outlet.fill === 1;
}
const airSources = () => S.running ? ['pitOut', 'compt', 'vent', 'co2', 'aiu'] : [];
function reach() {
  const got = new Set(airSources());
  for (const p of pipes) p.reached = false;
  for (let changed = true; changed;) {
    changed = false;
    for (const p of pipes) if (!p.reached && got.has(p.from) && passes(p.from)) { p.reached = true; changed = true; got.add(p.to); }
  }
  // Client, 26 Dec 2026: the flow starts at the beginning when the first valve is opened and moves on as each next one
  // opens. A pipe that only leads from an open end to a closed valve stays empty, so nothing shows in the middle.
  const past = new Set(), shown = new Set(), part = n => n in S.open || n in S.on || n === 'fa' || n === 'fb' || n === 'fg';
  for (let changed = true; changed;) {
    changed = false;
    for (const p of pipes) {
      if (!p.reached) continue;
      if (!past.has(p) && (part(p.from) || pipes.some(q => q.to === p.from && past.has(q)))) { past.add(p); changed = true; }           // beyond an open valve
      if (!shown.has(p) && (past.has(p) || part(p.to) && passes(p.to) || pipes.some(q => q.from === p.to && q.reached && !part(p.to) && shown.has(q) && !past.has(q)) || pipes.some(q => q.from === p.to && q.reached && part(q.to) && passes(q.to)))) { shown.add(p); changed = true; }   // or on the way to one
    }
  }
  // the beginning is the battery pit: from the moment a mode is chosen its air rises to that mode's first pit valve
  // and to 122, 123 and 134 together (client, 26 Dec 2026); it waits at each and goes on through the ones that are opened
  const first = !mode ? [] : ['pitOut>J', 'J>v123', 'J>H', 'H>v122', 'H>v134'];
  for (const p of pipes) if (!shown.has(p) && !first.includes(p.from + '>' + p.to)) p.reached = false;
}

// ---------------------------------------------------------------- DOM overlay: touch areas, readouts, banners
{
  const st = document.createElement('style');
  st.textContent = `#vent-warning,#h2-alarm{position:absolute;left:50%;transform:translateX(-50%);z-index:20;padding:10px 18px;border-radius:10px;font:700 15px/1.3 system-ui;box-shadow:0 6px 24px #0008;pointer-events:none;transition:opacity .3s;max-width:90%;text-align:center;background:#1d2224ee}
#vent-warning{top:18px;border:1.5px solid #e74c3c;color:#ff5a4d;opacity:0}#vent-warning.info{border-color:#22b45a;color:#bff5cf}
#h2-alarm{bottom:14px;border:1.5px solid #ffb020;color:#ffd27a;display:none!important}   /* client: H₂ warning banner removed */#h2-alarm.red{border-color:#ff4a3d;color:#ff8c84}`;
  document.head.append(st);
}
for (const p of parts.values()) {
  const b = document.createElement('button'); b.className = 'part-button'; b.setAttribute('aria-label', p.title); b.dataset.part = p.id;
  b.addEventListener('click', () => tap(p.id)); labelsRoot.append(b); p.button = b;
}
const warnEl = document.createElement('div'); warnEl.id = 'vent-warning'; warnEl.setAttribute('role', 'alert'); circuit.append(warnEl);
const alarmEl = document.createElement('div'); alarmEl.id = 'h2-alarm'; alarmEl.setAttribute('role', 'status'); circuit.append(alarmEl);
let warnTimer = 0;
function notify(msg, info = false) { warnEl.textContent = msg; warnEl.className = info ? 'info' : ''; warnEl.style.opacity = '1'; clearTimeout(warnTimer); warnTimer = setTimeout(() => { warnEl.style.opacity = '0'; }, info ? 2200 : 4000); }
const warn = msg => notify(msg);
const lockEl = document.createElement('div'); lockEl.id = 'lock-warning'; lockEl.setAttribute('role', 'alert'); lockEl.hidden = true; circuit.append(lockEl);
{ const st = document.createElement('style'); st.textContent = `#lock-warning{position:absolute;left:50%;top:clamp(14px,2.2%,40px);transform:translateX(-50%);z-index:30;display:flex;align-items:center;gap:.8em;width:max-content;max-width:min(92%,46em);padding:.8em 1.2em;border-radius:14px;background:#fff;border:2px solid #d3281f;border-left-width:10px;color:#7d130d;font:700 clamp(15px,calc(1.25cqw),calc(24px*var(--ui,1)))/1.35 Arial,sans-serif;box-shadow:0 12px 34px #7d130d40;animation:lockIn .25s ease-out;pointer-events:none}
#lock-warning[hidden]{display:none}#lock-warning b{display:block;font-size:1.1em;color:#d3281f}#lock-warning i{font-style:normal;font-size:1.9em;line-height:1}
.fan-options button.locked{color:#8a95a3;background:#eceff3;border-style:dashed}.fan-options button.locked::after{content:' 🔒';font-size:.85em}
@keyframes lockIn{from{opacity:0;transform:translate(-50%,-14px)}}`; document.head.append(st); }
let lockTimer = 0;
const lockHide = () => { clearTimeout(lockTimer); lockEl.hidden = true; };
const WARNINGS = false;                                        // client, 27 Dec 2026: no warnings on screen in Circuit 2 (true brings them back)
function lockShow(title, text) { if (!WARNINGS) return; lockEl.innerHTML = '<i>⚠</i><span><b>' + title + '</b>' + text + '</span>'; lockEl.hidden = true; void lockEl.offsetWidth; lockEl.hidden = false; clearTimeout(lockTimer); lockTimer = setTimeout(lockHide, 6000); }
// Client, 26 Dec 2026: the Interlocking switch works the burners, not the blowers. ON: the burners come on, but only while a blower
// is running; until then they wait. Without a blower the burners never come on, and they go off when the blower stops.
const burnersHeld = () => !S.on.b1 && !S.on.b2;

// ---------------------------------------------------------------- operating rules
const NAMES = { v58: '58', v123: '123', v122: '122', v134: '134', v109: '109', v110: '110', v114: '114', v117: '117', vin: '118' };
function missingFor(k) {
  const o = S.open, f = S.flap, m = [];
  if (k === 'aiu' || k === 'std' || k === 'exb') return m;
  if (k === 'bg') { if (!o.v134 && !f.g) m.push('134 or the galley flap'); return m; }
  if (!o.v122) m.push('122'); if (!f.a && !f.b) m.push('a FLAP 103');
  if (k === 'b1' && !o.v109) m.push('109'); if (k === 'b2' && !o.v110) m.push('110'); if (!o.v114 && !o.v117) m.push('114 or 117');
  return m;
}
// closing a valve or flap that a running blower depends on is refused
function closeBlocker(p) {
  const o = S.open, f = S.flap, on = S.on, main = on.b1 || on.b2, k = p.key;
  if (p.type === 'valve') {
    if (k === 'v109' && on.b1) return 'Stop Blower 1 before closing 109.';
    if (k === 'v110' && on.b2) return 'Stop Blower 2 before closing 110.';
    if (k === 'v122' && main) return 'Stop the running blower before closing 122.';
    if (k === 'v134' && on.bg && !f.g) return 'Stop the galley blower before closing 134.';
  } else if (p.type === 'flap') {
    if ((k === 'a' || k === 'b') && main && !(k === 'a' ? f.b : f.a)) return 'Stop the blowers before closing the last FLAP 103.';
    if (k === 'g' && on.bg && !o.v134) return 'Stop the galley blower before closing its flap.';
  }
  return '';
}
const tapAt = {};
function tap(id) {
  const now = performance.now();
  if (id !== 'v114' && id !== 'v117' && now - (tapAt[id] ?? -1e9) < 450) return;
  tapAt[id] = now;
  const p = parts.get(id);
  if (!S.running) { warn('⚠ Circuit is OFF — choose a mode or press Start first.'); return; }
  // The simulator cycles 114 through open, cracked and closed in every mode.
  if (id === 'v114' && S.open.v114 && !crack114) {
    crack114 = true;
    p.wheelTarget = (p.openAngle + p.closedAngle) / 2;
    drawModeBar();
    notify('Valve 114 · CRACKED OPEN', true);
    return;
  }
  if (id === 'v126') { const open = !crack126; crack126 = open; S.open.v126 = open; p.wheelTarget = open ? (p.openAngle + p.closedAngle) / 2 : p.closedAngle; notify('Valve 126 · ' + (open ? 'CRACKED OPEN' : 'CLOSED'), true); setTimeout(() => checkStep(id, !open), 0); return; }
  if ((id === 'fa' || id === 'fb') && S.flap[p.key] && mode !== 4) { notify('103 stays open — it opens automatically' + (mode ? ' in Mode ' + mode : ' with Start'), true); return; }
  const wasOn = isOn(p);
  if (p.type === 'valve' || p.type === 'flap') {
    const store = p.type === 'valve' ? S.open : S.flap;
    if (store[p.key]) { const b = closeBlocker(p); if (b) { warn('⚠ ' + b); return; } }
    store[p.key] = !store[p.key];
    if (id === 'v114') crack114 = false;
    if (id === 'v122' && mode === 4) {                       // client, 26 Dec 2026: in Mode 4 the 103 flaps follow 122, so the flow carries on
      S.flap.a = S.flap.b = S.open.v122; for (const f of ['fa', 'fb']) parts.get(f).bladeTarget = S.open.v122 ? 0 : Math.PI / 2;
    }
    if (id === 'v114' || id === 'v117') drawModeBar();
    if (p.wheel) p.wheelTarget = store[p.key] ? p.openAngle : p.closedAngle; if (p.blade) p.bladeTarget = store[p.key] ? 0 : Math.PI / 2;
  } else if (p.type === 'blower') {
    if (!S.on[p.key] && !mode) { const m = missingFor(p.key); if (m.length) { warn('⚠ ' + p.title + ' cannot start — open ' + m.join(', ') + ' first.'); return; } }
    S.on[p.key] = !S.on[p.key]; if (id === 'b1' || id === 'b2') lockHide();
    if (mode === 4) syncControls();
    if (id === 'b1' || id === 'b2' || (mode === 3 && fanIds().includes(id))) { if (S.on[id]) blowerEnabled = true; syncControls(); }
    if (S.on[id] && mode === 3 && (id === 'aiu' || id === 'exb')) {                    // say what still stops the air
      const m = id === 'aiu' ? (S.open.kl ? [] : ['the KLINKET at the top']) : [['v123', '123'], ['v58', 'the Exhaust Klinket 58'], ['vexA', 'the exhaust blower inlet valve'], ['vexB', 'the exhaust blower outlet valve']].filter(v => !S.open[v[0]]).map(v => v[1]);
      if (m.length) { warn('⚠ ' + (id === 'aiu' ? 'Supply blower' : 'Exhaust blower') + ' is running — open ' + m.join(', ') + ' to let the air through.'); return; }
    }
    if (S.on[p.key] && p.key !== 'bg' && mode !== 4 && !S.open.vin && !S.open.v117) setTimeout(() => S.on[p.key] && !S.open.vin && !S.open.v117 && warn('⚠ 118 is closed — the pit cannot draw fresh air.'), 1500);
  } else if (p.type === 'burner') {
    if (burnersHeld() && !S.burn[p.key]) { lockShow(p.title + ' cannot switch ON', 'No blower is running. Start a blower first.'); return; }
    S.burn[p.key] = !S.burn[p.key];
    syncControls();
  }
  notify(p.title + ' · ' + stateWord(p), true);
  setTimeout(() => checkStep(id, wasOn), 0);
}
// ---------------------------------------------------------------- i on the major parts: the blower viewer for each blower,
// and the battery cell view from screen 1 for each battery bank
const blowerView = (id, title, flow) => openBlowerDetail({
  title, flow, speed: () => parts.get(id).speed, running: () => S.on[id], setPoint: () => S.set[id], setSpeed: v => { S.set[id] = v; },
  toggle: () => { const before = S.on[id]; tapAt[id] = -1e9; tap(id); return S.on[id] === before ? warnEl.textContent : ''; }
});
const SPOTS = [
  ['b1', 1398, 470, () => blowerView('b1', 'Blower 1', () => flows.q1)], ['b2', 1398, 715, () => blowerView('b2', 'Blower 2', () => flows.q2)],
  ['bg', 705, 925, () => blowerView('bg', 'Galley blower', () => flows.qg)],
  ['cellsL', 760, 1350, () => openBatteryDetail({ side: 'port', pressure: .145, title: 'Battery cell · left bank (pit air out)' })],
  ['cellsR', 1550, 1350, () => openBatteryDetail({ side: 'stbd', pressure: .145, title: 'Battery cell · right bank (fresh air in)' })]
].map(([id, x, y, open]) => { const b = document.createElement('button'); b.className = 'vinfo'; b.setAttribute('aria-label', id + ' details'); b.innerHTML = '<span>i</span>'; b.addEventListener('click', open); labelsRoot.append(b); return { id, x, y, button: b }; });
{
  const st = document.createElement('style');
  st.textContent = `.vinfo{position:absolute;transform:translate(-50%,-50%);width:clamp(28px,calc(var(--k,1)*56px),calc(84px*var(--ui,1)));height:clamp(28px,calc(var(--k,1)*56px),calc(84px*var(--ui,1)));border:0;background:transparent;pointer-events:auto;padding:0;cursor:pointer}
.vinfo span{display:block;margin:auto;width:clamp(14px,calc(var(--k,1)*32px),calc(52px*var(--ui,1)));height:clamp(14px,calc(var(--k,1)*32px),calc(52px*var(--ui,1)));box-sizing:border-box;border-radius:50%;border:clamp(1px,calc(var(--k,1)*2.5px),calc(3px*var(--ui,1))) solid #1f3a33;color:#1f3a33;font:700 clamp(9px,calc(var(--k,1)*20px),calc(32px*var(--ui,1)))/1 Georgia,serif;display:grid;place-items:center;text-align:center;background:#ffffffd9}`;
  document.head.append(st);
}
const startBtn = document.querySelector('#start'), resetBtn = document.querySelector('#reset');
function allOff() {
  for (const p of pipes) p.fill = p.show = 0;
  for (const pl of plumes) pl.level = 0;

  pitReading = 0;
  blowerEnabled = interlocking = coolerWater = false;
  lockHide();
  for (const k in S.open) S.open[k] = false; for (const k in S.flap) S.flap[k] = false; for (const k in S.on) S.on[k] = false; for (const k in S.burn) S.burn[k] = false;
  for (const p of parts.values()) { if (p.wheel) p.wheelTarget = p.closedAngle; if (p.blade) p.bladeTarget = Math.PI / 2; }
}
function showRunState() { startBtn.innerHTML = S.running ? '<span>Ⅱ</span> Pause' : '<span>▶</span> Start'; startBtn.setAttribute('aria-pressed', String(S.running)); }
startBtn.addEventListener('click', () => { S.running = !S.running; if (!S.running) { allOff(); mode = 0; crack114 = crack126 = false; } else { S.flap.a = S.flap.b = true; for (const id of ['fa', 'fb']) parts.get(id).bladeTarget = 0; } showRunState(); syncControls(); });   // 103 opens automatically with Start     // Pause: everything closes and stops, as on screen 1
resetBtn?.addEventListener('click', () => { S.running = false; mode = 0; crack114 = crack126 = false; allOff(); Object.assign(S.pit, initial().pit); showRunState(); syncControls(); notify('Circuit reset — all valves closed, H₂ cleared.', true); });
showRunState();


// ================================================================ client requirements · screen 2 (Nov 2026)
{
  const st = document.createElement('style');
  st.textContent = `
.port-no{position:absolute;transform:translate(-50%,-50%);pointer-events:none;font:700 clamp(7px,calc(var(--k,1)*22px),calc(36px*var(--ui,1)))/1 Arial,sans-serif;color:#fff;background:#1d4f6e;border:2px solid #fff;border-radius:.5em;padding:.18em .42em;box-shadow:0 .15em .5em #0b2a3d55;white-space:nowrap;z-index:3}
.port-no.dim{background:#6b8494}
.vcard{position:absolute;font-family:Arial,sans-serif;color:#173f57;background:linear-gradient(180deg,#ffffffee,#eef5faee);border:1.5px solid #9dbcd2;border-radius:1em;box-shadow:0 .5em 1.6em #12405e26;pointer-events:auto;z-index:4}
.vcard.vent-pressure{transform:translate(-50%,-100%);animation:none;pointer-events:none;text-align:center;
 font-size:clamp(6px,calc(var(--k,1)*17px),calc(24px*var(--ui,1)));width:11.5em;padding:.55em .3em .7em;border-top:.32em solid #1f7fbf}
.vent-pressure h3{margin:0;font-size:.93em;letter-spacing:.1em}
.vent-pressure svg{display:block;width:8em;margin:.1em auto -.7em}
.vent-pressure output{font:bold 1.85em/1 Arial;font-variant-numeric:tabular-nums}
.vent-pressure small{font-size:1em;margin-left:.2em;font-weight:700}
.modes h3{margin:0 0 .35em;font-size:.8em;letter-spacing:.14em;color:#3c6680}
#circuit{container-type:inline-size}
body.vent-compact .zoom-ctl{bottom:136px;right:10px}
@media(max-height:490px){body.vent-compact .zoom-ctl{flex-direction:row;align-items:center;bottom:126px;gap:3px}
 body.vent-compact .zoom-ctl button{width:36px;height:36px}}
.vent-controls{position:absolute;z-index:5;left:clamp(8px,1.5cqw,calc(36px*var(--ui,1)));top:50%;transform:translateY(-50%);width:clamp(184px,16cqw,calc(272px*var(--ui,1)));display:grid;gap:clamp(8px,2vh,calc(24px*var(--ui,1)));font:600 clamp(14px,1.1cqw,calc(21px*var(--ui,1)))/1.2 Arial,sans-serif;color:#102e58;max-height:96%;overflow:auto;touch-action:pan-y}
.vent-controls section{background:#ffffffed;border:1px solid #bacde3;box-shadow:0 3px 10px #0c356312;border-radius:14px;padding:6px}
.vent-controls button{display:flex;align-items:center;justify-content:space-between;gap:6px;width:100%;padding:8px;border:0;border-radius:9px;min-height:46px;background:transparent;color:inherit;text-align:left;font:inherit;cursor:pointer}
.vent-controls button:disabled{opacity:.58;cursor:default}
.vent-controls button:hover:not(:disabled){background:#e9f1fb}
.vent-controls [role=switch] span{display:flex;gap:5px;align-items:center;background:#e5ebf2;color:#48596f;border-radius:20px;padding:6px 8px;font:700 .82em Arial}
.vent-controls [role=switch] span:before{content:'';width:12px;height:12px;background:currentColor;border-radius:50%}
.vent-controls [aria-checked=true] span{background:#d8f4e5;color:#087348;flex-direction:row-reverse}
.heat-status{display:flex;justify-content:space-between;align-items:center;margin:0 9px 6px;color:#506782}
.heat-status strong{font:700 1.4em Arial;color:#1766a5}
.vent-controls .cancel-cycle[hidden]{display:none}
.vent-controls .cancel-cycle{justify-content:center;min-height:32px;font-size:.85em;color:#174c82}
.heat-track{height:5px;margin:0 9px 10px;background:#e0e8f2;border-radius:6px;overflow:hidden}
.heat-track i{display:block;width:0;height:100%;transition:width .1s linear}
.vent-controls[hidden]{display:none}
.fan-options:not([hidden]){display:flex;gap:5px;margin-top:4px}
.fan-options button{justify-content:center;text-align:center;border:1px solid #b5cae0;background:#f3f7fd;font-size:.9em;padding:4px}
.fan-options button[aria-pressed=true]{color:white;background:#087348;border-color:#087348}
@container (max-width:740px){
 .vent-controls{top:auto;bottom:6px;left:1%;transform:none;width:98%;grid-template-columns:repeat(3,minmax(0,1fr));align-items:start;gap:4px;font-size:12px}
 .vent-controls section{padding:3px;border-radius:10px}
 .vent-controls button{padding:3px;gap:3px;flex-wrap:wrap;justify-content:center;text-align:center}
 .vent-controls [role=switch] span{padding:4px 6px}
 .vent-controls [role=switch] span:before{width:8px;height:8px}
 .heat-status{margin:3px;flex-wrap:wrap}
 .heat-track{margin:4px}
 .fan-options button{min-width:0;min-height:36px}
 #circuit #viewport,#circuit #labels{bottom:118px}
}

.modes{transform:translate(-50%,-50%);font-size:clamp(7px,calc(var(--k,1)*14px),calc(26px*var(--ui,1)));width:27em;padding:.8em 1em 1em}
.modes .tabs{display:grid;grid-template-columns:repeat(5,1fr);gap:.35em;margin-bottom:.6em}
.modes .tabs button{min-height:3.2em;border-radius:.6em;border:1px solid #a9c4d6;background:#fff;color:#1d4d6b;font:700 .82em/1.15 Arial;padding:.2em}
.modes .tabs button small{display:block;font-weight:400;font-size:.82em;color:#5a7586}
.modes .tabs button.on{background:#1d4f6e;border-color:#1d4f6e;color:#fff}.modes .tabs button.on small{color:#cfe3f0}
.modes .tabs button:disabled{opacity:.45}
.modes ol{list-style:none;margin:0;padding:0;display:grid;gap:.3em}
.modes li{display:flex;gap:.6em;align-items:center;padding:.42em .6em;border-radius:.55em;background:#f3f7fa;color:#5a7586;font-size:.95em}
.modes li b{flex:0 0 auto;width:1.7em;height:1.7em;border-radius:50%;display:grid;place-items:center;background:#d5e2ea;color:#4a6577;font-size:.85em}
.modes li.done{color:#126b3c;background:#e6f6ec}.modes li.done b{background:#22a35a;color:#fff}
.modes li.now{color:#0f4566;background:#e1effa;outline:2px solid #1f7fbf;font-weight:700}.modes li.now b{background:#1f7fbf;color:#fff}
.modes .msg{margin-top:.55em;padding:.5em .7em;border-radius:.55em;font-weight:700;font-size:.92em;display:none}
.modes .msg.ok{display:block;background:#e3f6ea;color:#126b3c}.modes .msg.bad{display:block;background:#fdecea;color:#a8322a}
.modes .hint{font-size:.8em;color:#5a7586;margin:.1em 0 .5em}
.modes .cur{font-size:1em;color:#0f4566;line-height:1.35}.modes .cur b{color:#1f7fbf;margin-right:.3em}
.modes .dots{display:flex;gap:.35em;margin-top:.5em}.modes .dots i{width:.75em;height:.75em;border-radius:50%;background:#d5e2ea}.modes .dots i.d{background:#22a35a}.modes .dots i.n{background:#1f7fbf;box-shadow:0 0 0 .2em #1f7fbf44}
.tap-tip{position:absolute;transform:translate(-50%,-100%);pointer-events:none;z-index:6;font:700 clamp(10px,calc(var(--k,1)*15px),calc(28px*var(--ui,1)))/1.25 Arial,sans-serif;background:#1f7fbf;color:#fff;padding:.45em .75em;border-radius:.7em;box-shadow:0 .4em 1.2em #0b2a3d55;max-width:16em;text-align:center;animation:tipBob 1.2s ease-in-out infinite}
.tap-tip b{display:block;letter-spacing:.06em}.tap-tip span{display:block;font-weight:400;font-size:.82em;opacity:.95}
.tap-tip::after{content:"";position:absolute;left:50%;bottom:-.5em;transform:translateX(-50%);border:.55em solid transparent;border-bottom:0;border-top-color:#1f7fbf}
.tap-tip.below{transform:translate(-50%,0)}.tap-tip.below::after{bottom:auto;top:-.5em;border-top:0;border-bottom:.55em solid #1f7fbf}
@keyframes tipBob{50%{translate:0 -.35em}}
.port-no{transition:background .3s,opacity .3s,transform .3s}
.port-no em{font-style:normal;font-size:.62em;margin-left:.35em;letter-spacing:.06em;vertical-align:.12em}
.port-no.is-open{background:#1e9e5a!important;opacity:1!important}.port-no.is-crack{background:#d98a14!important;opacity:1!important}
.port-no.flash{animation:portFlash .5s ease-in-out 4}@keyframes portFlash{50%{box-shadow:0 0 0 .5em #1e9e5a66;scale:1.25}}.port-no.use{background:#1f7fbf;transform:translate(-50%,-50%) scale(1.12)}.port-no.dim{opacity:.35}
.part-button.next{animation:nextRing 1.1s ease-in-out infinite;border-radius:50%}
@keyframes nextRing{0%,100%{box-shadow:0 0 0 3px #1f7fbf,0 0 0 0 #1f7fbf66}50%{box-shadow:0 0 0 3px #1f7fbf,0 0 0 14px #1f7fbf00}}
.vinfo-card{position:fixed;inset:0;background:#0b2a3d55;display:grid;place-items:center;z-index:50}
.vinfo-card>div{width:min(460px,92vw);background:#fff;border-radius:16px;padding:20px 22px;font:15px/1.5 Arial,sans-serif;color:#173f57;box-shadow:0 20px 60px #0008}
.vinfo-card h2{margin:0 0 6px;font-size:20px}.vinfo-card p{margin:6px 0;color:#3f5f72}.vinfo-card dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;margin:12px 0}.vinfo-card dt{color:#5a7586}.vinfo-card dd{margin:0;font-weight:700;text-align:right}
.vinfo-card button{margin-top:8px;width:100%;height:46px;border-radius:10px;border:0;background:#1d4f6e;color:#fff;font:700 15px Arial}


.mode-bar{position:absolute;transform:translate(-50%,-50%) scale(.94);width:clamp(200px,12.5vw,calc(300px*var(--ui,1)));display:flex;flex-direction:column;align-items:stretch;gap:clamp(8px,.6vw,calc(14px*var(--ui,1)));padding:clamp(12px,.9vw,calc(20px*var(--ui,1)));box-sizing:border-box;background:linear-gradient(180deg,#ffffffee,#f1f7fbee);border:1px solid #c9d8e2;border-radius:clamp(14px,1vw,calc(24px*var(--ui,1)));box-shadow:0 12px 34px #12405e2b;backdrop-filter:blur(4px);z-index:15;font-family:Arial,sans-serif;opacity:0;pointer-events:none;transition:opacity .35s,transform .45s cubic-bezier(.2,.8,.2,1)}
.mode-bar.show{opacity:1;pointer-events:auto;transform:translate(-50%,-50%) scale(1)}
@keyframes mbIn{from{opacity:0;translate:-14px 0}to{opacity:1;translate:0 0}}@keyframes mbGlow{0%,100%{box-shadow:0 4px 14px #1d4f6e44}50%{box-shadow:0 0 0 5px #1d4f6e22,0 6px 18px #1d4f6e55}}@keyframes mbPop{0%{scale:1}40%{scale:1.22}100%{scale:1}}
.mode-bar.show button{animation:mbIn .45s cubic-bezier(.2,.8,.2,1) both}.mode-bar.show button:nth-child(2){animation-delay:.06s}.mode-bar.show button:nth-child(3){animation-delay:.12s}.mode-bar.show button:nth-child(4){animation-delay:.18s}.mode-bar.show button:nth-child(5){animation-delay:.24s}
.mode-bar .ml{font:700 clamp(11px,.72vw,calc(19px*var(--ui,1)))/1.3 Arial;letter-spacing:.16em;color:#4a7088;text-align:center}
.mode-bar .seg{display:flex;flex-direction:column;gap:clamp(4px,.35vw,calc(9px*var(--ui,1)))}
.mode-bar button{display:flex;align-items:center;gap:clamp(6px,.5vw,calc(12px*var(--ui,1)));min-height:clamp(42px,2.9vw,calc(72px*var(--ui,1)));padding:0 clamp(8px,.7vw,calc(18px*var(--ui,1)));border:0;border-radius:clamp(9px,.7vw,calc(16px*var(--ui,1)));background:transparent;color:#1d4f6e;cursor:pointer;text-align:left;transition:background .2s,color .2s,transform .12s}
.mode-bar button b{flex:0 0 auto;display:grid;place-items:center;width:clamp(24px,1.7vw,calc(40px*var(--ui,1)));height:clamp(24px,1.7vw,calc(40px*var(--ui,1)));border-radius:50%;background:#e3edf4;color:#1d4f6e;font:700 clamp(12px,.85vw,calc(20px*var(--ui,1)))/1 Arial;transition:background .2s,color .2s}
.mode-bar button span{display:flex;flex-direction:column;font:700 clamp(13px,.9vw,calc(22px*var(--ui,1)))/1.15 Arial;white-space:nowrap}
.mode-bar button small{font:400 clamp(11px,.72vw,calc(17px*var(--ui,1)))/1.2 Arial;color:#5a7586;margin-top:2px}
.mode-bar button:hover{background:#eef5fa;transform:translateX(3px)}.mode-bar button:active{transform:scale(.97)}
.mode-bar button.on{background:#1d4f6e;color:#fff;box-shadow:0 4px 14px #1d4f6e44;animation:mbGlow 2.4s ease-in-out infinite!important}.mode-bar button.on b{animation:mbPop .45s ease-out}.mode-bar button.on b{background:#fff;color:#1d4f6e}.mode-bar button.on small{color:#cfe3f0}
.mode-bar button.soon{opacity:.5}
@media(max-width:900px){.mode-bar button small{display:none}}
@keyframes fadeUp{from{opacity:0;translate:0 .8em}to{opacity:1;translate:0 0}}
@keyframes pop{0%{scale:1}35%{scale:1.16}100%{scale:1}}
@keyframes okGlow{0%,100%{box-shadow:0 0 0 .2em #22b45a30,0 .5em 1.6em #12405e26}50%{box-shadow:0 0 0 .5em #22b45a22,0 0 1.6em #22b45a55}}
@keyframes badPulse{0%,100%{box-shadow:0 0 0 .2em #e2574c33}50%{box-shadow:0 0 0 .55em #e2574c22,0 0 1.6em #e2574c55}}
@keyframes stepIn{from{opacity:0;translate:-.8em 0}to{opacity:1;translate:0 0}}
@keyframes startPulse{0%,100%{box-shadow:0 0 0 0 #245b4a66}50%{box-shadow:0 0 0 10px #245b4a00}}
.vcard{animation:fadeUp .7s cubic-bezier(.2,.8,.2,1) both}.modes{animation-delay:.3s}
.modes li.now{animation:stepIn .45s cubic-bezier(.2,.8,.2,1)}
.modes:has(.msg.ok){animation:okGlow 2.2s ease-in-out infinite}.modes:has(.msg.bad){animation:badPulse 1.2s ease-in-out infinite}
.port-no{animation:fadeUp .6s cubic-bezier(.2,.8,.2,1) both}
.vinfo span{transition:transform .12s,background .2s}.vinfo:active span{transform:scale(.92)}
#start[aria-pressed="false"]{animation:startPulse 2.2s ease-out infinite}
@media(prefers-reduced-motion:reduce){.vcard,.port-no,.modes li.now,.modes,#start{animation:none!important}}
@media(max-width:700px){.modes{display:none}}`;
  document.head.append(st);
}
const anchored = [];                                    // HTML pinned to plan points (repositioned in layout)
function pin(el, x, y) { labelsRoot.append(el); const a = { el, x, y }; anchored.push(a); return a; }
// client: name every main part on the drawing (white name tags, as on circuits 1 and 3)
{ const st = document.createElement('style'); st.textContent = `.nametag{position:absolute;transform:translate(-50%,-50%);pointer-events:none;white-space:nowrap;font:700 clamp(8px,calc(var(--k,1)*17px),calc(24px*var(--ui,1)))/1.15 Arial,sans-serif;color:#123a52;background:#ffffffee;border:1px solid #cfdde7;border-left:.28em solid #1f7fbf;border-radius:.55em;padding:.25em .6em .3em;box-shadow:0 .25em .7em #12405e22;z-index:3}`; document.head.append(st);
  for (const [t, x, y, c] of [['Blower 1', 1300, 505], ['Blower 2', 1300, 750], ['Galley blower', 650, 955], ['H₂ burner 1', 660, 372], ['H₂ burner 2', 670, 518], ['Cooler', 898, 438], ['Filter', 318, 760],
    ['Supply blower', 272, 192, 'ext m3-only'], ['Exhaust blower', -110, TOP + 78, 'ext'], ['Standard blower 127', -90, SUC + 84, 'ext']]) {
    const e = document.createElement('div'); e.className = 'nametag' + (c ? ' ' + c : ' main'); e.textContent = t; pin(e, x, y); } }

// ---- every valve port number on the drawing
const PORTS = [['v58', '58', 196, 398], ['fa', '103', 490, 398], ['fb', '103', 490, 628], ['v109', '109', 1140, 378], ['v110', '110', 1150, 708],
  ['v114', '114', 1580, 408], ['v117', '117', 1500, 960], ['vin', '118', 1688, 950], ['v122', '122', 440, 1055], ['v123', '123', 222, 1000],
  ['v134', '134', 575, 1045], ['fg', 'Galley flap', 605, 785], [null, '101', 340, 936], ['v124', '124', -325, LOW - 45], ['v125', '125', -305, 430], ['v126', '126', -112, LOW + 95], ['v128', '128', 88, V128_Y], ['v129', '129', 120, SUC - 48]];
for (const [id, n, x, y] of PORTS) {
  const el = document.createElement('div');
  el.className = 'port-no'; el.textContent = n; pin(el, x, y).port = id;
  if (['v114', 'v117', 'vin'].includes(id)) {
    el.style.pointerEvents = 'auto';
    el.style.cursor = 'pointer';
    el.onclick = () => parts.get(id).button.click();
  }
}
// Client, 6 Dec 2026: the "Galley flap" name shows only while the pointer is over the flap (or for a moment after a tap).
{
  const tag = [...document.querySelectorAll('.port-no')].find(e => e.textContent === 'Galley flap'), btn = parts.get('fg')?.button;
  if (tag && btn) {
    tag.classList.add('hover-only'); let t = 0;
    const show = on => { clearTimeout(t); tag.classList.toggle('peek', on); };
    btn.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(true); });
    btn.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(false); });
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && e.target !== btn && tag.classList.contains('peek')) show(false); }, { passive: true });   // never left on after a drag or pan
    btn.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { show(true); t = setTimeout(() => show(false), 2500); } });
    const st = document.createElement('style'); st.textContent = '#circuit .port-no.hover-only{visibility:hidden;opacity:0!important;transition:opacity .2s,visibility .2s}#circuit .port-no.hover-only.peek{visibility:visible;opacity:1!important}'; document.head.append(st);
  }
}

// Circuit 2 side controls share the drawing's blower and burner state.
const heater = newHeater();
let burnerT = 0, heating = false, burnerState = 'Off';
let mode = 0, blowerEnabled = false, coolerWater = false, interlocking = false;
function blowerOptions(id, label) {
  return `<div class="fan-options" id="${id}" role="group" aria-label="${label}" hidden>
    <button type="button" data-fan="b1">Blower 1</button>
    <button type="button" data-fan="b2">Blower 2</button>
  </div>`;
}
// Client, 25 Dec 2026: Mode 3's supply blower is the Air Induction Unit blower; Mode 4 has one switch, for the Standard blower (26 Dec 2026); every other mode keeps Blower 1 / Blower 2.
const fanSet = () => mode === 3 ? [['std', 'Blower 127'], ['aiu', 'Supply blower'], ['exb', 'Exhaust blower']] : [['b1', 'Blower 1'], ['b2', 'Blower 2']];
const fanIds = () => fanSet().map(f => f[0]);
let fanShown = '';
function showFanOptions() {
  const single = mode === 4;
  if (document.body.classList.contains('vent-m4') !== single) { document.body.classList.toggle('vent-m4', single); blowerSwitch.firstChild.data = single ? 'Standard blower' : 'Blowers'; setTimeout(fitToLabels, 0); }
  const key = fanIds().join();
  if (key === fanShown) return; fanShown = key;
  fanOptions.innerHTML = fanSet().map(([id, name]) => '<button type="button" data-fan="' + id + '">' + name + '</button>').join('');
}
const controls = document.createElement('div');
controls.className = 'vent-controls';
controls.setAttribute('role', 'group');
controls.setAttribute('aria-label', 'Ventilation controls');
controls.innerHTML = `
  <section><button type="button" role="switch" data-switch="blowers" aria-controls="blower-options">Blowers<span></span></button>
    ${blowerOptions('blower-options', 'Blower controls')}
  </section>
  <section class="burners" hidden><button type="button" role="switch" data-switch="burners">Burners<span></span></button></section>
  <section><button type="button" role="switch" data-switch="cooler">Cooler<span></span></button></section>
  <section class="interlock"><button type="button" role="switch" data-switch="interlock">Interlocking switch<span></span></button></section>`;
circuit.append(controls);
const blowerSwitch = controls.querySelector('[role=switch]'), burnerSwitch = controls.querySelector('[data-switch=burners]'), coolerSwitch = controls.querySelector('[data-switch=cooler]'), lockSwitch = controls.querySelector('[data-switch=interlock]'), fanOptions = controls.querySelector('.fan-options');

// Display-only simulation. Use the cell preview's nominal pressure per full-speed blower.
const pitMeter = document.createElement('div');
pitMeter.className = 'vcard vent-pressure';
const marks = Array.from({length: 13}, (_, i) =>
  `<line transform="rotate(${-135 + 22.5*i} 60 60)" x1="60" y1="12" x2="60" y2="${i%3 ? 16 : 21}" stroke-width="${i%3 ? 1.5 : 2.5}"/>`).join('');
pitMeter.innerHTML = `<h3>PIT VACUUM</h3>
<svg viewBox="0 0 120 120" aria-hidden="true">
  <circle cx="60" cy="60" r="57" fill="#f7fafc" stroke="#9db6c8" stroke-width="2"/>
  <path d="M23.23 96.77 A52 52 0 1 1 96.77 96.77" stroke="#2c87cf" stroke-width="6" fill="none"/>
  <g stroke="#24506b">${marks}</g>
  <g text-anchor="middle" fill="#24506b" font-size="12" font-weight="bold">
    <text x="37" y="87">0</text><text x="60" y="34">50</text><text x="83" y="87">100</text>
  </g>
  <line class="needle" x1="60" y1="60" x2="60" y2="17" stroke="#173f57" stroke-width="3.5" stroke-linecap="round"/>
  <circle cx="60" cy="60" r="5" fill="#173f57"/>
</svg><output aria-live="off" aria-label="Simulated pit vacuum in millimetres">0</output><small>mm</small>`;
pin(pitMeter, 1000, 1110);
const pressureOutput = pitMeter.querySelector('output'), pressureNeedle = pitMeter.querySelector('.needle');
let pitReading = 0, shownPressure = '';
// how much of the mode's circuit is on, 0..1. Modes 3 and 4 can also be run with their other blowers.
// Client, 26 Dec 2026: the value moves with every valve and blower that is opened, and reaches the final value only when all is on.
function circuitDone() {
  const o = S.open, on = S.on, part = a => a.filter(Boolean).length / a.length, opened = [...Object.values(o), ...Object.values(on)].filter(Boolean).length;
  const any = Math.min(.8, Math.max(0, opened - (mode === 3 ? 2 : 0)) / 10);
  if (!MODES?.[mode]) return any;
  const steps = part(MODES[mode].steps.map(s => s[1]()).slice(mode === 4 ? 0 : 1));      // 103 opens by itself and does not count
  if (mode === 3) return Math.max(any, steps, part([o.v58, o.vexA, o.vexB, o.kl, on.aiu, on.exb]));
  if (mode === 4) return Math.max(any, steps, part([o.vin, o.v123, o.v58, o.v128, o.v125, on.std]));
  return Math.max(any, steps);
}
function updatePitMeter(dt) {
  // Client, 26 Dec 2026: the final value shows only when the entire circuit is on, and it is the average of the mode's range:
  // Modes 1, 2, 5: 0-100 mm -> 50, Mode 3: 35-50 -> 42, Mode 4: 5-10 -> 7.5. With steps still to do it stands part way.
  const target = S.running ? (mode === 3 ? 42 : mode === 4 ? 7.5 : 50) * .003 * circuitDone() : 0;
  const tau = target > pitReading ? SPIN_UP_S : COAST_S;
  pitReading += (target - pitReading) * (1 - Math.exp(-dt / tau));
  const mm = Math.min(100, pitReading / .3 * 100), value = mode === 4 ? (Math.round(mm * 10) / 10).toFixed(1) : mm.toFixed(0);   // client: vacuum, 0-100 mm
  if (shownPressure === value) return;
  pressureOutput.value = shownPressure = value;
  pressureNeedle.setAttribute('transform', `rotate(${-135 + mm / 100 * 270} 60 60)`);
}

const burnerEnabled = () => S.burn.a || S.burn.b;
const burnerReading = key => (S.burn[key] || (key === 'a' ? flows.qa : flows.qb) > 0 || S.running && !S.on.b1 && !S.on.b2) ? burnerT : 0;   // with the blower stopped it cools down, it does not jump to 0

// Client, 26 Dec 2026: the burners light by themselves when air starts to flow through them, so the temperature rises without
// a tap. A tap still switches one off or on.
const airLit = { a: false, b: false }; let lockLit = false;
function updateHeater(dt) {
  for (const [k, q] of [['a', flows.qa], ['b', flows.qb]]) { const air = S.running && q > 0; if (air && !airLit[k]) S.burn[k] = true; airLit[k] = air; }
  const lit = interlocking && S.running && !burnersHeld(); if (lit && !lockLit) S.burn.a = S.burn.b = true; lockLit = lit;      // interlock + blower = burners ON
  if (burnersHeld() && (S.burn.a || S.burn.b)) { S.burn.a = S.burn.b = false; if (S.running && interlocking) lockShow('Burners switched OFF', 'No blower is running. They switch ON again when a blower runs.'); }
  // Client, 26 Dec 2026: the blower alone decides. With blower 1 or 2 running a burner that is switched ON heats, even with a valve still shut.
  const fan = S.on.b1 || S.on.b2, moving = flows.qa + flows.qb > 0;
  const armed = (S.burn.a && (flows.qa > 0 || fan)) || (S.burn.b && (flows.qb > 0 || fan));
  const wasCooling = heater.cooling, reading = stepHeater(heater, { running: S.running, air: moving ? pipes.some(p => (p.from === 'h1' || p.from === 'h2') && p.fill > 0) : fan && armed, armed, water: coolerWater }, dt);
  heating = reading.heating;
  if (reading.cutoff) notify('🔥 Burner reached 70 °C — switched OFF. Switch the Cooler ON to bring it down.', true);
  else if (wasCooling && !heater.cooling && armed) notify('🔥 Burner back at 40 °C — switched ON automatically', true);
  burnerState = reading.state; showBurnerSwitch();
  if (burnerT === reading.temperature) return;
  burnerT = reading.temperature;
}
// Client, 26 Dec 2026: a Burners switch in Modes 1, 2 and 5. It works both burners and follows the Interlocking switch.
let burnerShown = '';
function showBurnerSwitch() {
  const on = burnerEnabled() && !heater.cooling, key = [mode, S.running, on].join();
  if (key === burnerShown) return; burnerShown = key;
  burnerSwitch.closest('section').hidden = ![1, 2, 5].includes(mode);
  burnerSwitch.disabled = !S.running;
  burnerSwitch.setAttribute('aria-checked', String(on));
  burnerSwitch.querySelector('span').textContent = on ? 'ON' : 'OFF';
}
burnerSwitch.onclick = () => {
  if (heater.cooling) { lockShow('Burners are cut off at 70 °C', coolerWater ? 'They switch ON again at 40 °C.' : 'Switch the Cooler ON. They switch ON again at 40 °C.'); return; }
  if (burnersHeld()) { lockShow('Burners cannot switch ON', 'No blower is running. Start a blower first.'); return; }
  S.burn.a = S.burn.b = !burnerEnabled(); syncControls();
  lockHide();
  notify('Burners · ' + (S.burn.a ? 'ON' : 'OFF'), true);
};
// Client, 26 Dec 2026: the cooler is switched in the side panel, under Blowers. ON: water runs through it and the burner
// temperature falls; OFF: no water, the temperature rises.
lockSwitch.onclick = () => {
  interlocking = !interlocking; lockHide(); updateHeater(0); syncControls();
  if (interlocking && burnersHeld()) lockShow('Interlocking is ON', 'The burners stay OFF until a blower is running. Start a blower.');
};
coolerSwitch.onclick = () => { coolerWater = !coolerWater; syncControls();
  notify(coolerWater ? 'Cooler ON — water flows through it, the burner temperature comes down' : 'Cooler OFF — no water in it, the burner temperature goes up', true); };
{ const st = document.createElement('style'); st.textContent = `body .vent-controls section[hidden],body.vent-m3 .vent-controls .interlock,body.vent-m4 .vent-controls section:not(:first-child){display:none}body:is(.vent-m3,.vent-m4):not(.vent-compact) .vent-controls{top:auto;bottom:clamp(14px,2.4vh,calc(30px*var(--ui,1)));transform:none;gap:6px}body.vent-m3:not(.vent-compact) .vent-controls section{padding:3px 5px}.nametag.ext{display:none}body.vent-ext .nametag.ext{display:block}body.vent-ext:not(.vent-m3) .nametag.m3-only{display:none}
body.vent-ext.vent-compact .nametag.main,body.vent-ext.vent-compact .vinfo.main{display:none!important}`; document.head.append(st); }
window.__pipes = () => pipes.map(p => [p.from, p.to, p.reached, +p.fill.toFixed(2)]);
let simClock = 0;   // simulation clock (s); 1x, or the Training speed (demoSpeed)
function syncControls() {
  updatePitMeter(0);
  updateHeater(0);
  blowerSwitch.disabled = !S.running;
  const blowersOn = mode === 4 ? S.on.std : blowerEnabled;
  blowerSwitch.setAttribute('aria-checked', String(blowersOn));
  blowerSwitch.querySelector('span').textContent = blowersOn ? 'ON' : 'OFF';
  coolerSwitch.disabled = !S.running;
  coolerSwitch.setAttribute('aria-checked', String(coolerWater));
  coolerSwitch.querySelector('span').textContent = coolerWater ? 'ON' : 'OFF';
  lockSwitch.disabled = !S.running;
  lockSwitch.setAttribute('aria-checked', String(interlocking));
  lockSwitch.querySelector('span').textContent = interlocking ? 'ON' : 'OFF';
  showFanOptions();
  fanOptions.hidden = !blowerEnabled || mode === 4;
  for (const b of fanOptions.children) b.setAttribute('aria-pressed', String(S.on[b.dataset.fan]));
}
blowerSwitch.onclick = () => {
  if (mode === 4) {                                            // the switch runs Standard Blower 127 and says what still stops its air
    tapAt.std = -Infinity; parts.get('std').button.click(); syncControls();
    const shut = [['vin', '118'], ['v123', '123'], ['v58', 'the Exhaust Klinket 58'], ['v128', '128'], ['v125', '125']].filter(v => !S.open[v[0]]).map(v => v[1]);
    if (S.on.std && shut.length) lockShow('Standard blower is running', 'Open ' + shut.join(', ') + ' to let the air through.'); else lockHide();
    return;
  }
  blowerEnabled = !blowerEnabled;
  if (!blowerEnabled) {
    for (const id of ['b1', 'b2', 'std', 'exb', 'aiu']) if (S.on[id]) { tapAt[id] = -Infinity; tap(id); }
  }
  syncControls();
};
fanOptions.addEventListener('click', e => {
  const id = e.target.dataset?.fan; if (!id) return;
  tapAt[id] = -Infinity;
  parts.get(id).button.click();
});
syncControls();
// Realistic burner unit seen from above: brushed-steel housing with bolts, a glass inspection window over the
// catalyst bed with live flames, and a digital temperature display. Flame colour follows the client's bands:
// small blue flames below 40 °C, orange flames 40–70 °C, tall red-yellow flames above 70 °C.
const BAND_FX = [
  { h: 46, core: '#eaf7ff', mid: '#3c9bff', bed: ['#0b1626', '#12304e'], led: '#46a8ff', word: 'COOL' },
  { h: 112, core: '#fff3c4', mid: '#ff9418', bed: ['#1d0f05', '#5a2a08'], led: '#ffa12a', word: 'WARM' },
  { h: 168, core: '#fff7d6', mid: '#ff3216', bed: ['#260704', '#7a1608'], led: '#ff4a32', word: 'HOT' },
  { h: 0, core: '#000000', mid: '#3a3f42', bed: ['#0d0f10', '#1a1d1f'], led: '#ff4a32', word: 'OFF' }   // client: above 70 °C (red) the burners switch off
];
const steelSheet = (() => {                            // brushed steel, drawn once and reused
  const c = document.createElement('canvas'); c.width = 640; c.height = 460; const g = c.getContext('2d');
  const gr = g.createLinearGradient(0, 0, 640, 460); gr.addColorStop(0, '#c9d0d4'); gr.addColorStop(.5, '#9ea8ae'); gr.addColorStop(1, '#7d878d');
  g.fillStyle = gr; g.fillRect(0, 0, 640, 460);
  for (let i = 0; i < 900; i++) { const y = Math.random() * 460; g.strokeStyle = `rgba(${Math.random() < .5 ? '255,255,255' : '40,48,52'},${.03 + Math.random() * .05})`; g.lineWidth = 1; g.beginPath(); g.moveTo(Math.random() * 120, y); g.lineTo(520 + Math.random() * 120, y + (Math.random() - .5) * 2); g.stroke(); }
  return c;
})();
function burnerLook(p, dt) {
  const active = S.burn[p.key] && heating;
  const band = !active ? 3 : burnerT < 40 ? 0 : 1, fx = BAND_FX[band], now = performance.now(), fade = active ? 1 : 0;
  p.mat.color.set('#59646a'); p.mat.emissive.set(fx.mid); p.mat.emissiveIntensity = [0, .12, .28, 0][band] * fade;
  p.glow.material.color.set(fx.mid); p.glow.material.opacity = [.05, .22, .42, 0][band] * fade * (.85 + .15 * Math.sin(now / 160));
  const f = p.face; if (!f || now - (f.at || 0) < 70) return; f.at = now;      // ~14 fps flame animation
  const g = f.c.getContext('2d'), W = f.c.width, H = f.c.height, t = now / 1000, R = (x, y, w, h, r) => { g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r); g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath(); };
  g.clearRect(0, 0, W, H); g.save();
  R(4, 4, W - 8, H - 8, 26); g.clip(); g.drawImage(steelSheet, 0, 0, W, H); g.restore();
  R(4, 4, W - 8, H - 8, 26); g.lineWidth = 8; g.strokeStyle = '#3e474c'; g.stroke();
  for (const [x, y] of [[34, 34], [W - 34, 34], [34, H - 34], [W - 34, H - 34]]) {   // hex bolts
    const bg = g.createRadialGradient(x - 4, y - 4, 2, x, y, 15); bg.addColorStop(0, '#eef2f4'); bg.addColorStop(1, '#5d676d'); g.fillStyle = bg;
    g.beginPath(); for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g.lineTo(x + 14 * Math.cos(a), y + 14 * Math.sin(a)); } g.closePath(); g.fill(); g.strokeStyle = '#3e474c'; g.lineWidth = 2; g.stroke();
  }
  g.fillStyle = '#2f383d'; g.font = 'bold 26px Arial'; g.textAlign = 'left'; g.textBaseline = 'middle'; g.fillText(p.label, 66, 36);
  // inspection window
  const wx = 62, wy = 60, ww = W - 124, wh = 250; g.save(); R(wx, wy, ww, wh, 18); g.clip();
  const bed = g.createLinearGradient(0, wy, 0, wy + wh); bed.addColorStop(0, fx.bed[0]); bed.addColorStop(1, fx.bed[1]); g.fillStyle = bed; g.fillRect(wx, wy, ww, wh);
  g.strokeStyle = band === 1 || band === 2 ? 'rgba(255,170,90,.18)' : 'rgba(120,170,230,.16)'; g.lineWidth = 2;                   // catalyst honeycomb
  for (let row = 0, y = wy + 10; y < wy + wh; row++, y += 22) for (let x = wx + (row % 2 ? 13 : 0); x < wx + ww; x += 26) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; g.lineTo(x + 13 * Math.cos(a), y + 13 * Math.sin(a)); } g.closePath(); g.stroke(); }
  if (band === 1 || band === 2) { const hg = g.createRadialGradient(W / 2, wy + wh, 10, W / 2, wy + wh, ww * .7); hg.addColorStop(0, band === 2 ? 'rgba(255,90,30,.55)' : 'rgba(255,150,40,.35)'); hg.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = hg; g.fillRect(wx, wy, ww, wh); }
  g.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {                                                     // a row of burner nozzles with flames
    const x = wx + 42 + i * (ww - 84) / 6, base = wy + wh - 22, fl = .8 + .14 * Math.sin(t * 9 + i * 1.7) + .08 * Math.sin(t * 23 + i), h = fx.h * fl * fade, w = 16 + fx.h * .1, sway = Math.sin(t * 5 + i * 2.1) * w * .25;
    const fg = g.createLinearGradient(0, base, 0, base - h); fg.addColorStop(0, fx.core); fg.addColorStop(.35, fx.mid); fg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = fg; g.globalAlpha = .9; g.beginPath(); g.moveTo(x - w, base); g.bezierCurveTo(x - w, base - h * .45, x - w * .2 + sway, base - h * .7, x + sway * 1.6, base - h);
    g.bezierCurveTo(x + w * .2 + sway, base - h * .7, x + w, base - h * .45, x + w, base); g.closePath(); g.fill();
    g.globalAlpha = 1; g.fillStyle = '#3a3f42'; g.fillRect(x - 9, base - 2, 18, 10);
  }
  g.globalCompositeOperation = 'source-over'; g.restore();
  const glass = g.createLinearGradient(wx, wy, wx + ww, wy + wh); glass.addColorStop(0, 'rgba(255,255,255,.22)'); glass.addColorStop(.35, 'rgba(255,255,255,0)'); glass.addColorStop(.6, 'rgba(255,255,255,.07)'); glass.addColorStop(1, 'rgba(255,255,255,0)');
  R(wx, wy, ww, wh, 18); g.fillStyle = glass; g.fill(); g.lineWidth = 10; g.strokeStyle = '#2a3236'; g.stroke();
  // digital temperature display
  const dx = W / 2 - 150, dy = 328, dw = 300, dh = 104; R(dx, dy, dw, dh, 12); g.fillStyle = '#0b0f11'; g.fill(); g.lineWidth = 5; g.strokeStyle = '#2a3236'; g.stroke();
  g.textAlign = 'center'; g.fillStyle = fx.led; g.shadowColor = fx.led; g.shadowBlur = 18; g.font = 'bold 74px "Courier New", monospace'; g.fillText(burnerReading(p.key) + '°C', W / 2 - 18, dy + dh / 2 + 4);
  g.shadowBlur = 0; g.font = 'bold 22px Arial'; g.fillText(fx.word, dx + dw - 40, dy + 24);
  f.tex.needsUpdate = true;
}


// ---- i on the burners, cooler and filter (blowers and batteries already have theirs)
function infoCard(title, text, rows) {
  const w = document.createElement('div'); w.className = 'vinfo-card'; w.setAttribute('role', 'dialog'); w.setAttribute('aria-label', title);
  const draw = () => '<div><h2>' + title + '</h2><p>' + text + '</p><dl>' + rows().map(([a, b]) => '<dt>' + a + '</dt><dd>' + b + '</dd>').join('') + '</dl><button type="button">Close</button></div>';
  w.innerHTML = draw(); document.body.append(w); const t = setInterval(() => { const sc = w.querySelector('dl'); if (sc) sc.outerHTML = '<dl>' + rows().map(([a, b]) => '<dt>' + a + '</dt><dd>' + b + '</dd>').join('') + '</dl>'; }, 400);
  const close = () => { clearInterval(t); w.remove(); }; w.addEventListener('click', e => { if (e.target === w || e.target.tagName === 'BUTTON') close(); });
}
const tempWord = t => t < 40 ? 'Blue · below 40 °C' : t <= 70 ? 'Orange · 40–70 °C' : 'Red · above 70 °C';
const MORE_INFO = [
  ['h1', 752, 380, () => infoCard('H₂ burner 1', 'Catalytic hydrogen burner. Pit air passes through it after FLAP 103 and the hydrogen given off by the batteries is recombined with oxygen, which heats the air.', () => [['Temperature', burnerReading('a') + ' °C'], ['Colour', heating && S.burn.a && burnerT > 0 ? tempWord(burnerT) : 'Off'], ['Air through it', Math.round(flows.qa) + ' m³/h'], ['Flap 103', S.flap.a ? 'OPEN' : 'CLOSED']])],
  ['h2', 582, 545, () => infoCard('H₂ burner 2', 'Second catalytic hydrogen burner, in parallel with burner 1 behind its own FLAP 103.', () => [['Temperature', burnerReading('b') + ' °C'], ['Colour', heating && S.burn.b && burnerT > 0 ? tempWord(burnerT) : 'Off'], ['Air through it', Math.round(flows.qb) + ' m³/h'], ['Flap 103', S.flap.b ? 'OPEN' : 'CLOSED']])],
  ['clr', 960, 470, () => infoCard('Cooler', 'Air cooler after the burners. It takes the heat added by the burners back out before the air reaches blowers 1 and 2 (valves 109 / 110).', () => [['Air through it', Math.round(flows.qm) + ' m³/h'], ['Cooler', coolerWater ? 'ON' : 'OFF'], ['Outlet temperature', Math.round(coolerWater ? S.pit.Tcool : Math.max(S.pit.Tcool, burnerT)) + ' °C'], ['Air velocity (V)', flows.velocity.toFixed(1) + ' m/s']])],
  ['flt', 440, 720, () => infoCard('Filter', 'Filter on the suction line after valve 122. It cleans the pit air before the H₂ burners.', () => [['Valve 122', S.open.v122 ? 'OPEN' : 'CLOSED'], ['Air through it', Math.round(flows.qm) + ' m³/h']])]
].map(([id, x, y, open]) => { const b = document.createElement('button'); b.className = 'vinfo'; b.setAttribute('aria-label', id + ' details'); b.innerHTML = '<span>i</span>'; b.addEventListener('click', open); labelsRoot.append(b); return { id, x, y, button: b }; });
SPOTS.push(...MORE_INFO);
for (const o of SPOTS) if (!o.id.startsWith('cells')) o.button.classList.add('main');
const EXT_SPOTS = new Set(['exb', 'std', 'aiu']);
SPOTS.push(...[['exb', -50, 305, () => blowerView('exb', 'Exhaust Blower', () => flows.exq)], ['std', -60, SUC + 108, () => blowerView('std', 'Standard Blower 127', () => flows.m3)],
  ['aiu', AIU_X + 105, AIU_Y + 48, () => blowerView('aiu', 'Air Induction Unit blower', () => flows.aiuQ)]].map(([id, x, y, open]) => { const b = document.createElement('button'); b.className = 'vinfo'; b.setAttribute('aria-label', id + ' details'); b.innerHTML = '<span>i</span>'; b.addEventListener('click', open); labelsRoot.append(b); return { id, x, y, button: b }; }));

// ---- ventilation modes 1, 2 and 5 (3 and 4 follow with the engine-room section)
// Mode 1 · closed: 103 open (everything else shut) → one blower: 109 + Blower 1 or 110 + Blower 2 → 114 → 117 → 122 → crack 114.
// Mode 2 · into compartment: Mode 1, then open 118.   Mode 5 · urgent dive: Mode 1, then open 134 and start the galley blower.
let crack114 = false, crack126 = false, modeWarned = '';
const pair = () => (S.open.v109 && S.on.b1) || (S.open.v110 && S.on.b2);
const MODE1 = [
  ['Open 103 (done when the mode is chosen)', () => S.flap.a || S.flap.b, ['fa', 'fb']],
  ['Open 109 (for Blower 1) or 110 (for Blower 2)', () => S.open.v109 || S.open.v110, ['v109', 'v110']],
  ['Run the matching blower — 109 → Blower 1, 110 → Blower 2', pair, () => S.open.v109 ? ['b1'] : S.open.v110 ? ['b2'] : ['b1', 'b2']],
  ['Open 114', () => S.open.v114, ['v114']],
  ['Open 117', () => S.open.v117, ['v117']],
  ['Open 122', () => S.open.v122, ['v122']],
  ['Crack 114 open — tap 114 again', () => crack114, ['v114']]
];
// Mode 3: the client's photo of 26 Dec 2026 ("mode3 should be like this") overrides the document's 128, 125 and 127 for this mode:
// 118, 123 and 103 open with the mode, then Klinket 58, the exhaust blower's two valves, the Klinket, the Supply and the Exhaust blower.
// Mode 4: the client's photo of 26 Dec 2026 ("mode-4"): 118, 123, Klinket 58, 128, 125, then Standard Blower 127. 126 is not used in either.
const MODE3 = [
  ['Open 118, 123 and 103 (done when the mode is chosen)', () => S.open.vin && S.open.v123 && (S.flap.a || S.flap.b), () => !S.open.vin ? ['vin'] : !S.open.v123 ? ['v123'] : ['fa', 'fb']],
  ['Open the Klinket 58', () => S.open.v58, ['v58']],
  ['Open the exhaust blower inlet valve', () => S.open.vexA, ['vexA']], ['Open the exhaust blower outlet valve', () => S.open.vexB, ['vexB']],
  ['Open the Klinket', () => S.open.kl, ['kl']],
  ['Start the Supply Blower', () => S.on.aiu, ['aiu']], ['Start the Exhaust Blower', () => S.on.exb, ['exb']]
];
const MODE4 = [
  ['Open 118', () => S.open.vin, ['vin']], ['Open 123', () => S.open.v123, ['v123']], ['Open the Klinket 58', () => S.open.v58, ['v58']],
  ['Open 128', () => S.open.v128, ['v128']], ['Open 125', () => S.open.v125, ['v125']], ['Start the Standard Blower 127', () => S.on.std, ['std']]
];
const MODES = {
  3: { name: 'Supply & exhaust', title: 'Mode 3 · Ventilation of battery by supply and exhaust blower', steps: MODE3 },
  4: { name: 'Standard blower', title: 'Mode 4 · Ventilation of battery by standard blower', steps: MODE4, note: 'In the tubes, 250 litres per minute. At the outlet, 50 litres per minute' },
  1: { name: 'Closed cycle', title: 'Mode 1 · Ventilation of battery (closed cycle)', steps: MODE1 },
  2: { name: 'Into compt', title: 'Mode 2 · Ventilation of battery into compartment', steps: [...MODE1, ['Open 118 — air from outside', () => S.open.vin, ['vin']]] },
  5: { name: 'Mixed Regime', title: 'Mode 5 · Ventilation of battery during urgent dive (Mixed Regime)', steps: [...MODE1, ['Open 134', () => S.open.v134, ['v134']], ['Start the galley blower', () => S.on.bg, ['bg']]] }
};
function progress() { const st = MODES[mode]?.steps || []; let i = 0; while (i < st.length && st[i][1]()) i++; return { st, i }; }
// Client, 26 Dec 2026: every mode starts fresh. Nothing of the mode before it stays: valves, blowers, air, heat, vacuum, SHIVAI's chat and voice.
let preparing = false;
function freshStart() {
  allOff(); Object.assign(heater, newHeater()); burnerT = 0; heating = false; airLit.a = airLit.b = false; Object.assign(S.pit, initial().pit);
  for (const p of parts.values()) if (p.type === 'blower') p.speed = 0;
  for (const k in S.set) S.set[k] = 1;
}
function chooseMode(m) {
  mode = m; crack114 = crack126 = false; modeWarned = processWrong = ''; freshStart(); S.running = true; showRunState(); syncControls();
  if (m !== 4) { S.flap.a = S.flap.b = true; for (const id of ['fa', 'fb']) parts.get(id).bladeTarget = 0; }      // 103 opens (Modes 1, 2, 3, 5), all other ports shut
  if (m === 3) for (const k of ['vin', 'v123']) { S.open[k] = true; const p = [...parts.values()].find(q => q.type === 'valve' && q.key === k); if (p?.wheel) p.wheelTarget = p.openAngle; }   // client: 118, 123 and 103 open with Mode 3
  notify(MODES[m].title + (m === 4 ? ' — all ports closed' : ' — 103 opened, all other ports closed'), true); drawModes(); drawModeBar();
  if (!preparing) window.dispatchEvent(new Event('ins-new-session'));
  document.querySelectorAll('.port-no').forEach((el, i) => { if (PORTS[i][0] === 'fa' || PORTS[i][0] === 'fb') { el.classList.remove('flash'); void el.offsetWidth; el.classList.add('flash'); } });
}
const modesEl = document.createElement('div'); modesEl.className = 'vcard modes'; modesEl.setAttribute('role', 'region'); modesEl.setAttribute('aria-label', 'Ventilation modes');
pin(modesEl, 1180, 905);
const tapTips = [];
function drawModes() {
  const { st, i } = progress(), m = MODES[mode]; modesEl.style.display = m ? '' : 'none';
  const tab = (k, name, dis) => '<button type="button" data-m="' + k + '"' + (mode == k ? ' class="on"' : '') + (dis ? ' disabled title="Comes with the engine-room section"' : '') + '>Mode ' + k + '<small>' + name + '</small></button>';
  let html = '<h3>BATTERY VENTILATION SYSTEMS' + (m ? ' · MODE ' + mode : '') + '</h3>';
  if (!S.running) html += '<div class="hint">Press ▶ Start, then choose a mode (1–5) at the top of the screen.</div>';
  else if (!m) html += '<div class="hint">Choose a mode at the top of the screen: Mode 1, 2, 3, 4 or 5.</div>';
  else {
    html += '<div class="hint">' + m.title + '</div><div class="cur">' + (i < st.length ? '<b>Step ' + (i + 1) + ' / ' + st.length + '</b> ' + st[i][0] : '') + '</div><div class="dots">' + st.map((_, k) => '<i class="' + (k < i ? 'd' : k === i ? 'n' : '') + '"></i>').join('') + '</div>';
    const bad = wrongProcess();
    html += bad ? (WARNINGS ? '<div class="msg bad">⚠ ' + bad + '</div>' : '') : i >= st.length ? '<div class="msg ok">✓ ' + m.title.split(' · ')[1] + ' — complete' + (m.note ? '<br>' + m.note : '') + '</div>' : '';
  }
  if (html !== modesEl._html) { modesEl._html = html; modesEl.innerHTML = html; modesEl.querySelectorAll('[data-m]').forEach(b => b.onclick = () => chooseMode(+b.dataset.m)); }
  // pulse the part(s) to touch next
  const nextIds = m && i < st.length ? (typeof st[i][2] === 'function' ? st[i][2]() : st[i][2]) : [];
  for (const p of parts.values()) p.button.classList.toggle('next', nextIds.includes(p.id));
  const text = m && i < st.length ? st[i][0].replace(/ \(done.*\)/, '') : '';
  nextIds.forEach((id, k) => { let c = tapTips[k]; if (!c) { c = tapTips[k] = document.createElement('div'); c.className = 'tap-tip'; labelsRoot.append(c); c._a = pin(c, 0, 0); }
    const part = parts.get(id), below = k > 0; c.classList.toggle('below', below); c._a.x = part.x; c._a.y = below ? part.y + part.size * .55 + 48 : part.y - part.size * .55 - 30; const h = '<b>👆 TAP HERE</b><span>' + text + '</span>'; if (c.innerHTML !== h) c.innerHTML = h; c.style.display = ''; });
  for (let k = nextIds.length; k < tapTips.length; k++) tapTips[k].style.display = 'none';
  for (const c of tapTips) if (c.style.display !== 'none') { const [sx, sy] = screenPoint(c._a.x, c._a.y, 80); c.style.left = sx + 'px'; c.style.top = sy + 'px'; }
}
function wrongProcess() {
  if (!mode) return '';
  if (S.on.b1 && S.on.b2) return 'Both blowers running — operate a single blower (1 or 2).';
  if (S.open.v109 && S.on.b2 && !S.open.v110) return 'Wrong process: 109 is open but Blower 2 is running — 109 goes with Blower 1.';
  if (S.open.v110 && S.on.b1 && !S.open.v109) return 'Wrong process: 110 is open but Blower 1 is running — 110 goes with Blower 2.';
  if (S.open.v109 && S.open.v110) return 'Open only one of 109 / 110 for the single running blower.';
  return '';
}
// a tap out of order is still carried out, but flagged as the wrong step
let processWrong = '';
function showWrongProcess() {                                  // client document: both blowers may be run, but a warning says it is the wrong process
  const bad = wrongProcess(); if (bad === processWrong) return; processWrong = bad;
  if (bad) lockShow('Wrong process', bad.replace(/^Wrong process: /, '').replace(/^./, c => c.toUpperCase())); else lockHide();
}
function checkStep(id, wasOn) {
  if ([1, 2, 5].includes(mode)) showWrongProcess();
  if (!mode) return;
  const { st, i } = progress(); if (i >= st.length) { const bad = wrongProcess(); if (bad) warn('⚠ ' + bad); return; }
  const want = typeof st[i][2] === 'function' ? st[i][2]() : st[i][2];
  const bad = wrongProcess();
  if (bad) warn('⚠ ' + bad);
  else if (!wasOn && !want.includes(id) && !st.slice(0, i).some(s => (typeof s[2] === 'function' ? s[2]() : s[2]).includes(id))) warn('⚠ Wrong step — next: ' + st[i][0]);
}
const USES = { 3: ['fa', 'fb', 'vin', 'v123', 'v58', 'vexA', 'vexB', 'kl'], 4: ['vin', 'v123', 'v58', 'v128', 'v125'], 1: ['fa', 'fb', 'v109', 'v110', 'v114', 'v117', 'v122'], 2: ['fa', 'fb', 'v109', 'v110', 'v114', 'v117', 'v122', 'vin'], 5: ['fa', 'fb', 'v109', 'v110', 'v114', 'v117', 'v122', 'v134'] };
const modeBar = document.createElement('div'); modeBar.className = 'mode-bar'; modeBar.setAttribute('role', 'toolbar'); modeBar.setAttribute('aria-label', 'Ventilation mode');
modeBar.innerHTML = '<div class="ml">VENTILATION<br>MODE</div><div class="seg">' + [[1, 'Closed cycle'], [2, 'Into compartment'], [3, 'Supply & exhaust'], [4, 'Standard blower'], [5, 'Mixed Regime']].map(([k, n]) => '<button type="button" data-m="' + k + '"' + (MODES[k] ? '' : ' class="soon"') + '><b>' + k + '</b><span>Mode ' + k + '<small>' + n + '</small></span></button>').join('') + '</div>';
const MB_AT = { normal: [-40, 775], ext: [2085, 820] }, modeAnchor = pin(modeBar, ...MB_AT.normal);
modeBar.querySelectorAll('button').forEach(b => b.onclick = () => { const k = +b.dataset.m; if (!MODES[k]) { notify('Mode ' + k + ' will be added with the engine-room section.', true); return; } chooseMode(k); });
function setExt(on) {
  extOn = on; document.body.classList.toggle('vent-ext', on); [modeAnchor.x, modeAnchor.y] = on ? MB_AT.ext : MB_AT.normal; extGroup.visible = on; baseGroup.visible = !on;
  for (const p of parts.values()) if (p.tag === 'ext' && p.button) p.button.style.display = on ? '' : 'none';
  for (const o of SPOTS) if (EXT_SPOTS.has(o.id)) o.button.style.display = on ? '' : 'none';
  document.querySelectorAll('.port-no').forEach((el, i) => { const id = PORTS[i][0]; if (parts.get(id)?.tag === 'ext') el.style.display = on ? '' : 'none'; });
  fitToLabels();
}
// Client: on this screen the modes are chosen from a selector in the header (the floating mode card is not shown).
const modeSel = document.createElement('label'); modeSel.className = 'mode-select';
modeSel.innerHTML = '<span>MODE</span><select aria-label="Ventilation mode"><option value="">Select mode…</option>' + [[1, 'Closed cycle'], [2, 'Into compartment'], [3, 'Supply & exhaust'], [4, 'Standard blower'], [5, 'Mixed Regime']].map(([k, n]) => '<option value="' + k + '">Mode ' + k + ' · ' + n + '</option>').join('') + '</select>';
document.querySelector('header .top-actions')?.prepend(modeSel);
const modeSelect = modeSel.querySelector('select');
modeSelect.addEventListener('change', () => { if (modeSelect.value) chooseMode(+modeSelect.value); });
{ const st = document.createElement('style'); st.textContent = `
.mode-bar{display:none!important}
.vcard.modes{display:none!important}
.tap-tip{display:none!important}
.mode-select{display:flex;align-items:center;gap:10px;margin-right:6px;font:700 13px Arial,sans-serif;letter-spacing:.14em;color:#4a7088}
.mode-select select{-webkit-appearance:none;appearance:none;min-height:52px;min-width:clamp(210px,14vw,calc(320px*var(--ui,1)));padding:0 44px 0 16px;border-radius:12px;border:2px solid #1d4f6e;background:#fff url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%231d4f6e' stroke-width='2.4' fill='none'/%3E%3C/svg%3E") no-repeat right 16px center;color:#1d4f6e;font:700 clamp(14px,.95vw,calc(22px*var(--ui,1))) Arial,sans-serif;letter-spacing:0;cursor:pointer;box-shadow:0 4px 14px #12405e1f;transition:border-color .2s,box-shadow .2s}
.mode-select select:hover{box-shadow:0 0 0 4px #1d4f6e22,0 4px 14px #12405e1f}
.mode-select select:focus-visible{outline:3px solid #1f7fbf;outline-offset:2px}
.mode-select.on select{background-color:#1d4f6e;color:#fff;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%23ffffff' stroke-width='2.4' fill='none'/%3E%3C/svg%3E")}
.mode-select option{color:#173f57;background:#fff}
@media(max-width:1500px){.mode-select span{display:none}.mode-select select{min-width:190px}}
@media(max-width:1399px){header .header-title{display:none!important}}`; document.head.append(st); }
// Client: "match Circuit 1" - same navy header, pill tabs, Start/Pause colours and white name-tag port numbers (no coloured fill).
{ const st = document.createElement('style'); st.textContent = `
.mode-select{color:#8fc8e8}
.mode-select select{border-color:#ffffff55;background-color:#ffffff;color:#0f2a3d}
.mode-select.on select{background-color:#fff;color:#0f2a3d;border-color:#fff;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9'%3E%3Cpath d='M1 1l6 6 6-6' stroke='%231d4f6e' stroke-width='2.4' fill='none'/%3E%3C/svg%3E")}
.port-no{background:#ffffffec!important;color:#123a52!important;border:1px solid #cfdde7!important;border-left:.28em solid #1f7fbf!important;border-radius:.45em;box-shadow:0 .2em .6em #12405e22;padding:.16em .4em .16em .34em}
.port-no.dim{opacity:.55!important}
.port-no.is-open{background:#ffffffec!important;border-left-color:#16a34a!important;color:#0f6b36!important;opacity:1!important}
.port-no.is-crack{background:#ffffffec!important;border-left-color:#d98a14!important;color:#9a5a06!important;opacity:1!important}
.port-no.use{background:#ffffffec!important;scale:1.06;border-left-color:#1f7fbf!important;color:#0f4566!important;box-shadow:0 0 0 .18em #1f7fbf55,0 .2em .6em #12405e22}`; document.head.append(st); }
function drawModeBar() {
  if (modeSelect.value !== String(mode || '')) modeSelect.value = mode ? String(mode) : ''; modeSel.classList.toggle('on', !!mode);
  document.body.classList.toggle('vent-m3', mode === 3);
  if ((mode === 3 || mode === 4) !== extOn) setExt(mode === 3 || mode === 4);
  modeBar.classList.toggle('show', S.running); 
  modeBar.querySelectorAll('button').forEach(b => b.classList.toggle('on', +b.dataset.m === mode));
  const use = USES[mode] || null;
  document.querySelectorAll('.port-no').forEach((el, i) => {
    const [id, n] = PORTS[i], part = id && parts.get(id), on = !!(part && S.running && isOn(part)), cr = on && ((id === 'v114' && crack114) || (id === 'v126' && crack126));
    if (id === 'v114' || id === 'v117' || id === 'vin') {
      part.button.setAttribute('aria-pressed', cr ? 'mixed' : String(on));
    }
    el.classList.toggle('use', !!use && use.includes(id)); el.classList.toggle('dim', !!use && !use.includes(id));
    el.classList.toggle('is-open', on && !cr); el.classList.toggle('is-crack', cr);
    const html = n + (cr ? '<em>CRACKED</em>' : on ? '<em>OPEN</em>' : '');
    if (el.innerHTML !== html) el.innerHTML = html;
  });
}
setInterval(() => { drawModes(); drawModeBar(); }, 250); drawModes(); drawModeBar();

// ---------------------------------------------------------------- layout and screen positions
const v3 = new T.Vector3();
function screenPoint(x, y, h = PIPE_Y) { v3.copy(P(x, y, h)).project(camera); return [(v3.x + 1) / 2 * host.clientWidth, (1 - v3.y) / 2 * host.clientHeight]; }
let pxPerUnit = 1, fitPad = { l: 0, r: 0, t: 0, b: 0 };
// Room kept clear beside the drawing: the switches on the left (the engine-room view has a free corner for them under the
// engine room, so nothing is kept there) and the zoom buttons on the right.
const leftStrip = () => circuit.clientWidth > 740 && !extOn && !controls.hidden ? controls.offsetWidth + controls.offsetLeft + 10 : 0;
const rightStrip = () => { const z = document.querySelector('.zoom-ctl'); if (circuit.clientWidth <= 740 || !z) return 0; const c = circuit.getBoundingClientRect(), b = z.getBoundingClientRect(); let keep = b.width && b.left > c.left && b.left < c.right ? c.right - b.left + 6 : 0;
  const y = extOn && document.querySelector('#cherry-bubble')?.getBoundingClientRect(); if (y && y.width && y.bottom > c.top + 8) keep = Math.max(keep, c.right - y.left);   // SHIVAI's button, when it has no room in the header
  return keep; };
function layout() {
  const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
  if (renderer.getPixelRatio() !== sharpRatio()) renderer.setPixelRatio(sharpRatio());
  renderer.setSize(w, h);
  let [PW, PH, cx, cz] = extOn ? [2400 * XS, 1650, (725 - 1000) * XS, 722 - 786] : [1910 * XS, 1300, (950 - 1000) * XS, 897 - 786];
  document.body.classList.toggle('vent-compact', circuit.clientWidth <= 740);
  const left = leftStrip(), right = rightStrip();
  const aspect = (w - left - right) / h;
  PW += fitPad.l + fitPad.r; PH += fitPad.t + fitPad.b; cx += (fitPad.r - fitPad.l) / 2; cz += (fitPad.b - fitPad.t) / 2;   // room for labels that stick out past the drawing
  let hw, hh; if (aspect > PW / PH) { hh = PH / 2; hw = hh * aspect; } else { hw = PW / 2; hh = hw / aspect; }
  // Reserve a left strip for the switches without moving the touch targets off the model.
  const reserve = left * hh / h, reserveR = right * hh / h;
  hw += reserve + reserveR;
  cx += reserveR - reserve;
  const hw0 = hw, hh0 = hh; hw /= Z.z; hh /= Z.z; Z.px = Math.max(-hw0 * (1 - 1 / Z.z), Math.min(hw0 * (1 - 1 / Z.z), Z.px)); Z.py = Math.max(-hh0 * (1 - 1 / Z.z), Math.min(hh0 * (1 - 1 / Z.z), Z.py));   // zoom / pan
  Object.assign(camera, { left: cx + Z.px - hw, right: cx + Z.px + hw, top: -(cz + Z.py) + hh, bottom: -(cz + Z.py) - hh }); camera.updateProjectionMatrix(); backdrop.fit();
  pxPerUnit = h / (2 * hh);
  // Keep full-width targets but split their shared edge halfway between 117 and 118.
  const shift = Math.max(0, (44 - (parts.get('vin').x - parts.get('v117').x) * XS * pxPerUnit) / 2);
  for (const p of parts.values()) {
    const [x, sy] = screenPoint(p.x, p.y), s = Math.max(44, p.size * pxPerUnit);
    const sx = x + (p.id === 'v117' ? -shift : p.id === 'vin' ? shift : 0);
    Object.assign(p.button.style, { left: sx + 'px', top: sy + 'px', width: s + 'px', height: s + 'px', minWidth: '44px', minHeight: '44px' });
  }
  for (const o of SPOTS) { const [sx, sy] = screenPoint(o.x, o.y, 80); Object.assign(o.button.style, { left: sx + 'px', top: sy + 'px' }); }
  for (const a of anchored) { const [sx, sy] = screenPoint(a.x, a.y, 80); Object.assign(a.el.style, { left: sx + 'px', top: sy + 'px' }); }
  // port tags: sit a fixed gap outside their valve, on the side drawn, and grow AWAY from it (adding "OPEN" never covers the valve)
  for (const a of anchored) {
    const p = a.port && parts.get(a.port); if (!p) continue;
    const dx = a.x - p.x, dy = a.y - p.y, r = p.size / 2 + 16, horiz = Math.abs(dx) >= Math.abs(dy);
    const corner = Math.min(Math.abs(dx), Math.abs(dy)) > .6 * Math.max(Math.abs(dx), Math.abs(dy)), sgx = Math.sign(dx || 1), sgy = Math.sign(dy || 1);
    if (corner) {                                          // diagonal: tag's near corner tucked off the valve's corner, clear of both pipe runs
      const [sx, sy] = screenPoint(p.x + sgx * (p.size * .35 + 10) / XS, p.y + sgy * (p.size / 2 + 10), 80);
      Object.assign(a.el.style, { left: sx + 'px', top: sy + 'px', transform: 'translate(' + (sgx > 0 ? '0' : '-100%') + ',' + (sgy > 0 ? '0' : '-100%') + ')' }); continue;
    }
    const [sx, sy] = horiz ? screenPoint(p.x + sgx * r / XS, p.y, 80) : screenPoint(p.x, p.y + sgy * r, 80);
    Object.assign(a.el.style, { left: sx + 'px', top: sy + 'px', transform: horiz ? (dx >= 0 ? 'translate(0,-50%)' : 'translate(-100%,-50%)') : (dy >= 0 ? 'translate(-50%,0)' : 'translate(-50%,-100%)') });
  }
  circuit.style.setProperty('--k', String(pxPerUnit));
  placeCoach();
}
// SHIVAI's button sits in the free part of the header, so it no longer covers the E/R valve at the end of the top line.
function placeCoach() {
  const b = document.querySelector('#cherry-bubble'), m = document.querySelector('.mode-select')?.getBoundingClientRect();
  if (!b || !m) return;
  const left = Math.max(0, ...[...document.querySelectorAll('header a, header button, header img, .header-title')].map(e => e.getBoundingClientRect()).filter(r => r.width && r.left < m.left - 60).map(r => r.right));
  const ui = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--ui')) || 1, need = 142 * ui + 28;
  const fits = innerWidth > 740 && m.width && m.left - left >= need;
  b.style.right = fits ? innerWidth - m.left + 14 + 'px' : ''; b.style.top = fits ? m.top + m.height / 2 - 26 * ui + 'px' : '';
}
setExt(false);                                            // start in the normal view (needs the layout helpers above)
// widen the view just enough that every label and tag stays inside the screen (only at the normal, un-zoomed view)
function fitToLabels() {
  fitToLabels2(); declutter();
}
function fitToLabels2() {
  fitPad = { l: 0, r: 0, t: 0, b: 0 }; layout(); if (Z && Z.z > 1.001) return;
  for (let pass = 0; pass < 2; pass++) {
    const c = circuit.getBoundingClientRect(), o = { l: 0, r: 0, t: 0, b: 0 }, M = 14;
    for (const e of circuit.querySelectorAll('#labels > *')) {
      if (e.offsetParent === null) continue; const r = e.getBoundingClientRect(); if (!r.width) continue;
      o.l = Math.max(o.l, c.left + M + leftStrip() - r.left); o.r = Math.max(o.r, r.right - (c.right - M - rightStrip())); o.t = Math.max(o.t, c.top + M - r.top); o.b = Math.max(o.b, r.bottom - (c.bottom - M));
    }
    if (o.l + o.r + o.t + o.b < 1) break;
    const k = 1 / pxPerUnit; for (const s of 'lrtb') fitPad[s] += o[s] * k * 1.05; layout();
  }
}
// Keep the name tags clear of every other label (port numbers, i buttons, cards, each other) at any screen size: the drawing
// shrinks with the screen but text has a minimum size, so tags are nudged to the nearest free spot beside their part.
function declutter() {
  const tags = [...circuit.querySelectorAll('#labels > .nametag')].filter(t => t.offsetParent);
  const box = r => ({ l: r.left, r: r.right, t: r.top, b: r.bottom });
  const obst = [...circuit.querySelectorAll('#labels > .port-no, #labels > .vinfo, #labels > .vcard, .vent-controls')].filter(e => e.offsetParent && e.getBoundingClientRect().width).map(e => box(e.getBoundingClientRect()));
  const hit = (a, b, pad = 3) => a.l < b.r + pad && b.l < a.r + pad && a.t < b.b + pad && b.t < a.b + pad;
  const c = circuit.getBoundingClientRect(), placed = [];
  for (const t of tags) {
    const ox = +t.dataset.dx || 0, oy = +t.dataset.dy || 0, r0 = t.getBoundingClientRect(); if (!r0.width) continue;
    const base = { l: r0.left - ox, r: r0.right - ox, t: r0.top - oy, b: r0.bottom - oy }, h = base.b - base.t;
    const free = (dx, dy) => { const q = { l: base.l + dx, r: base.r + dx, t: base.t + dy, b: base.b + dy };
      return q.l >= c.left + 4 && q.r <= c.right - 4 && q.t >= c.top + 4 && q.b <= c.bottom - 4 && !obst.some(o => hit(q, o)) && !placed.some(o => hit(q, o)); };
    let best = free(0, 0) ? [0, 0] : null;
    for (let d = 4; !best && d <= 28; d += 4) for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]) { if (free(dx * d, dy * d)) { best = [dx * d, dy * d]; break; } }
    const [dx, dy] = best || [0, 0];
    if (dx !== ox || dy !== oy) { t.dataset.dx = dx; t.dataset.dy = dy; t.style.translate = dx + 'px ' + dy + 'px'; }
    placed.push({ l: base.l + dx, r: base.r + dx, t: base.t + dy, b: base.b + dy });
  }
  // i buttons that still sit under a port number are nudged clear of it (and of the name tags)
  const fixed = [...circuit.querySelectorAll('#labels > .port-no, #labels > .vcard, .vent-controls')].filter(e => e.offsetParent && e.getBoundingClientRect().width).map(e => box(e.getBoundingClientRect()));
  const infos = [...circuit.querySelectorAll('#labels > .vinfo')].filter(e => e.offsetParent);
  for (const t of infos) {
    const ox = +t.dataset.dx || 0, oy = +t.dataset.dy || 0, r0 = t.getBoundingClientRect(); if (!r0.width) continue;
    const base = { l: r0.left - ox, r: r0.right - ox, t: r0.top - oy, b: r0.bottom - oy };
    const free = (dx, dy) => { const q = { l: base.l + dx, r: base.r + dx, t: base.t + dy, b: base.b + dy };
      return !fixed.some(o => hit(q, o, 8)) && !placed.some(o => hit(q, o, 4)); };
    let best = free(0, 0) ? [0, 0] : null;
    for (let d = 4; !best && d <= 260; d += 4) for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0], [-1, -1], [1, -1], [-1, 1], [1, 1]]) { if (free(dx * d, dy * d)) { best = [dx * d, dy * d]; break; } }
    const [dx, dy] = best || [0, 0];
    if (dx !== ox || dy !== oy) { t.dataset.dx = dx; t.dataset.dy = dy; t.style.marginLeft = dx + 'px'; t.style.marginTop = dy + 'px'; }
    placed.push({ l: base.l + dx, r: base.r + dx, t: base.t + dy, b: base.b + dy });
  }
}
setInterval(() => { if (!document.hidden) declutter(); }, 400);
let lastDeclutter = 0;
new ResizeObserver(fitToLabels).observe(host);
window.visualViewport?.addEventListener('resize', fitToLabels);
layout(); requestAnimationFrame(fitToLabels); setTimeout(fitToLabels, 1500); new ResizeObserver(placeCoach).observe(modeSel);
Z = attachZoom(renderer.domElement, { worldPerPx: () => 1 / pxPerUnit, apply: layout });   // client: zoom + pan

// ---------------------------------------------------------------- loop
const tmpC = new T.Color();
const flowOf = key => typeof key === 'function' ? key(flows) : key === 'pitIn' ? flows.inlet + flows.recirc : key === 'out' ? flows.out : flows[key] || 0;
let last = 0;
function frame(now) {
  if (!flangeMeshes) buildFlanges();
  const dt = Math.min(.05, Math.max(0, last ? (now - last) / 1000 : .016)) * demoSpeed.rate; last = Math.max(last, now); simClock += dt;   // speed setting scales the whole simulation
  for (const p of parts.values()) if (p.type === 'blower') {                         // spin up / coast down
    const target = S.on[p.key] ? S.set[p.key] : 0, tau = target > p.speed ? SPIN_UP_S : COAST_S;
    p.speed += (target - p.speed) * (1 - Math.exp(-dt / tau)); if (!target && p.speed < .002) p.speed = 0;
    p.angle += p.speed * MAX_REV_PER_S * Math.PI * 2 * dt; if (p.rotor) p.rotor.rotation.x = p.angle;
  }
  const sp = k => S.on[k] ? parts.get(k).speed : 0;                                // a stopped blower moves no air
  flows = ventFlows({ open: S.open, flap: S.flap, speed: { b1: sp('b1'), b2: sp('b2'), bg: sp('bg') } });
  const path3 = S.open.v123 && S.open.v58 && S.open.v128 && S.open.v125;
  flows.m3 = S.on.std && path3 ? 250 * sp('std') : 0; flows.ex = flows.m3 && crack126 ? 50 : 0; flows.co2 = S.on.std && S.open.v129 ? 120 * sp('std') : 0;
  flows.exq = S.on.exb && S.open.vexA && S.open.vexB && S.open.v58 && S.open.v123 ? 200 * sp('exb') : 0; flows.aiuQ = S.on.aiu && S.open.kl ? 250 * sp('aiu') : 0;
  if (crack114 && S.open.v114 && S.open.v117) { flows.toCompt = flows.qm * .2; flows.recirc = flows.qm - flows.toCompt; }
  if (now - lastDeclutter > 350) { lastDeclutter = now; declutter(); }
  updatePitMeter(dt);
  updateHeater(dt);
  coolerLook(S.running && coolerWater);
  const litBurners = { a: heating && S.burn.a, b: heating && S.burn.b };
  stepPit(S.pit, flows, S.running ? dt * SIM_SPEED / 3600 : 0, dt, S.running, litBurners);
  S.pit.Ta = burnerReading('a');
  S.pit.Tb = burnerReading('b');
  reach();

  // pipes and arrows
  const dirty = tmpC.copy(AIR.dirty), px = pxPerUnit * renderer.getPixelRatio();
  const airflowDt = dt * AIRFLOW_PLAYBACK_RATE;
  const airflowTime = simClock * 1000 * AIRFLOW_PLAYBACK_RATE;
  advanceFront(pipes, airSources(), airflowDt, FILL_SPEED);   // client, 25 Dec 2026: air travels pipe by pipe from where it enters, never starting in the middle
  for (const p of pipes) pipeUpdate(p, airflowDt, p.reached ? flowOf(p.key) : 0, p.air === 'dirty' ? dirty : AIR[p.air], px, airflowTime);
  joinFlows();
  const pulse = .55 + .35 * Math.sin(airflowTime / 260);
  for (const a of arrows) {
    if (a.glide) { const run = flowOf(a.key) > 1, ph = (airflowTime / 2600) % 1;      // slow glide toward the motor, fading in and out — only while it draws air
      if (!run) { a.g.position.x = a.x0; a.m.opacity = .25; continue; }
      a.g.position.x = a.x0 - 40 + ph * 70; a.m.opacity = .95 * Math.sin(ph * Math.PI); continue; }
    a.m.opacity = flowOf(a.key) > 1 && arrivedAt(a, a.g.position) ? pulse : .3;
  }

  // valve wheels, flap blades, burners, lamps
  for (const p of parts.values()) {
    if (p.wheel) p.wheel.rotation.y += (p.wheelTarget - p.wheel.rotation.y) * Math.min(1, dt * 6);
    if (p.blade) p.blade.rotation.y += (p.bladeTarget - p.blade.rotation.y) * Math.min(1, dt * 6);
    if (p.type === 'burner') {
      const T0 = burnerReading(p.key), k = Math.min(1, Math.max(0, (T0 - 40) / 80));
      burnerLook(p, dt); p.ember.material.opacity = 0;
      const lit = Math.min(1, Math.max(0, (k - .08) / .6)), t = now / 1000;
      for (const n of p.nozzles) {                                                   // each flame flickers on its own
        const fl = .72 + .18 * Math.sin(t * n.sp + n.ph) + .1 * Math.sin(t * n.sp * 2.3 + n.ph * 1.7);
        n.f.material.opacity = Math.min(1, lit * 1.4) * (.8 + .2 * fl); n.f.scale.set(12 + 7 * lit * fl, (12 + 34 * lit) * fl, 1);
        n.f.position.x = n.x0 + Math.sin(t * 7 + n.ph) * .8;
      }
    }
    const target = !S.running ? LAMP_IDLE : (p.type === 'burner' ? litBurners[p.key] : isOn(p)) ? (p.lamp.on || LAMP_ON) : LAMP_OFF;
    p.lamp.color.lerp(target, Math.min(1, dt * 8)); p.lamp.ring.material.color.copy(p.lamp.color); p.lamp.glow.material.color.copy(p.lamp.color);
  }
  thermo[0](S.pit.Ta); thermo[1](S.pit.Tb); vDial(flows.velocity * 30);       // burner 2 in (pit air) / out; V across the cooler
  filterCol.lerp(!S.running ? FILTER_IDLE : S.open.v122 ? LAMP_ON : LAMP_OFF, Math.min(1, dt * 6));
  filterBox.face.color.copy(filterCol); filterBox.side.color.copy(filterCol).multiplyScalar(.7);
  for (const pl of plumes) plumeUpdate(pl, airflowDt, pl.intake || arrivedAt(pl, pl.o) ? flowOf(pl.key) : 0);
  for (const s of haze) s.material.opacity = S.running ? Math.min(.75, .08 + S.pit.h2 / 4 * .67) : 0;
  const gas = S.running ? .7 : 0;                                   // cells gassing: plenty of bubbles in the electrolyte
  for (const { b, sc } of batteries) b.update(dt, gas, px * sc);

  // H₂ alarm (the only on-screen message besides warnings)
  const h2 = S.pit.h2;
  if (S.running && h2 >= ALARM) { alarmEl.style.display = 'block'; alarmEl.className = h2 >= DANGER ? 'red' : ''; alarmEl.textContent = h2 >= DANGER ? '⚠ H₂ DANGER ' + h2.toFixed(1) + ' % — explosive limit reached, ventilate now' : '⚠ H₂ HIGH ' + h2.toFixed(1) + ' % — start the battery pit ventilation'; }
  else alarmEl.style.display = 'none';

  { const pr = progress(); backdrop.update(dt, S.running, !!mode && pr.i >= pr.st.length && !wrongProcess(), (S.running && S.pit.h2 >= ALARM) || (WARNINGS && !!wrongProcess())); }
  renderer.render(scene, camera);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// leaving the screen frees its graphics memory at once (phones keep the previous page alive otherwise)
addEventListener('pagehide', () => { renderer.dispose(); renderer.forceContextLoss(); });
addEventListener('pageshow', e => { if (e.persisted) location.reload(); });   // coming back to it: rebuild

// ---------------------------------------------------------------- opening screen: pick a mode
// Client: "when they click on circuit 2, a screen to click which mode … animated circuit name", then "make it clean screen
// and just buttons". One tap on a mode opens the circuit set up for it (mode-picker.js).
{
  // Client, 6 Dec 2026: the mode buttons carry the full mode names.
  const M = {
    1: { name: 'Ventilation of battery (closed cycle).', kind: '(Mode-1)' },
    2: { name: 'Ventilation of battery into compartment.', kind: '(Mode-2)' },
    3: { name: 'Ventilation of battery by supply and exhaust blower.', kind: '(Mode-3)' },
    4: { name: 'Ventilation of battery by standard blower.', kind: '(Mode-4)' },
    5: { name: 'Ventilation of battery during urgent dive (Mixed Regime).', kind: '(Mode-5)', urgent: true }
  };
  let picker = null;
  const openPicker = () => { picker = modePicker({ modes: M,   // client 6 Dec: the circuit name only in the header
     list: true, onOpen: k => { picker = null; chooseMode(k); drawModeBar(); } }); };
  openPicker();
  // choosing a mode from the header opens the circuit; choosing "Select mode…" again brings the mode buttons back
  modeSelect.addEventListener('change', () => { if (modeSelect.value) { picker?.close(); picker = null } else if (!picker) openPicker(); });
}

// ---------------------------------------------------------------- Cherry, the trainer chat (Learning / Training)
{
  const WHY = {
    start: 'Start switches the ventilation circuit on.',
    fa: 'Flap 103 opens the battery pit to the suction line, so the pit air, with its hydrogen, can be drawn out.',
    v109: 'Valve 109 lines up Blower 1. Only the valve of the blower that runs is opened.', v110: 'Valve 110 lines up Blower 2. Only the valve of the blower that runs is opened.',
    b1: 'The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.', b2: 'The blower draws the hydrogen-laden air out of the battery pit. Run only one blower.',
    v122: 'Valve 122 leads the pit air to the filter, which cleans it before the H2 burners burn off the hydrogen.',
    vin: 'Valve 118 lets fresh air in from outside.', v134: 'In an urgent dive, valve 134 and the galley blower take the battery air away quickly.', bg: 'The galley blower helps move the air during an urgent dive.',
    std: 'The Standard Blower draws the air out of the battery pit and sends it overboard.', aiu: 'The Supply Blower draws in fresh air and sends it through the cooler and the Klinket into the third compartment.', v128: 'Valve 128 leads the pit air to the Standard Blower.', v125: 'Valve 125 lets the air from the Standard Blower go overboard.',
    v123: 'Valve 123 lets the pit air out into the exhaust line.', v58: 'The Klinket 58 lets the pit air pass into the engine room line.', kl: 'The Klinket lets the fresh air from the blower pass into the compartment line.', exb: 'The Exhaust Blower draws the air out of the battery pit and sends it overboard.', vexA: 'This valve lets the pit air into the Exhaust Blower.', vexB: 'This valve lets the air from the Exhaust Blower go overboard.'
  };
  const BTN = new Map([...parts.values()].map(p => [p.button, p.id]));
  const want = s => typeof s[2] === 'function' ? s[2]() : s[2];
  initCoach({
    circuit: 'Circuit 2 · Battery ventilation systems',
    get intro() {                                              // Modes 3 and 4 do not use the burners
      return mode === 3 ? 'This mode draws the air and its hydrogen out of the battery pit with the Exhaust Blower, while the Supply Blower sends in fresh air. Valves 118, 123 and 103 are already open.'
        : mode === 4 ? 'This mode draws the air and its hydrogen out of the battery pit with the Standard Blower. The H2 burners are not used in this mode.'
        : 'This circuit draws the air out of the battery pit to remove the hydrogen the cells give off, and burns the hydrogen in the H2 burners.';
    },
    current() {
      if (!mode) return { text: 'Choose a ventilation mode, 1 to 5, from the list on the screen.', ids: [], done: false, why: 'Each mode is a different way of ventilating the battery pit, depending on the boat\'s situation.' };
      const { st, i } = progress(), m = MODES[mode];
      if (i >= st.length) return { text: m.title.split(' · ')[1] + ' is complete.' + (m.note ? ' ' + m.note + '.' : ''), ids: [], done: true };
      if (!S.running) return { text: 'Press Start to switch the circuit on.', ids: ['start'], done: false, why: WHY.start };
      const ids = want(st[i]), k = ids[0];
      return { text: 'Mode ' + mode + ' · Step ' + (i + 1) + ' of ' + st.length + ' · ' + st[i][0], ids, done: false, why: WHY[k] || WHY[{ fb: 'fa' }[k]] || '' };
    },
    ahead() {                                                 // everything Training will say in this mode
      const m = MODES[mode]; if (!m) return [];
      return [...m.steps.flatMap(s => { const k = want(s)[0]; return [s[0], WHY[k] || WHY[{ fb: 'fa' }[k]] || '']; }), m.title.split(' · ')[1] + ' is complete.' + (m.note ? ' ' + m.note + '.' : '')];
    },
    wrong: () => wrongProcess(),
    // client: say WHY a tap is not the next step (e.g. 122 comes after 114 and 117), without telling the next step
    whyNot(id) {
      if (!mode) return '';
      const { st, i } = progress(), lab = k => NAMES[k] ? 'valve ' + NAMES[k] : { b1: 'Blower 1', b2: 'Blower 2', fa: 'flap 103', fb: 'flap 103', bg: 'the galley blower', std: 'Standard Blower 127', aiu: mode === 3 ? 'the Supply Blower' : 'the Air Induction Unit blower', exb: 'the Exhaust Blower', vexA: 'the exhaust blower inlet valve', vexB: 'the exhaust blower outlet valve', kl: 'the Klinket', v58: 'the Klinket 58' }[k] || ('valve ' + k.replace(/^v/, ''));
      const j = st.findIndex((s, k) => k > i && want(s).includes(id));
      if (j < 0) return st.some(s => want(s).includes(id)) ? '' : 'Not that one. ' + lab(id)[0].toUpperCase() + lab(id).slice(1) + ' is not used in Mode ' + mode + '.';
      const before = st.slice(i, j).map(s => [...new Set(want(s).map(lab))].join(' or '));
      return 'Not yet. In Mode ' + mode + ', ' + lab(id) + (parts.get(id)?.type === 'blower' ? ' is started after ' : ' is opened after ') + (before.length > 1 ? before.slice(0, -1).join(', ') + ' and ' + before[before.length - 1] : before[0]) + '.';
    },
    // tapping a part that was opened too early closes it again: that is putting it right, not another mistake
    undid(id) { const p = parts.get(id); if (!mode || !p || isOn(p)) return false; const { st, i } = progress(); return !st.slice(0, i + 1).some(s => want(s).includes(id)); },
    perform(id) { if (id === 'start') { if (!S.running) startBtn.click(); } else parts.get(id)?.button.click(); },
    async prepare() {
      const had = mode, m = mode || 1, pick = document.querySelector('.vm-btn[data-m="' + m + '"]');
      preparing = true; try { if (pick) pick.click(); else chooseMode(m); } finally { preparing = false; }
      return 'I have set up Mode ' + m + ': ' + MODES[m].title.split(' · ')[1] + '.' + (had ? '' : ' To see another mode, choose it first.');
    },
    idOf: el => el === startBtn ? 'start' : BTN.get(el) || null,
    label: id => id === 'start' ? 'Start' : parts.get(id)?.title || id,
    settle: 500
  });
}
