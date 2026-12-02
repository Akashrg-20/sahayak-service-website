import { Zap, Link2, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { aboutSahayak } from '../data/content';

const ICONS = [Zap, Link2, ShieldCheck];

export default function AboutSahayak() {
  return (
    <section className="section">
      <div className="container split">
        <div data-reveal>
          <p className="eyebrow">About Sahayak</p>
          <h2>{aboutSahayak.title}</h2>
          <p className="lead">{aboutSahayak.text}</p>
          <p style={{ marginTop: 28 }}><Link className="text-link" to="/about">Read more about Sahayak</Link></p>
        </div>
        <div>
          {aboutSahayak.points.map((p, i) => {
            const I = ICONS[i];
            return (
              <div className="point" key={p.title} data-reveal>
                <I size={22} aria-hidden="true" />
                <div><h3>{p.title}</h3><p>{p.text}</p></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
