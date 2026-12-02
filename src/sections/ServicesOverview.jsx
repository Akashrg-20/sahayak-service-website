import { Link } from 'react-router-dom';
import { services } from '../data/services';
import Icon from '../components/Icon';

export default function ServicesOverview() {
  return (
    <section className="section section--tint">
      <div className="container">
        <div className="section__head" data-reveal>
          <p className="eyebrow">Planned services</p>
          <h2>What Sahayak plans to offer</h2>
          <p className="lead">Planned service categories, all coming soon. Select one to explore.</p>
        </div>
        <div className="grid-4">
          {services.map((s) => (
            <Link className="service-card" to={`/services?category=${s.id}`} key={s.id} data-reveal>
              <span className="icon"><Icon name={s.icon} /></span>
              <h3>{s.name}</h3>
              <p>{s.summary}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
