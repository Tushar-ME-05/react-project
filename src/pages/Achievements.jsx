import { motion } from 'framer-motion';
import { FaBrain, FaCode, FaGem, FaGraduationCap, FaTrophy } from 'react-icons/fa6';
import { PageHero, Tilt } from '../components/ui.jsx';
import { useData } from '../data.js';

const icons = { trophy: FaTrophy, brain: FaBrain, gem: FaGem, cap: FaGraduationCap, code: FaCode };

export default function Achievements() {
  const { achievements } = useData();
  return (
    <div className="page achievements">
      <PageHero planet="mars" layout="left" eyebrow="Achievements · Red frontier" title="Missions joined and training completed" lead="Hackathons, a conference, training and internship experience." />
      <section className="badges">
        {achievements.map((a, i) => {
          const Icon = icons[a.icon] ?? FaTrophy;
          return (
            <motion.div key={a.title} className="badge-wrap" initial={{ opacity: 0, rotateY: 90 }} whileInView={{ opacity: 1, rotateY: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08 }}>
              <Tilt className="achievement" style={{ '--accent': a.color }}>
                <div className="medal" aria-hidden="true"><Icon /></div>
                <span className="badge">{a.tag}</span>
                <h2>{a.title}</h2>
                <p>{a.detail}</p>
              </Tilt>
            </motion.div>
          );
        })}
      </section>
    </div>
  );
}
