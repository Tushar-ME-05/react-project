import { useState } from 'react';
import { FaPause, FaPlay } from 'react-icons/fa6';

// Visual only: no audio is played.
export default function Music() {
  const [on, setOn] = useState(true);
  return (
    <div className={`music ${on ? '' : 'paused'}`}>
      <div className="equalizer" aria-hidden="true">
        {Array.from({ length: 36 }, (_, i) => <i key={i} style={{ animationDelay: `-${(i * 0.37) % 1.9}s`, animationDuration: `${0.8 + ((i * 7) % 9) / 10}s`, '--h': `${(i / 36) * 160 + 180}` }} />)}
      </div>
      <svg viewBox="0 0 400 80" preserveAspectRatio="none" aria-hidden="true">
        {[0, 1, 2].map((k) => (
          <path key={k} className={`wave w${k}`} d={`M-100 40 ${Array.from({ length: 12 }, (_, i) => `q 25 ${(i % 2 ? 1 : -1) * (30 - k * 8)} 50 0`).join(' ')}`} />
        ))}
      </svg>
      <button className="icon-btn" onClick={() => setOn(!on)} aria-label={on ? 'Pause animation' : 'Play animation'}>{on ? <FaPause /> : <FaPlay />}</button>
    </div>
  );
}
