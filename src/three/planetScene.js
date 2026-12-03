import * as THREE from 'three';
import { mount } from './runtime.js';
import { atmosphere, corona, ring, surfaces, vertex } from './shaders.js';

const LIGHT = new THREE.Vector3(-0.7, 0.45, 0.75);

const body = (type, radius, uniforms = {}) =>
  new THREE.Mesh(
    new THREE.SphereGeometry(radius, 72, 72),
    new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: surfaces[type],
      uniforms: { uTime: { value: 0 }, uLight: { value: LIGHT }, ...uniforms },
    })
  );

const halo = (radius, color, power = 3) =>
  new THREE.Mesh(
    new THREE.SphereGeometry(radius, 64, 64),
    new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: atmosphere,
      uniforms: { uColor: { value: new THREE.Color(color) }, uTime: { value: 0 }, uPower: { value: power } },
      side: THREE.BackSide, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false,
    })
  );

function orbitLine(r, color, opacity = 0.25) {
  const pts = Array.from({ length: 129 }, (_, i) => {
    const a = (i / 128) * Math.PI * 2;
    return new THREE.Vector3(Math.cos(a) * r, 0, Math.sin(a) * r);
  });
  return new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color, transparent: true, opacity }));
}

function glowSprite(color, size) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  g.addColorStop(0, '#fff');
  g.addColorStop(0.2, color);
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: new THREE.CanvasTexture(c), blending: THREE.AdditiveBlending, transparent: true, depthWrite: false }));
  s.scale.setScalar(size);
  return s;
}

// Moon / satellite on an inclined orbit. Returns an updater.
function orbiter(parent, object, { r, speed, tiltX = 0, tiltZ = 0, phase = 0, line }) {
  const pivot = new THREE.Group();
  pivot.rotation.set(tiltX, 0, tiltZ);
  pivot.add(object);
  if (line) pivot.add(orbitLine(r, line));
  parent.add(pivot);
  return (t) => {
    const a = t * speed + phase;
    object.position.set(Math.cos(a) * r, 0, Math.sin(a) * r);
    object.rotation.y = -a;
    if (object.material?.uniforms) object.material.uniforms.uTime.value = t;
  };
}

function satellite() {
  const g = new THREE.Group();
  g.add(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.07, 0.11), new THREE.MeshBasicMaterial({ color: '#e8ecff' })));
  const panel = new THREE.BoxGeometry(0.16, 0.006, 0.08);
  const mat = new THREE.MeshBasicMaterial({ color: '#3d7bff' });
  [-0.13, 0.13].forEach((x) => {
    const p = new THREE.Mesh(panel, mat);
    p.position.x = x;
    g.add(p);
  });
  g.add(glowSprite('#5be7ff', 0.16));
  return g;
}

function ringMesh(inner, outer, tilt = -Math.PI / 2) {
  const m = new THREE.Mesh(
    new THREE.RingGeometry(inner, outer, 160, 1),
    new THREE.ShaderMaterial({
      vertexShader: vertex, fragmentShader: ring, side: THREE.DoubleSide, transparent: true, depthWrite: false,
      uniforms: { uTime: { value: 0 }, uInner: { value: inner }, uOuter: { value: outer } },
    })
  );
  m.rotation.x = tilt;
  return m;
}

function galaxy(root, updates) {
  const count = window.innerWidth < 700 ? 8000 : 20000;
  const pos = new Float32Array(count * 3);
  const col = new Float32Array(count * 3);
  const inner = new THREE.Color('#ffd9a0'), mid = new THREE.Color('#9b6bff'), outer = new THREE.Color('#2f8fff'), c = new THREE.Color();
  const spread = (r) => (Math.random() - 0.5) * Math.pow(Math.random(), 2) * (0.5 + r * 0.45);
  for (let i = 0; i < count; i++) {
    const r = Math.pow(Math.random(), 0.8) * 3.6 + 0.15;
    const a = ((i % 4) / 4) * Math.PI * 2 + r * 1.35;
    pos.set([Math.cos(a) * r + spread(r) * 1.6, spread(r) * 0.5, Math.sin(a) * r + spread(r) * 1.6], i * 3);
    const k = r / 3.75;
    if (k < 0.4) c.copy(inner).lerp(mid, k / 0.4);
    else c.copy(mid).lerp(outer, (k - 0.4) / 0.6);
    col.set([c.r, c.g, c.b], i * 3);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const stars = new THREE.Points(geo, new THREE.PointsMaterial({ size: 0.042, vertexColors: true, transparent: true, opacity: 1, blending: THREE.AdditiveBlending, depthWrite: false }));
  root.add(stars);

  const sun = body('sun', 0.34);
  root.add(sun, glowSprite('rgba(255,160,50,0.65)', 1.8));
  const planets = [['neptune', 0.075, 0.72, 0.9], ['venus', 0.11, 1.12, 0.62], ['neptune', 0.12, 1.58, 0.45], ['mars', 0.09, 2.05, 0.34], ['jupiter', 0.22, 2.65, 0.22], ['saturn', 0.17, 3.25, 0.16]];
  planets.forEach(([type, size, r, speed], i) => {
    const p = body(type, size);
    if (type === 'saturn') p.add(ringMesh(size * 1.35, size * 2.2, -1.25));
    root.add(orbitLine(r, '#8b7bff', 0.28));
    updates.push(orbiter(root, p, { r, speed, phase: i * 1.9 }));
  });
  updates.push((t) => {
    sun.material.uniforms.uTime.value = t;
    stars.rotation.y = -t * 0.045;
  });
}

const builders = {
  galaxy: { size: 3.4, build(root, u) { root.rotation.set(0.55, 0, -0.18); galaxy(root, u); } },
  earth: {
    size: 1.65,
    build(root, u, redraw) {
      const tex = new THREE.TextureLoader().load('/textures/earth.jpg', redraw);
      const earth = body('earth', 1, { uMap: { value: tex } });
      const tilt = new THREE.Group();
      tilt.rotation.z = 0.41;
      tilt.add(earth);
      root.add(tilt, halo(1.17, '#3da5ff', 3.2));
      [[1.38, 0.55, 0.5, 0.2], [1.5, -0.38, -0.65, 0.35], [1.28, 0.8, 1.2, -0.5]].forEach(([r, speed, tx, tz], i) =>
        u.push(orbiter(root, satellite(), { r, speed, tiltX: tx, tiltZ: tz, phase: i * 2.2, line: '#5be7ff' })));
      u.push((t) => { earth.rotation.y = t * 0.1 + 3.6; earth.material.uniforms.uTime.value = t; });
    },
  },
  saturn: {
    size: 2.05,
    build(root, u) {
      const g = new THREE.Group();
      g.rotation.set(0.42, 0, -0.3);
      const s = body('saturn', 0.92);
      const r = ringMesh(1.15, 2.05);
      g.add(s, r);
      root.add(g, halo(1.04, '#e8c78a', 3.5));
      u.push((t) => {
        s.material.uniforms.uTime.value = t;
        r.material.uniforms.uTime.value = t;
        g.rotation.z = -0.3 + Math.sin(t * 0.25) * 0.06;
      });
    },
  },
  jupiter: {
    size: 1.45,
    build(root, u) {
      const j = body('jupiter', 1.12);
      j.scale.y = 0.94;
      root.add(j, halo(1.27, '#e3a876', 4));
      u.push(orbiter(root, body('moon', 0.07), { r: 1.42, speed: 0.4, tiltX: 0.18 }));
      u.push((t) => { j.material.uniforms.uTime.value = t; });
    },
  },
  sun: {
    size: 1.65,
    build(root, u) {
      const s = body('sun', 0.95);
      const c = new THREE.Mesh(
        new THREE.PlaneGeometry(3.25, 3.25),
        new THREE.ShaderMaterial({ vertexShader: vertex, fragmentShader: corona, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, uniforms: { uTime: { value: 0 }, uLight: { value: LIGHT } } })
      );
      root.add(c, s);
      const loops = [0.4, 2.3, 4.4].map((a) => {
        const arc = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.012, 8, 48, Math.PI * 1.15), new THREE.MeshBasicMaterial({ color: '#ff9a2e', transparent: true, blending: THREE.AdditiveBlending }));
        arc.position.set(Math.cos(a) * 0.95, Math.sin(a) * 0.95, 0.05);
        arc.rotation.z = a - Math.PI / 2 - 0.2;
        root.add(arc);
        return arc;
      });
      u.push((t) => {
        s.material.uniforms.uTime.value = t;
        c.material.uniforms.uTime.value = t;
        s.scale.setScalar(1 + Math.sin(t * 1.4) * 0.008);
        loops.forEach((l, i) => {
          const k = (t * 0.18 + i / 3) % 1;
          l.scale.setScalar(0.5 + k);
          l.material.opacity = Math.sin(k * Math.PI);
        });
      });
    },
  },
  uranus: {
    size: 1.7,
    build(root, u) {
      const g = new THREE.Group();
      g.rotation.set(0.35, 0, 1.35);
      const p = body('uranus', 0.95);
      g.add(p);
      const rings = [1.3, 1.42, 1.62].map((r) => {
        const l = orbitLine(r, '#bff8ff', 0.55);
        g.add(l);
        return l;
      });
      root.add(g, halo(1.1, '#7ff3ee', 3.4));
      u.push((t) => {
        p.material.uniforms.uTime.value = t;
        g.rotation.x = 0.35 + Math.sin(t * 0.3) * 0.2;
        rings.forEach((r, i) => { r.rotation.y = t * 0.1 * (i + 1); });
      });
    },
  },
  mars: {
    size: 1.85,
    build(root, u) {
      const m = body('mars', 0.95);
      m.rotation.z = 0.43;
      root.add(m, halo(1.14, '#ff4a2a', 3));
      u.push(orbiter(root, body('moon', 0.14), { r: 1.4, speed: 0.75, tiltX: 0.35, tiltZ: 0.15, line: '#ff8a6b' }));
      u.push(orbiter(root, body('moon', 0.085), { r: 1.8, speed: 0.35, tiltX: -0.2, tiltZ: -0.35, phase: 2.5, line: '#ff8a6b' }));
      u.push((t) => { m.material.uniforms.uTime.value = t; });
    },
  },
  neptune: {
    size: 1.85,
    build(root, u) {
      const n = body('neptune', 0.98);
      n.rotation.z = -0.48;
      root.add(n, halo(1.18, '#2f7bff', 2.8));
      u.push(orbiter(root, body('moon', 0.16), { r: 1.55, speed: -0.45, tiltX: 0.6, tiltZ: 0.4, line: '#5b9dff' }));
      u.push(orbiter(root, body('moon', 0.07), { r: 1.82, speed: 0.28, tiltX: 0.15, tiltZ: -0.2, phase: 1.4 }));
      u.push((t) => { n.material.uniforms.uTime.value = t; n.position.y = Math.sin(t * 0.6) * 0.04; });
    },
  },
  venus: {
    size: 1.45,
    build(root, u) {
      const v = body('venus', 1);
      const inner = halo(1.2, '#ffc24a', 2.4);
      const outer = halo(1.4, '#ff9a2e', 4);
      root.add(v, inner, outer);
      u.push((t) => {
        v.material.uniforms.uTime.value = t;
        inner.material.uniforms.uTime.value = t;
        outer.scale.setScalar(1 + Math.sin(t * 0.9) * 0.025);
      });
    },
  },
};

export function createPlanet(el, type) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
  const root = new THREE.Group();
  scene.add(root);
  const spec = builders[type];
  const updates = [];
  let app;
  spec.build(root, updates, () => app?.render());
  const base = { x: root.rotation.x, y: root.rotation.y };

  app = mount(el, {
    scene,
    camera,
    fit(cam, aspect) {
      cam.position.z = spec.size / Math.tan((cam.fov * Math.PI) / 360) / Math.min(aspect, type === 'galaxy' ? 1.15 : 1);
    },
    update(t, { px, py }) {
      updates.forEach((f) => f(t));
      root.rotation.x = base.x + py * 0.18;
      root.rotation.y = base.y + px * 0.3;
    },
  });
  return app.dispose;
}
