// Circuit 3 battery pit in 3D (client, 25 Dec 2026): opened from the pit, turned and zoomed like the battery cell view.
// An open pit with the four cells and their vent hoses (client, 26 Dec 2026: no water pipe or valve tags here).
import * as THREE from 'three';
import { battery3D } from './battery-detail.js';

const css = `
#pit-detail{width:min(1200px,96vw);max-width:96vw;max-height:94dvh;padding:16px;border:1px solid #c4d7e4;border-radius:16px;background:#f4f6f8;color:#123a52;font-family:Arial,sans-serif}
#pit-detail::backdrop{background:#0b2a3d66}
#pit-detail header{display:flex;justify-content:space-between;align-items:center;gap:12px;margin:0 0 10px}
#pit-detail h2{font-size:20px;margin:0}
#pit-detail button{min-height:44px;padding:0 18px;border:1px solid #9fc0d6;border-radius:10px;background:#fff;color:#123a52;font:700 15px Arial,sans-serif;cursor:pointer}
#pit-detail .pd-host{position:relative;height:min(720px,76dvh);border-radius:10px;overflow:hidden;background:#e6ecf1;touch-action:none;cursor:grab}
#pit-detail .pd-host canvas{display:block}`;

let view = null;
// opts: title
export function openPitDetail(opts) { view ||= build(); view.open(opts); }

function build() {
  const st = document.createElement('style'); st.textContent = css; document.head.append(st);
  const dlg = document.createElement('dialog'); dlg.id = 'pit-detail';
  dlg.innerHTML = '<header><h2></h2><button type="button">Close ×</button></header><div class="pd-host"></div>';
  document.body.append(dlg);
  const host = dlg.querySelector('.pd-host');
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
  const cells = [-1.5, -.5, .5, 1.5].map(i => { const b = battery3D({ caseColor: 0xe8d9a0, caseOpacity: .3, edgeColor: 0xb8a05a, lowAnchor: true }); b.group.position.set(i * GAP, 0, 0); scene.add(b.group); b.group.updateMatrixWorld(true); return b; });
  const overM = []; for (const b of cells) b.group.traverse(o => { if (o.material?.depthTest === false) overM.push(o.material); });
  // client, 26 Dec 2026: the nipple of each cell goes to the open port at the front of the next; the last hose leaves the pit
  // the hoses are clear, with the flow moving slowly inside them from cell to cell and out
  const hoseM = new THREE.MeshPhysicalMaterial({ color: 0xbfe3fb, transparent: true, opacity: .22, roughness: .05, clearcoat: 1, side: THREE.DoubleSide, depthWrite: false });
  // client, 27 Dec 2026: one unbroken stream of water with soft light moving along it, not dashes
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64; const g = cv.getContext('2d'), px = g.createImageData(512, 64), A = [24, 104, 206], B = [150, 218, 255];
  for (let y = 0; y < 64; y++) for (let x = 0; x < 512; x++) {
    const u = x / 512 * Math.PI * 2, v = y / 64 * Math.PI * 2;                               // whole turns only, so it repeats without a seam
    const k = Math.pow(.5 + .5 * Math.sin(u + .55 * Math.sin(v) + .3 * Math.sin(2 * u)), 2) * .75 + .18 * (.5 + .5 * Math.sin(3 * u + 2 * v)), i = (y * 512 + x) * 4;
    for (let c = 0; c < 3; c++) px.data[i + c] = A[c] + (B[c] - A[c]) * Math.min(1, k); px.data[i + 3] = 255;
  }
  g.putImageData(px, 0, 0);
  const flows = [], at = (b, k) => b[k].clone().applyMatrix4(b.group.matrixWorld), off = (p, x, y, z = 0) => p.clone().add(new THREE.Vector3(x, y, z));
  const hose = pts => {
    const path = new THREE.CatmullRomCurve3(pts), glass = new THREE.Mesh(new THREE.TubeGeometry(path, 80, .062, 18, false), hoseM), tex = new THREE.CanvasTexture(cv);
    tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.anisotropy = 8; tex.repeat.set(Math.max(2, Math.round(path.getLength() / .62)), 1); flows.push(tex);
    scene.add(new THREE.Mesh(new THREE.TubeGeometry(path, 120, .05, 18, false), new THREE.MeshBasicMaterial({ map: tex })));
    glass.renderOrder = 8; scene.add(glass);
  };
  // the first cell's own inlet hose: over the left wall and into its open port
  { const b = at(cells[0], 'hole'), x = PW / 2 + b.x; hose([off(b, -x - .85, PH - b.y + .1), off(b, -x - .25, PH - b.y + .38), off(b, -x * .55, PH - b.y + .42), off(b, -.06, .4), b]); }
  for (let i = 0; i < 3; i++) { const a = at(cells[i], 'nipple'), b = at(cells[i + 1], 'hole'); hose([a, off(a, .04, .32), off(a.clone().lerp(b, .5), 0, .55), off(b, -.04, .34), b]); }
  { const a = at(cells[3], 'nipple'), x = PW / 2 - a.x; hose([a, off(a, .06, .4), off(a, x * .55, PH - a.y + .42), off(a, x + .25, PH - a.y + .38), off(a, x + .85, PH - a.y + .1)]); }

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
  let raf = 0, last = 0;
  function frame(now) {
    raf = requestAnimationFrame(frame); const dt = Math.min(.05, (now - last) / 1000); last = now;
    for (const k in q) q[k] += (w[k] - q[k]) * .15;
    const r = base * q.k; cam.position.set(tgt.x + r * Math.sin(q.ph) * Math.cos(q.th), tgt.y + r * Math.cos(q.ph), tgt.z + r * Math.sin(q.ph) * Math.sin(q.th)); cam.lookAt(tgt);
    for (const m of overM) m.depthTest = q.ph < .8;             // seen from above, the lids cover the pipes inside the cells
    for (const t of flows) t.offset.x -= dt * .34;
    for (const b of cells) b.update(dt, .05, ren.domElement.height / (2 * Math.tan(cam.fov * Math.PI / 360)));
    ren.render(scene, cam);
  }
  dlg.querySelector('button').onclick = () => dlg.close();
  dlg.addEventListener('close', () => { cancelAnimationFrame(raf); raf = 0; });
  return { open(opts) {
    dlg.querySelector('h2').textContent = opts.title;
    Object.assign(q, HOME); Object.assign(w, HOME); dlg.showModal(); resize(); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
  } };
}
