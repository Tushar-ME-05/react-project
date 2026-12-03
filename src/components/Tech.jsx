import { fallbackIcon, techIcons } from '../utils.js';

export function TechIcon({ name, className }) {
  const [Icon, color] = techIcons[name] ?? fallbackIcon;
  return <Icon className={className} style={{ color }} aria-hidden="true" />;
}

export function Chips({ items }) {
  if (!items?.length) return null;
  return (
    <ul className="chips" aria-label="Technologies">
      {items.map((t) => <li key={t}><TechIcon name={t} />{t}</li>)}
    </ul>
  );
}
