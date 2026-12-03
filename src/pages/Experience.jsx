import { useRef } from 'react';
import { motion, useScroll } from 'framer-motion';
import { FaFingerprint, FaLock, FaShieldHalved, FaServer, FaCode } from 'react-icons/fa6';
import { PageHero, Reveal, Tilt } from '../components/ui.jsx';
import { TechIcon } from '../components/Tech.jsx';
import { useData } from '../data.js';

// Decorative illustrations only: they do not describe actual work performed.
function SecurityScene() {
  return (
    <div className="scene security" aria-hidden="true">
      <div className="radar"><span /><FaShieldHalved className="shield" /></div>
      <div className="sec-icons"><FaLock /><FaServer /><FaFingerprint /></div>
      <div className="matrix">{Array.from({ length: 18 }, (_, i) => <i key={i} style={{ animationDelay: `${(i * 0.37) % 2.4}s`, left: `${i * 5.6}%` }} />)}</div>
    </div>
  );
}

const code = [
  ['k', 'const', ' App = () => {'],
  ['k', '  const', ' [data, setData] = useState([]);'],
  ['f', '  useEffect', '(() => load(setData), []);'],
  ['k', '  return', ' <Dashboard items={data} />;'],
  ['', '', '};'],
];

function CodeScene() {
  return (
    <div className="scene editor" aria-hidden="true">
      <div className="window-bar"><i /><i /><i /><span>App.jsx</span></div>
      <pre>
        {code.map(([cls, head, rest], i) => (
          <code key={i} style={{ animationDelay: `${i * 0.5}s` }}><b className={cls}>{head}</b>{rest}</code>
        ))}
      </pre>
      <div className="stack">{['React.js', 'Node.js', 'Express.js', 'MongoDB'].map((t) => <TechIcon key={t} name={t} />)}</div>
      <ol className="pipeline">{['Design', 'Code', 'Test', 'Ship'].map((s, i) => <li key={s} style={{ animationDelay: `${i}s` }}>{s}</li>)}</ol>
    </div>
  );
}

export default function Experience() {
  const { experience } = useData();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 65%'] });
  return (
    <div className="page experience">
      <PageHero planet="saturn" eyebrow="Experience · Ringed orbit" title="Two roles, two sides of software" lead="Securing systems and building them." />
      <section className="timeline" ref={ref}>
        <motion.span className="timeline-line" style={{ scaleY: scrollYProgress }} aria-hidden="true" />
        {experience.map((e, i) => (
          <div className="timeline-item" key={e.company}>
            <span className="timeline-node" aria-hidden="true">{e.theme === 'security' ? <FaShieldHalved /> : <FaCode />}</span>
            <Reveal x={i % 2 ? 50 : -50} y={0}>
              <Tilt className={`job job-${e.theme}`}>
                <div className="job-head">
                  <h2>{e.company}</h2>
                  <p>{e.role}</p>
                  {e.duration && <span className="badge">{e.duration}</span>}
                </div>
                {e.theme === 'security' ? <SecurityScene /> : <CodeScene />}
              </Tilt>
            </Reveal>
          </div>
        ))}
      </section>
    </div>
  );
}
