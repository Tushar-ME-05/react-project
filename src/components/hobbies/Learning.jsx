import { TechIcon } from '../Tech.jsx';

export default function Learning() {
  return (
    <div className="workstation" role="img" aria-label="Futuristic computer workstation with floating technology icons">
      <div className="monitor">
        <div className="screen">{[60, 85, 40, 70, 55, 30].map((w, i) => <i key={i} style={{ width: `${w}%`, animationDelay: `${i * 0.4}s` }} />)}</div>
      </div>
      <div className="stand" />
      <div className="desk" />
      <div className="keyboard" />
      {['React.js', 'Python', 'AWS', 'Java', 'Node.js', 'Next.js'].map((t, i) => (
        <span key={t} className={`float f${i}`}><TechIcon name={t} /></span>
      ))}
    </div>
  );
}
