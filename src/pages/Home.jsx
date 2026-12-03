import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FaArrowRight, FaBriefcase, FaGithub, FaLayerGroup, FaLinkedin, FaPaperPlane, FaRocket } from 'react-icons/fa6';
import Planet from '../components/Planet.jsx';
import { Button, Counter, Reveal, TextReveal, Typing } from '../components/ui.jsx';
import { TechIcon } from '../components/Tech.jsx';
import { useData } from '../data.js';

export default function Home() {
  const { personal, contact, experience, projects, miniProjects, skills, education } = useData();
  const techCount = new Set(skills.filter((s) => s.category !== 'Other Interests').flatMap((s) => s.items)).size;
  const portals = [
    ['/projects', FaRocket, 'Projects', projects.map((p) => p.title.split(' (')[0]).slice(0, 3).join(' · ')],
    ['/experience', FaBriefcase, 'Experience', experience.map((e) => `${e.role}, ${e.company}`).join(' · ')],
    ['/skills', FaLayerGroup, 'Skills', 'MERN · Java · Spring Boot · Cloud tools'],
    ['/contact', FaPaperPlane, 'Contact', 'Email, phone, LinkedIn and GitHub'],
  ];

  return (
    <div className="page home">
      <section className="home-hero">
        <div className="home-galaxy"><Planet type="galaxy" /></div>
        <div className="home-copy">
          <p className="eyebrow">{personal.greeting}</p>
          <TextReveal text={personal.name} className="display" />
          <p className="typing"><Typing words={personal.titles} /></p>
          <motion.p className="lead" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
            {personal.introduction[1]}
          </motion.p>
          <div className="actions">
            <Button to="/projects">View Projects <FaArrowRight /></Button>
            <Button to="/contact" variant="ghost">Contact Me</Button>
            <a className="icon-btn" href={contact.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><FaGithub /></a>
            <a className="icon-btn" href={contact.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><FaLinkedin /></a>
          </div>
        </div>
      </section>

      <div className="marquee" aria-hidden="true">
        <div>
          {[0, 1].map((copy) =>
            ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Java', 'Spring Boot', 'Next.js', 'Tailwind CSS', 'PostgreSQL', 'MySQL', 'AWS', 'Python'].map((t) => (
              <span key={copy + t}><TechIcon name={t} />{t}</span>
            ))
          )}
        </div>
      </div>

      <section className="counters" aria-label="At a glance">
        <Counter value={projects.length + miniProjects.length} label="projects listed" />
        <Counter value={experience.length} label="professional roles" />
        <Counter value={techCount} label="languages, frameworks and tools" />
        <Counter value={education[0].graduation} from={2000} label="B.Tech graduation" />
      </section>

      <section className="portals">
        {portals.map(([to, Icon, title, text], i) => (
          <Reveal key={to} delay={i * 0.08}>
            <Link to={to} className="portal">
              <Icon className="portal-icon" aria-hidden="true" />
              <h2>{title}</h2>
              <p>{text}</p>
              <FaArrowRight className="portal-arrow" aria-hidden="true" />
            </Link>
          </Reveal>
        ))}
      </section>
    </div>
  );
}
