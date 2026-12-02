import { Link } from 'react-router-dom';
import { comingSoonTeaser } from '../data/content';

export default function ComingSoonTeaser() {
  return (
    <section className="section section--dark teaser">
      <div className="container" data-reveal>
        <h2>{comingSoonTeaser.title}</h2>
        <p>{comingSoonTeaser.text}</p>
        <Link className="text-link" to="/coming-soon">View the launch announcement</Link>
      </div>
    </section>
  );
}
