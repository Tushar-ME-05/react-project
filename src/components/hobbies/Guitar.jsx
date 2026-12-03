import { useEffect, useRef, useState } from 'react';

export default function Guitar() {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let dispose, cancelled = false;
    import('../../three/guitarScene.js')
      .then(({ createGuitar }) => { if (!cancelled) dispose = createGuitar(ref.current); })
      .catch(() => !cancelled && setFailed(true));
    return () => { cancelled = true; dispose?.(); };
  }, []);
  return (
    <div className="guitar-stage">
      <div className="guitar-canvas" ref={ref} role="img" aria-label="3D guitar with vibrating strings" data-hover />
      {failed && <p className="fallback-note">3D view is not available on this device.</p>}
      {['♪', '♫', '♩', '♬', '♪', '♫'].map((n, i) => <span key={i} className="note" aria-hidden="true" style={{ left: `${8 + i * 16}%`, animationDelay: `${i * 0.7}s` }}>{n}</span>)}
    </div>
  );
}
