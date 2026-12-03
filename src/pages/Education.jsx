import { FaBuildingColumns, FaGraduationCap, FaMicrochip, FaTowerBroadcast } from 'react-icons/fa6';
import { Counter, PageHero, Reveal } from '../components/ui.jsx';
import { useData } from '../data.js';

export default function Education() {
  const { education } = useData();
  return (
    <div className="page education">
      <PageHero planet="sun" layout="center" eyebrow="Education · The star at the centre" title="Where the energy started" />
      {education.map((e) => (
        <Reveal key={e.degree}>
          <article className="degree">
            <div className="degree-seal" aria-hidden="true"><FaGraduationCap /></div>
            <h2>{e.degree}</h2>
            <p className="degree-branch">{e.branch}</p>
            <p><FaBuildingColumns aria-hidden="true" /> {e.college}</p>
            <div className="degree-foot">
              <FaTowerBroadcast aria-hidden="true" />
              <Counter value={e.graduation} from={2000} label="Graduation" />
              <FaMicrochip aria-hidden="true" />
            </div>
            <svg className="signal" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true">
              <path d={`M0 30 ${Array.from({ length: 20 }, (_, i) => `Q ${i * 30 + 15} ${i % 2 ? 58 : 2} ${i * 30 + 30} 30`).join(' ')}`} />
            </svg>
          </article>
        </Reveal>
      ))}
    </div>
  );
}
