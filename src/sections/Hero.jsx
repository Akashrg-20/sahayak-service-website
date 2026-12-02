import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Search, Link2, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { hero } from '../data/content';
import { prefersReducedMotion } from '../hooks/useReducedMotion';

const ICONS = [Search, Link2, CheckCircle2];

export default function Hero() {
  const root = useRef(null);
  const line = useRef(null);
  const [active, setActive] = useState(prefersReducedMotion() ? hero.steps.length : 0);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) {
      gsap.set(line.current, { scaleY: 1 });
      return undefined;
    }
    const ctx = gsap.context(() => {
      gsap.from('.hero [data-in]', { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.12, ease: 'power2.out' });
      const state = { p: 0 };
      gsap.to(state, {
        p: hero.steps.length,
        duration: 2.4,
        delay: 0.6,
        ease: 'none',
        onUpdate: () => {
          gsap.set(line.current, { scaleY: state.p / hero.steps.length });
          setActive(Math.ceil(state.p));
        },
      });
    }, root);
    return () => ctx.revert();
  }, []);


  return (
    <section className="hero" ref={root}>
      <div className="container hero__grid">
        <div>
          <p className="eyebrow" data-in>{hero.eyebrow}</p>
          <h1 data-in>{hero.title}</h1>
          <p className="hero__text" data-in>{hero.text}</p>
          <div className="hero__more" data-in>
            <Link className="text-link" to="/services">Explore planned services</Link>
          </div>
        </div>
        <div className="journey" data-in>
          <ol className="journey__list">
            <div className="journey__line" aria-hidden="true"><span ref={line} /></div>
            {hero.steps.map((s, i) => {
              const I = ICONS[i];
              return (
                <li key={s.label} className={`journey__item${active > i ? ' on' : ''}`}>
                  <span className="journey__icon"><I size={20} aria-hidden="true" /></span>
                  <span>
                    <strong>{s.label}</strong>
                    <span className="note">{s.note}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
