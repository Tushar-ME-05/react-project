import { useEffect, useRef, useState } from 'react';

const labels = {
  galaxy: 'Animated Milky Way galaxy with a glowing sun and orbiting planets',
  earth: 'Rotating Earth with atmosphere and orbiting satellites',
  saturn: 'Saturn with rotating rings',
  jupiter: 'Jupiter with moving bands and the Great Red Spot',
  sun: 'Glowing Sun with solar flares',
  uranus: 'Tilted Uranus with thin rings',
  mars: 'Mars with two orbiting moons',
  neptune: 'Neptune with rotating moons',
  venus: 'Venus with a golden atmosphere',
};

// Loads Three.js only when a planet is first shown; falls back to a CSS orb without WebGL.
export default function Planet({ type }) {
  const ref = useRef(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let dispose, cancelled = false;
    import('../three/planetScene.js')
      .then(({ createPlanet }) => { if (!cancelled) dispose = createPlanet(ref.current, type); })
      .catch(() => !cancelled && setFailed(true));
    return () => { cancelled = true; dispose?.(); };
  }, [type]);

  return (
    <div className="planet" ref={ref} role="img" aria-label={labels[type]}>
      {failed && <div className={`planet-fallback ${type}`} />}
    </div>
  );
}
