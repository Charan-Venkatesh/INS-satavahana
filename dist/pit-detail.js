// Circuit 3 battery pit in 3D (client, 25 Dec 2026): opened from the pit, turned and zoomed like the battery cell view.
// An open pit with the four cells, their vent hoses joined cell to cell, and the cooling water pipe connected
// to the pit wall at the inlet, passing between the cells, and leaving through the opposite wall.
import * as THREE from 'three';
import { battery3D } from './battery-detail.js';

const css = `
#pit-detail{width:min(1200px,96vw);max-width:96vw;max-height:94dvh;padding:16px;border:1px solid #c4d7e4;border-radius:16px;background:#f4f6f8;color:#123a52;font-family:Arial,sans-serif}
#pit-detail::backdrop{background:#0b2a3d66}
#pit-detail header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 10px}
#pit-detail h2{font-size:20px;margin:0}
#pit-detail button{min-height:44px;padding:0 18px;border:1px solid #9fc0d6;border-radius:10px;background:#fff;color:#123a52;font:700 15px Arial,sans-serif;cursor:pointer}
#pit-detail .pd-host{position:relative;height:min(720px,76dvh);border-radius:10px;overflow:hidden;background:#e6ecf1;touch-action:none;cursor:grab}
#pit-detail .pd-host canvas{display:block}
#pit-detail .pd-tag{position:absolute;transform:translate(-50%,-50%);padding:6px 11px;border-radius:8px;background:#fff;border-left:4px solid #1f6fe0;box-shadow:0 2px 8px #12405e33;font:700 15px Arial,sans-serif;white-space:nowrap;pointer-events:none}
#pit-detail .pd-tag.out{border-color:#d93025}`;

let view = null;
// opts: title, inlet / outlet (tag text), inletSide 'left' | 'right' (as drawn), flowing(): cooling water runs through the pit
export function openPitDetail(opts) { view ||= build(); view.open(opts); }

function build() {
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const dlg = document.createElement('dialog'); dlg.id = 'pit-detail';
  dlg.innerHTML = '<header><h2></h2><button type="button">Close ×</button></header><div class="pd-host"><div class="pd-tag in"></div><div class="pd-tag out"></div></div>';
  document.body.append(dlg);
  const host = dlg.querySelector('.pd-host'), tags = { in: dlg.querySelector('.in'), out: dlg.querySelector('.out') };
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(18, 1.6, 1, 200), ren = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  ren.setPixelRatio(Math.min(2, devicePixelRatio || 1)); host.prepend(ren.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x8a949c, 2.9));
  const sun = new THREE.DirectionalLight(0xffffff, 2.4); sun.position.set(-5, 10, 7); scene.add(sun);

  // ---- the pit: floor, four see-through walls and dark edges
  const PW = 7.4, PD = 3.5, PH = 3.1, GAP = 1.62;
  const floor = new THREE.Mesh(new THREE.BoxGeometry(PW, .12, PD), new THREE.MeshStandardMaterial({ color: 0xc3ced6, roughness: .8 })); floor.position.y = -.07; scene.add(floor);
  const wallM = new THREE.MeshStandardMaterial({ color: 0x8fb0c6, transparent: true, opacity: .16, side: THREE.DoubleSide, depthWrite: false });
  for (const [w, x, z, ry] of [[PW, 0, PD / 2, 0], [PW, 0, -PD / 2, 0], [PD, PW / 2, 0, Math.PI / 2], [PD, -PW / 2, 0, Math.PI / 2]]) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, PH), wallM); m.position.set(x, PH / 2, z); m.rotation.y = ry; m.renderOrder = 1; scene.add(m);
  }
  const edge = new THREE.MeshStandardMaterial({ color: 0x1d2327, roughness: .5 });
  const bar = (w, h, d, x, y, z) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), edge); m.position.set(x, y, z); scene.add(m); };
  for (const y of [0, PH]) for (const s of [-1, 1]) { bar(PW + .07, .07, .07, 0, y, s * PD / 2); bar(.07, .07, PD, s * PW / 2, y, 0); }
  for (const a of [-1, 1]) for (const c of [-1, 1]) bar(.07, PH, .07, a * PW / 2, PH / 2, c * PD / 2);

  // ---- four cells, their hoses joined one to the next
  const cells = [-1.5, -.5, .5, 1.5].map(i => { const b = battery3D({ caseColor: 0xe8d9a0, caseOpacity: .3, edgeColor: 0xb8a05a }); b.group.position.set(i * GAP, 0, 0); scene.add(b.group); b.group.updateMatrixWorld(true); return b; });
  const hoseM = new THREE.MeshStandardMaterial({ color: 0xe0b84a, roughness: .45 }), tips = cells.map(b => b.nipple.clone().applyMatrix4(b.group.matrixWorld));
  for (let i = 0; i < 3; i++) {
    const a = tips[i], b = tips[i + 1], up = y => new THREE.Vector3(0, y, 0);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a, a.clone().add(up(.35)), a.clone().lerp(b, .5).add(up(.62)), b.clone().add(up(.35)), b]), 60, .05, 12, false), hoseM));
  }

  // ---- cooling water: through the wall, between the cells, out through the opposite wall
  const Y = .62, Z = 1.32, R = .11, END = PW / 2 + 1.15, pts = [[END, 0], [2.5 * GAP - .72, 0]];
  pts[1][0] = 1.5 * GAP + .81;
  pts.push([pts[1][0], Z]); let z = Z;
  for (const x of [GAP, 0, -GAP]) { pts.push([x, z]); z = -z; pts.push([x, z]); }
  pts.push([-pts[1][0], z], [-pts[1][0], 0], [-END, 0]);
  const path = new THREE.CurvePath(), V = ([x, q]) => new THREE.Vector3(x, Y, q), v = pts.map(V); let from = v[0];
  for (let i = 1; i < v.length - 1; i++) {                 // straight runs with rounded corners
    const d0 = v[i - 1].clone().sub(v[i]).normalize().multiplyScalar(.2), d1 = v[i + 1].clone().sub(v[i]).normalize().multiplyScalar(.2), a = v[i].clone().add(d0), b = v[i].clone().add(d1);
    path.add(new THREE.LineCurve3(from, a)); path.add(new THREE.QuadraticBezierCurve3(a, v[i], b)); from = b;
  }
  path.add(new THREE.LineCurve3(from, v[v.length - 1]));
  const tube = new THREE.TubeGeometry(path, 500, R, 16, false), n = tube.attributes.position.count, col = new Float32Array(n * 3), c0 = new THREE.Color(0x1f6fe0), c1 = new THREE.Color(0xd93025), c = new THREE.Color();
  for (let i = 0; i < n; i++) { c.copy(c0).lerp(c1, tube.attributes.uv.getX(i)); c.toArray(col, i * 3); }   // cold where it enters, warm where it leaves
  tube.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const cv = document.createElement('canvas'); cv.width = 128; cv.height = 4; const g = cv.getContext('2d'), gr = g.createLinearGradient(0, 0, 128, 0);
  gr.addColorStop(0, '#fff'); gr.addColorStop(.35, '#fff'); gr.addColorStop(.5, '#8a8a8a'); gr.addColorStop(.65, '#fff'); gr.addColorStop(1, '#fff'); g.fillStyle = gr; g.fillRect(0, 0, 128, 4);
  const tex = new THREE.CanvasTexture(cv); tex.wrapS = THREE.RepeatWrapping; tex.repeat.set(26, 1);
  const wet = new THREE.MeshStandardMaterial({ vertexColors: true, map: tex, roughness: .3 }), dry = new THREE.MeshStandardMaterial({ color: 0xaebfca, roughness: .35, metalness: .2 });
  const coil = new THREE.Group(), pipe = new THREE.Mesh(tube, dry); coil.add(pipe); scene.add(coil);
  const steel = new THREE.MeshStandardMaterial({ color: 0x59656d, metalness: .6, roughness: .4 });
  for (const x of [PW / 2, -PW / 2, END, -END]) { const f = new THREE.Mesh(new THREE.CylinderGeometry(R * 2.1, R * 2.1, .13, 32), steel); f.rotation.z = Math.PI / 2; f.position.set(x, Y, 0); coil.add(f); }   // flanges at the walls and pipe ends

  // ---- turning and zooming, as in the battery cell view
  const tgt = new THREE.Vector3(0, 1.45, 0), HOME = { th: 1.12, ph: 1.08, k: 1 }, q = { ...HOME }, w = { ...HOME }, on = new Map(); let base = 30, pinch = 0;
  host.addEventListener('pointerdown', e => { on.set(e.pointerId, e); host.setPointerCapture(e.pointerId); pinch = 0; });
  for (const t of ['pointerup', 'pointercancel']) host.addEventListener(t, e => { on.delete(e.pointerId); pinch = 0; });
  const zoom = f => { w.k = Math.max(.3, Math.min(1.8, w.k * f)); };
  host.addEventListener('pointermove', e => {
    const p = on.get(e.pointerId); if (!p) return; on.set(e.pointerId, e);
    if (on.size === 2) { const [a, b] = [...on.values()], d = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY); if (pinch) zoom(pinch / d); pinch = d; return; }
    w.th += (e.clientX - p.clientX) * .008; w.ph = Math.max(.08, Math.min(1.5, w.ph - (e.clientY - p.clientY) * .008));
  });
  host.addEventListener('wheel', e => { e.preventDefault(); zoom(1 + e.deltaY * .001); }, { passive: false });
  function resize() {
    const W = host.clientWidth, H = host.clientHeight; if (!W) return; ren.setSize(W, H); cam.aspect = W / H; cam.updateProjectionMatrix();
    base = 6.0 / Math.tan(cam.fov * Math.PI / 360) / Math.min(cam.aspect, 1.75) ;
  }
  addEventListener('resize', resize);
  let raf = 0, last = 0, o = {}; const s = new THREE.Vector3();
  function frame(now) {
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (const k in q) q[k] += (w[k] - q[k]) * .15;
    const r = base * q.k; cam.position.set(tgt.x + r * Math.sin(q.ph) * Math.cos(q.th), tgt.y + r * Math.cos(q.ph), tgt.z + r * Math.sin(q.ph) * Math.sin(q.th)); cam.lookAt(tgt);
    const run = !!o.flowing?.(); pipe.material = run ? wet : dry; if (run) tex.offset.x -= dt * .55;
    for (const b of cells) b.update(dt, .05, ren.domElement.height / (2 * Math.tan(cam.fov * Math.PI / 360)));
    ren.render(scene, cam);
    for (const [k, x] of [['in', END], ['out', -END]]) {
      s.set(x * coil.scale.x, Y + .55, 0).project(cam); const e = tags[k], half = e.offsetWidth / 2 + 6;
      e.style.left = Math.max(half, Math.min(host.clientWidth - half, (s.x + 1) / 2 * host.clientWidth)) + 'px'; e.style.top = (1 - s.y) / 2 * host.clientHeight + 'px';
    }
  }
  dlg.querySelector('button').onclick = () => dlg.close();
  dlg.addEventListener('close', () => { cancelAnimationFrame(raf); raf = 0; });
  return { open(opts) {
    o = opts; dlg.querySelector('h2').textContent = o.title; tags.in.textContent = o.inlet; tags.out.textContent = o.outlet;
    coil.rotation.y = 0; coil.scale.x = o.inletSide === 'left' ? -1 : 1;
    Object.assign(q, HOME); Object.assign(w, HOME); dlg.showModal(); resize(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  } };
}
