import { Check } from 'lucide-react';
import { comparison } from '../data/content';

export default function Comparison() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">The difference</p>
          <h2>{comparison.title}</h2>
          <p className="lead">{comparison.intro}</p>
        </div>
        <div className="compare" data-reveal role="table" aria-label="Finding help today compared with Sahayak">
          <div className="compare__head" role="row">
            <div role="columnheader">&nbsp;</div>
            <div role="columnheader">Finding help today</div>
            <div role="columnheader">With Sahayak</div>
          </div>
          {comparison.rows.map((r) => (
            <div className="compare__row" role="row" key={r.topic}>
              <div className="topic" role="cell">{r.topic}</div>
              <div className="today" role="cell">{r.today}</div>
              <div className="sahayak" role="cell"><Check size={18} aria-hidden="true" />{r.sahayak}</div>
            </div>
          ))}
        </div>
        <p className="compare__note">{comparison.note}</p>
      </div>
    </section>
  );
}
