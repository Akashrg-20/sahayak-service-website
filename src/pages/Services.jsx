import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { services } from '../data/services';
import Icon from '../components/Icon';
import Accordion from '../components/Accordion';
import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Services() {
  const ref = useScrollReveal();
  const [params] = useSearchParams();
  const initial = services.find((s) => s.id === params.get('category'))?.id || services[0].id;
  const [activeId, setActiveId] = useState(initial);
  const active = services.find((s) => s.id === activeId);

  return (
    <div ref={ref}>
      <div className="page-head">
        <div className="container">
          <p className="eyebrow">Services</p>
          <h1>Explore planned services</h1>
          <p>Choose a category to see the services Sahayak plans to provide. All services are coming soon.</p>
        </div>
      </div>
      <section className="section">
        <div className="container">
          <div className="explorer" data-reveal>
            <div className="explorer__tabs" role="tablist" aria-label="Service categories">
              {services.map((s) => (
                <button
                  key={s.id}
                  role="tab"
                  id={`tab-${s.id}`}
                  aria-selected={s.id === activeId}
                  aria-controls="service-panel"
                  className="tab"
                  onClick={() => setActiveId(s.id)}
                >
                  <Icon name={s.icon} />
                  <span><strong>{s.name}</strong><small>{s.summary}</small></span>
                </button>
              ))}
            </div>
            <div className="panel" id="service-panel" role="tabpanel" aria-labelledby={`tab-${activeId}`}>
              <AnimatePresence mode="wait">
                <motion.div key={activeId} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.2 }}>
                  <div className="panel__head">
                    <h2 style={{ fontSize: '1.7rem' }}>{active.name}</h2>
                    <span className="badge">Coming soon</span>
                  </div>
                  <p className="panel__summary">{active.summary}</p>
                  <Accordion items={active.items} />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
          <p className="explorer__note">Services shown here are planned and coming soon. Final details will be confirmed by the team before launch, and the launch date is yet to be announced.</p>
        </div>
      </section>
    </div>
  );
}
