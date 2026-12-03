import * as THREE from 'three';
import { mount } from './runtime.js';

const flat = (color) => new THREE.MeshStandardMaterial({ color, roughness: 0.45, metalness: 0.15 });

export function createGuitar(el) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const guitar = new THREE.Group();
  const key = new THREE.DirectionalLight('#ffe2b8', 2.8);
  key.position.set(2, 3, 4);
  const rim = new THREE.PointLight('#33d6ff', 25);
  rim.position.set(-3, -1, 1.5);
  scene.add(guitar, new THREE.AmbientLight('#8d84ff', 1.6), key, rim);

  const shape = new THREE.Shape();
  shape.moveTo(0, -1.75);
  shape.bezierCurveTo(1.45, -1.75, 1.35, -0.35, 0.72, -0.12);
  shape.bezierCurveTo(0.55, 0.05, 1.05, 0.95, 0, 0.95);
  shape.bezierCurveTo(-1.05, 0.95, -0.55, 0.05, -0.72, -0.12);
  shape.bezierCurveTo(-1.35, -0.35, -1.45, -1.75, 0, -1.75);
  const bodyMesh = new THREE.Mesh(
    new THREE.ExtrudeGeometry(shape, { depth: 0.32, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.05, curveSegments: 48 }),
    [flat('#c96a22'), flat('#4a2210')]
  );
  bodyMesh.position.z = -0.32;
  guitar.add(bodyMesh);
  const add = (geo, color, x, y, z) => {
    const m = new THREE.Mesh(geo, flat(color));
    m.position.set(x, y, z);
    guitar.add(m);
  };
  add(new THREE.CircleGeometry(0.33, 48), '#12070a', 0, -0.2, 0.056);
  add(new THREE.TorusGeometry(0.37, 0.025, 8, 64), '#ffe0ad', 0, -0.2, 0.056);
  add(new THREE.BoxGeometry(0.7, 0.12, 0.08), '#24110a', 0, -1.1, 0.08);
  add(new THREE.BoxGeometry(0.3, 2.05, 0.12), '#2c150c', 0, 1.5, 0.04);
  add(new THREE.BoxGeometry(0.42, 0.55, 0.12), '#4a2210', 0, 2.75, 0.03);
  for (let i = 0; i < 9; i++) add(new THREE.BoxGeometry(0.3, 0.018, 0.02), '#d9d9e6', 0, 0.65 + i * 0.2, 0.11);
  [-1, 1].forEach((s) => [2.6, 2.75, 2.9].forEach((y) => add(new THREE.SphereGeometry(0.055, 16, 16), '#e6e8ff', s * 0.27, y, 0.03)));

  const strings = Array.from({ length: 6 }, (_, i) => {
    const x = (i - 2.5) * 0.045;
    const geo = new THREE.BufferGeometry().setFromPoints(Array.from({ length: 41 }, (_, k) => new THREE.Vector3(x, -1.1 + (k / 40) * 3.6, 0.15)));
    guitar.add(new THREE.Line(geo, new THREE.LineBasicMaterial({ color: '#fff3d0' })));
    return { geo, x };
  });

  let strumAt = -10, now = 0;
  const app = mount(el, {
    scene,
    camera,
    fit(cam, aspect) { cam.position.set(0, 0.55, 8.2 / Math.min(aspect, 1)); },
    update(t) {
      now = t;
      const energy = 0.25 + Math.max(0, 1 - (t - strumAt) / 2);
      strings.forEach(({ geo, x }, i) => {
        const p = geo.attributes.position;
        for (let k = 0; k <= 40; k++) p.setX(k, x + Math.sin((k / 40) * Math.PI) * Math.sin(t * (38 + i * 7)) * 0.016 * energy);
        p.needsUpdate = true;
      });
      guitar.rotation.set(0.05, Math.sin(t * 0.6) * 0.55, -0.35);
    },
  });
  const strum = () => { strumAt = now; };
  app.canvas.addEventListener('pointerdown', strum);
  return () => {
    app.canvas.removeEventListener('pointerdown', strum);
    app.dispose();
  };
}
