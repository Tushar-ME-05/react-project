import { useEffect, useRef } from 'react';

export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)').matches) return;
    let x = -100, y = -100, rx = -100, ry = -100, raf;
    document.documentElement.classList.add('custom-cursor');
    const move = (e) => {
      x = e.clientX;
      y = e.clientY;
      const t = e.target;
      ring.current.classList.toggle('active', !!t.closest?.('a,button,[data-hover]'));
      const typing = !!t.closest?.('input,textarea');
      ring.current.classList.toggle('hidden', typing);
      dot.current.classList.toggle('hidden', typing);
    };
    const loop = () => {
      rx += (x - rx) * 0.18;
      ry += (y - ry) * 0.18;
      dot.current.style.transform = `translate(${x}px,${y}px)`;
      ring.current.style.transform = `translate(${rx}px,${ry}px)`;
      raf = requestAnimationFrame(loop);
    };
    window.addEventListener('pointermove', move);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', move);
      document.documentElement.classList.remove('custom-cursor');
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ring} className="cursor-ring" />
      <div ref={dot} className="cursor-dot" />
    </div>
  );
}
