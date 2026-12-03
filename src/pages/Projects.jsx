import { FaArrowUpRightFromSquare, FaCheck, FaGithub } from 'react-icons/fa6';
import { Button, PageHero, Reveal, Tilt } from '../components/ui.jsx';
import { Chips, TechIcon } from '../components/Tech.jsx';
import { useData } from '../data.js';

// Abstract interface illustrations (not screenshots, no real data).
function CmsVisual() {
  return (
    <div className="mock mock-cms" aria-hidden="true">
      <aside><i /><i /><i /><i /></aside>
      <div>
        <div className="mock-head"><b>Content</b><em>Publish</em></div>
        {['Published', 'Draft', 'Published', 'Draft'].map((s, i) => (
          <p key={i} style={{ animationDelay: `${i * 0.6}s` }}><span /><small className={s.toLowerCase()}>{s}</small></p>
        ))}
      </div>
    </div>
  );
}

function AttendanceVisual() {
  return (
    <div className="mock mock-attendance" aria-hidden="true">
      <div className="panel"><b>Attendance</b><div className="calendar">{Array.from({ length: 28 }, (_, i) => <i key={i} style={{ animationDelay: `${i * 0.12}s` }} />)}</div></div>
      <div className="panel"><b>Screen time</b><div className="bars">{[45, 70, 55, 85, 60, 75, 40].map((h, i) => <i key={i} style={{ height: `${h}%`, animationDelay: `${i * 0.15}s` }} />)}</div></div>
      <div className="panel"><b>Team</b><div className="people">{[0, 1, 2, 3].map((i) => <p key={i}><i /><span /></p>)}</div></div>
      <div className="panel center"><b>Focus</b><div className="donut" /></div>
    </div>
  );
}

function InsightVisual() {
  return (
    <div className="mock mock-insight" aria-hidden="true">
      <div className="window-bar"><i /><i /><i /><span>code-insight-seven.vercel.app</span></div>
      <div className="code-lines">{[70, 45, 88, 60, 35, 78, 52, 66].map((w, i) => <i key={i} style={{ width: `${w}%`, marginLeft: `${(i % 3) * 8}%` }} />)}<span className="scanline" /></div>
    </div>
  );
}

const visuals = { cms: CmsVisual, attendance: AttendanceVisual, codeinsight: InsightVisual };

function Links({ github, demo, title }) {
  if (!github && !demo) return null;
  return (
    <div className="actions">
      {demo && <Button href={demo} external aria-label={`Live preview of ${title}`}>Live Preview <FaArrowUpRightFromSquare /></Button>}
      {github && <Button href={github} external variant="ghost" aria-label={`${title} on GitHub`}><FaGithub /> GitHub</Button>}
    </div>
  );
}

export default function Projects() {
  const { projects, miniProjects } = useData();
  return (
    <div className="page projects">
      <PageHero planet="jupiter" layout="left" eyebrow="Projects · Giant planet" title="Things I have built" lead="Full-stack applications, a developer tool and focused React exercises." />

      <section className="project-list">
        {projects.map((p, i) => {
          const Visual = visuals[p.id];
          return (
            <Reveal key={p.id}>
              <Tilt className={`project project-${p.id}`}>
                <div className="project-text">
                  <span className="project-no">Project {String(i + 1).padStart(2, '0')}</span>
                  <h2>{p.title}</h2>
                  <p>{p.description}</p>
                  {p.features.length > 0 && <ul className="features">{p.features.map((f) => <li key={f}><FaCheck aria-hidden="true" />{f}</li>)}</ul>}
                  <Chips items={p.technologies} />
                  <Links {...p} />
                </div>
                {Visual && <Visual />}
              </Tilt>
            </Reveal>
          );
        })}
      </section>

      <section>
        <h2 className="section-title"><span className="project-no">Project {String(projects.length + 1).padStart(2, '0')}</span>Mini projects</h2>
        <div className="mini-grid">
          {miniProjects.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1}>
              <Tilt className="mini">
                <div className="mini-icons">{p.technologies.map((t) => <TechIcon key={t} name={t} />)}</div>
                <h3>{p.title}</h3>
                <p>{p.description}</p>
                <Chips items={p.technologies} />
                <Links {...p} />
              </Tilt>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
