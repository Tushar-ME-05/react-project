import Guitar from '../components/hobbies/Guitar.jsx';
import Cricket from '../components/hobbies/Cricket.jsx';
import Chess from '../components/hobbies/Chess.jsx';
import Music from '../components/hobbies/Music.jsx';
import Learning from '../components/hobbies/Learning.jsx';
import { PageHero, Reveal } from '../components/ui.jsx';
import { useData } from '../data.js';

const scenes = { guitar: Guitar, cricket: Cricket, chess: Chess, music: Music, learning: Learning };

export default function Interests() {
  const { hobbies } = useData();
  return (
    <div className="page interests">
      <PageHero planet="neptune" eyebrow="Interests · Deep blue" title="Beyond the editor" lead="Guitar, cricket, chess, music and always learning." />
      <section className="hobby-grid">
        {hobbies.map((h, i) => {
          const Scene = scenes[h.id];
          return (
            <Reveal key={h.id} className={`hobby-cell cell-${h.id}`} delay={(i % 2) * 0.1}>
              <article className="card hobby">
                <h2>{h.title}</h2>
                <p>{h.line}</p>
                {Scene && <Scene />}
              </article>
            </Reveal>
          );
        })}
      </section>
    </div>
  );
}
