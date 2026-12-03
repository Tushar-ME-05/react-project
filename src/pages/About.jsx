import { FaGraduationCap, FaLocationDot, FaShieldHalved, FaCode } from 'react-icons/fa6';
import { Button, PageHero, Reveal, Tilt } from '../components/ui.jsx';
import { useData } from '../data.js';

export default function About() {
  const { personal, education } = useData();
  const facts = [
    [FaLocationDot, 'Hometown', personal.hometown],
    [FaGraduationCap, 'Degree', `B.Tech, ${education[0].branch}`],
    [FaCode, 'Focus', 'MERN stack and Java Full Stack Development'],
    [FaShieldHalved, 'Security exposure', 'Cybersecurity at Magma Technology'],
  ];
  return (
    <div className="page about">
      <PageHero planet="earth" layout="left" eyebrow="About · Home planet" title="Built in Chandrapur, building for everywhere" lead={personal.greeting}>
        <div className="actions">
          <Button to="/experience">My experience</Button>
          <Button to="/education" variant="ghost">Education</Button>
        </div>
      </PageHero>
      <section className="about-grid">
        <div className="story">
          {personal.introduction.map((p, i) => (
            <Reveal key={p} x={-30} y={0} delay={i * 0.06}>
              <p className={i === personal.introduction.length - 1 ? 'goal' : ''}>{p}</p>
            </Reveal>
          ))}
        </div>
        <div className="facts">
          {facts.map(([Icon, label, value], i) => (
            <Reveal key={label} delay={i * 0.08}>
              <Tilt className="fact">
                <Icon aria-hidden="true" />
                <div><h2>{label}</h2><p>{value}</p></div>
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
