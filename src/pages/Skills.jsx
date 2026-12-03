import { useState } from 'react';
import { motion } from 'framer-motion';
import { PageHero } from '../components/ui.jsx';
import { TechIcon } from '../components/Tech.jsx';
import { useData } from '../data.js';

export default function Skills() {
  const { skills } = useData();
  const [active, setActive] = useState(0);
  const group = skills[active];
  return (
    <div className="page skills">
      <PageHero planet="uranus" eyebrow="Skills · Tilted world" title="My technology orbit" lead="Pick a category to bring its tools into orbit." />

      <div className="tabs" role="group" aria-label="Skill categories">
        {skills.map((s, i) => (
          <button key={s.category} aria-pressed={i === active} onClick={() => setActive(i)} style={{ '--accent': s.color }}>{s.category}</button>
        ))}
      </div>

      <section className="orbit-stage" style={{ '--accent': group.color }} aria-hidden="true">
        <div className="orbit-core"><span>{group.category}</span></div>
        <motion.div key={group.category} className="orbit-system" initial={{ opacity: 0, scale: 0.6, rotate: -60 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.7 }}>
          <div className="orbit-spin">
            {group.items.map((name, i) => (
              <div className="orbit-slot" key={name} style={{ '--a': `${(360 / group.items.length) * i}deg` }}>
                <div className="orbit-logo" title={name}><TechIcon name={name} /></div>
              </div>
            ))}
          </div>
        </motion.div>
      </section>

      <section className="skill-grid">
        {skills.map((s, i) => (
          <motion.article key={s.category} className={`card skill-card ${i === active ? 'selected' : ''}`} style={{ '--accent': s.color }} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: (i % 3) * 0.08 }}>
            <h2>{s.category}</h2>
            <ul>
              {s.items.map((name, k) => (
                <li key={name} style={{ animationDelay: `${k * 0.2}s` }}><TechIcon name={name} /><span>{name}</span></li>
              ))}
            </ul>
          </motion.article>
        ))}
      </section>
    </div>
  );
}
