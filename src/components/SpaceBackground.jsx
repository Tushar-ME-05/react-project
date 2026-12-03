import { useEffect, useRef } from 'react';

// Fixed starfield with twinkle, parallax and shooting stars, plus CSS nebulae.
export default function SpaceBackground() {
  const canvasRef = useRef(null);
  const rootRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w, h, stars, raf, shoot = null, next = 1200, last = 0, mx = 0, my = 0;

    const draw = (t) => {
      const dt = Math.min(t - last, 50);
      last = t;
      ctx.clearRect(0, 0, w, h);
      const scroll = window.scrollY;
      for (const s of stars) {
        const x = (((s.x + mx * s.z * 18 + t * 0.002 * s.z) % w) + w) % w;
        const y = (((s.y - scroll * s.z * 0.15 + my * s.z * 18) % h) + h) % h;
        ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.001 * s.z + s.p));
        ctx.fillStyle = s.c;
        ctx.fillRect(x, y, s.z * 1.8, s.z * 1.8);
      }
      ctx.globalAlpha = 1;
      if (reduced) return;
      next -= dt;
      if (next <= 0 && !shoot) {
        shoot = { x: Math.random() * w * 0.8 + w * 0.2, y: Math.random() * h * 0.4, life: 1 };
        next = 1800 + Math.random() * 3500;
      }
      if (shoot) {
        const g = ctx.createLinearGradient(shoot.x, shoot.y, shoot.x + 140, shoot.y - 70);
        g.addColorStop(0, `rgba(255,255,255,${Math.max(shoot.life, 0)})`);
        g.addColorStop(1, 'rgba(139,123,255,0)');
        ctx.strokeStyle = g;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(shoot.x, shoot.y);
        ctx.lineTo(shoot.x + 140, shoot.y - 70);
        ctx.stroke();
        shoot.x -= dt * 0.7;
        shoot.y += dt * 0.35;
        shoot.life -= dt / 900;
        if (shoot.life <= 0) shoot = null;
      }
      raf = requestAnimationFrame(draw);
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(320, Math.floor((w * h) / 4500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w, y: Math.random() * h,
        z: Math.random() * 0.9 + 0.1, p: Math.random() * 6.28,
        c: Math.random() > 0.85 ? '#b9a8ff' : Math.random() > 0.8 ? '#8fe9ff' : '#ffffff',
      }));
      if (reduced) draw(0);
    };

    const move = (e) => {
      mx = e.clientX / w - 0.5;
      my = e.clientY / h - 0.5;
      const s = rootRef.current.style;
      s.setProperty('--mx', `${e.clientX}px`);
      s.setProperty('--my', `${e.clientY}px`);
      s.setProperty('--px', mx);
      s.setProperty('--py', my);
    };

    resize();
    if (!reduced) raf = requestAnimationFrame(draw);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', move);
    };
  }, []);

  return (
    <div className="space-bg" ref={rootRef} aria-hidden="true">
      <div className="nebula n1" />
      <div className="nebula n2" />
      <div className="nebula n3" />
      <div className="galaxy-smudge g1" />
      <div className="galaxy-smudge g2" />
      <canvas ref={canvasRef} />
      <div className="mouse-glow" />
    </div>
  );
}
