import { problem } from '../data/content';

export default function Problem() {
  return (
    <section className="section">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">The problem</p>
          <h2>{problem.title}</h2>
          <p className="lead">{problem.intro}</p>
        </div>
        <div className="grid-3">
          {problem.cards.map((c, i) => (
            <article className="card problem-card" key={c.title} data-reveal>
              <span className="num">0{i + 1}</span>
              <h3>{c.title}</h3>
              <p>{c.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
