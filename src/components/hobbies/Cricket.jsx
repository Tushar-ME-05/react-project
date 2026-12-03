export default function Cricket() {
  return (
    <svg className="cricket" viewBox="0 0 600 340" role="img" aria-label="Floodlit cricket stadium with a moving ball and bat">
      <defs>
        <radialGradient id="field"><stop offset="0" stopColor="#1f7a4a" /><stop offset="1" stopColor="#08301f" /></radialGradient>
        <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".45" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></linearGradient>
      </defs>
      <ellipse cx="300" cy="215" rx="292" ry="112" fill="#17123a" />
      {Array.from({ length: 46 }, (_, i) => {
        const a = Math.PI + (i / 45) * Math.PI;
        return <circle key={i} className="crowd" cx={300 + Math.cos(a) * 276} cy={215 + Math.sin(a) * 102} r="3" style={{ animationDelay: `${(i % 7) * 0.2}s` }} />;
      })}
      <ellipse cx="300" cy="228" rx="258" ry="92" fill="url(#field)" />
      <ellipse cx="300" cy="228" rx="180" ry="60" fill="none" stroke="#fff" strokeOpacity=".35" strokeDasharray="6 8" />
      <path d="M270 190 L330 190 L352 275 L248 275 Z" fill="#c9a66b" />
      {[60, 540].map((x, i) => (
        <g key={x}>
          <path className="beam" d={`M${x} 45 L${i ? 330 : 270} 260 L${i ? 200 : 400} 260 Z`} fill="url(#beam)" />
          <path d={`M${x} 45 L${x} 190`} stroke="#8e8bb5" strokeWidth="5" />
          <rect x={x - 28} y="24" width="56" height="24" rx="4" fill="#26224a" />
          {[0, 1, 2, 3].map((k) => <circle key={k} className="lamp" cx={x - 18 + k * 12} cy="36" r="4.5" />)}
        </g>
      ))}
      {[290, 300, 310].map((x) => <rect key={x} x={x - 1.5} y="168" width="3" height="30" fill="#ffe3a6" />)}
      <g className="bat">
        <rect x="352" y="176" width="9" height="34" rx="3" fill="#2a2150" />
        <rect x="346" y="208" width="21" height="62" rx="8" fill="#e7b46a" />
      </g>
      <circle className="ball" r="9" fill="#e0262f" stroke="#fff" strokeWidth="1.5" strokeDasharray="4 3" />
    </svg>
  );
}
