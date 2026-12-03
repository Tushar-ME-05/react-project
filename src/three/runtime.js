import * as THREE from 'three';

// Shared renderer setup: pauses off-screen / hidden tabs, respects reduced motion, cleans up.
export function mount(el, { camera, scene, update, fit }) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
  el.appendChild(renderer.domElement);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let raf = 0, visible = true, time = 0, last = performance.now();
  let px = 0, py = 0;

  const render = () => { update(time, { px, py }); renderer.render(scene, camera); };
  const loop = (now) => {
    time += Math.max(0, Math.min((now - last) / 1000, 0.05));
    last = now;
    render();
    raf = requestAnimationFrame(loop);
  };
  const start = () => {
    cancelAnimationFrame(raf);
    last = performance.now();
    if (reduced) render();
    else if (visible && !document.hidden) raf = requestAnimationFrame(loop);
  };
  const ro = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = el;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    fit?.(camera, w / h);
    camera.updateProjectionMatrix();
    render();
  });
  ro.observe(el);
  const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; start(); });
  io.observe(el);
  const move = (e) => { px = e.clientX / window.innerWidth - 0.5; py = e.clientY / window.innerHeight - 0.5; };
  window.addEventListener('pointermove', move, { passive: true });
  document.addEventListener('visibilitychange', start);
  start();

  const dispose = () => {
    cancelAnimationFrame(raf);
    ro.disconnect();
    io.disconnect();
    window.removeEventListener('pointermove', move);
    document.removeEventListener('visibilitychange', start);
    scene.traverse((o) => {
      o.geometry?.dispose();
      [].concat(o.material || []).forEach((m) => {
        m.map?.dispose();
        Object.values(m.uniforms || {}).forEach((u) => u.value?.isTexture && u.value.dispose());
        m.dispose();
      });
    });
    renderer.dispose();
    renderer.forceContextLoss();
    renderer.domElement.remove();
  };
  return { dispose, render, canvas: renderer.domElement };
}
