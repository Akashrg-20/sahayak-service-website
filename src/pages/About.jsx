import { useScrollReveal } from '../hooks/useScrollReveal';
import { about } from '../data/content';

function Block({ title, children }) {
  return (
    <section className="about-block" data-reveal>
      <h2>{title}</h2>
      {children}
    </section>
  );
}
const Placeholder = ({ text }) => <p className="placeholder">{text}</p>;

export default function About() {
  const ref = useScrollReveal();
  return (
    <div ref={ref}>
      <div className="page-head">
        <div className="container">
          <p className="eyebrow">About</p>
          <h1>About ACubeX and Sahayak</h1>
          <p>Learn about ACubeX, our vision, and why we are building Sahayak Services to help people.</p>
        </div>
      </div>
      <div className="container">
        <Block title={about.acubex.title}><Placeholder text={about.acubex.placeholder} /></Block>
        <Block title={about.sahayak.title}>
          <p style={{ marginBottom: 14 }}>{about.sahayak.text}</p>
          <Placeholder text={about.sahayak.placeholder} />
        </Block>
        <Block title={about.why.title}><Placeholder text={about.why.placeholder} /></Block>
        <Block title="Vision and mission">
          <div className="grid-2">
            <div className="card"><h3 style={{ marginBottom: 12 }}>{about.vision.title}</h3><Placeholder text={about.vision.placeholder} /></div>
            <div className="card"><h3 style={{ marginBottom: 12 }}>{about.mission.title}</h3><Placeholder text={about.mission.placeholder} /></div>
          </div>
        </Block>
        {[about.problems, about.value].map((b) => (
          <Block title={b.title} key={b.title}>
            <p className="note">{b.note}</p>
            <ul>{b.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </Block>
        ))}
      </div>
    </div>
  );
}
