// The supplied P-31 blower model (blower_assembly.glb), loaded once and cloned for every blower on screen.
// glTF axes: Y up, shaft along X, inlet eye on +X, outlet duct pointing +Y. The impeller is the node "Rotor".
import * as T from 'three';
import {GLTFLoader} from './assets/loaders/GLTFLoader.js';

// Client 8 Dec 2026: show the motor closed. The supplied model is a cut-section (windows cut into the yoke, commutator
// end housing and terminal box, edged in oxide red). The cut edges and the dark cavity behind them are hidden and each
// window is covered by a solid shell in the model's own cream enamel. Set CLOSED = false to show the cut-section again.
const CLOSED = true;
function closeCutSection(root) {
  let cream = null;
  root.traverse(o => {
    if (!o.isMesh) return;
    const n = o.name || '', m = [].concat(o.material)[0];
    if (!cream && m?.name === 'Cream enamel') cream = m;
    if (/cut face/i.test(n) || /cut face/i.test(m?.name || '') || /^Motor[_ |]*Dark[_ ]cavity/i.test(n)) o.visible = false;
  });
  if (!cream) cream = new T.MeshStandardMaterial({ color: '#e8e2c4', roughness: .6 });
  const cover = new T.Group(); cover.name = 'Closed motor covers';
  const add = (geo, x, y, z, rot) => { const m = new T.Mesh(geo, cream); m.position.set(x, y, z); if (rot) m.rotation.z = rot; m.castShadow = m.receiveShadow = true; cover.add(m); };
  add(new T.CylinderGeometry(.177, .177, .2, 64), -.282, .345, 0, Math.PI / 2);          // yoke (motor body)
  add(new T.BoxGeometry(.2, .322, .307), -.521, .315, -.0025);                             // commutator end housing
  add(new T.BoxGeometry(.242, .242, .097), -.25, .255, .1825);                             // terminal box
  add(new T.CylinderGeometry(.171, .171, .088, 64), -.094, .345, 0, Math.PI / 2);        // drive end shield
  root.add(cover);
  return root;
}

let loading = null;
export const loadBlower = () => loading ||= new Promise((resolve, reject) =>
  new GLTFLoader().load('assets/blower_assembly.glb', gltf => resolve(CLOSED ? closeCutSection(gltf.scene) : gltf.scene), undefined, reject));
export const MAX_REV_PER_S = 4, SPIN_UP_S = 1.4, COAST_S = 3.0;   // on-screen rotation at 100 %, time constants
