import { useRef } from 'react';
import { Check } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { checks } from '../data/servicePages';
import { gsap, useMotion } from '../lib/motion';

const R = 44;
const ROUND = 2 * Math.PI * R;

// Dark panel: four rings that fill up, the published limits we work towards, and what the client gains.
export default function Checks({ kind, benefits }) {
  const root = useRef(null);
  const panel = checks[kind];
  useMotion(
    root,
    (el) => {
      const line = gsap.timeline({
        scrollTrigger: { trigger: el.querySelector('.checks-panel'), start: 'top 70%', once: true },
      });
      line
        .from(
          el.querySelectorAll('.ring .go'),
          { strokeDashoffset: ROUND, duration: 1.5, ease: 'power2.inOut', stagger: 0.14 },
          0,
        )
        .from(
          el.querySelectorAll('.ring b'),
          { scale: 0, autoAlpha: 0, duration: 0.55, ease: 'back.out(2.4)', stagger: 0.14 },
          1.05,
        );
      if (panel.bars)
        gsap.from(el.querySelectorAll('.limit i'), {
          scaleX: 0,
          duration: 1.1,
          ease: 'power3.out',
          stagger: 0.12,
          scrollTrigger: { trigger: el.querySelector('.checks-limits'), start: 'top 86%', once: true },
        });
    },
    [kind],
  );
  return (
    <section ref={root} className="checks" data-tone="dark">
      <div className="svc-wide">
        <header>
          <div>
            <Eyebrow>Quality</Eyebrow>
            <Title text={panel.title} />
          </div>
          <Reveal as="p">{panel.text}</Reveal>
        </header>
        <Reveal className="checks-panel" y={50}>
          <p className="checks-top">
            <span>{panel.label}</span>
            <b>{panel.tag}</b>
          </p>
          <ul className="checks-rings">
            {panel.rings.map(([name, line]) => (
              <li key={name}>
                <span className="ring" aria-hidden="true">
                  <svg viewBox="0 0 100 100">
                    <circle cx="50" cy="50" r={R} />
                    <circle className="go" cx="50" cy="50" r={R} strokeDasharray={ROUND} strokeDashoffset="0" />
                  </svg>
                  <b>
                    <Check size={34} />
                  </b>
                </span>
                <h3>{name}</h3>
                <p>{line}</p>
              </li>
            ))}
          </ul>
          {panel.bars && (
            <div className="checks-limits">
              {panel.bars.map((bar) => (
                <div key={bar.name} className="limit" style={{ '--good': `${bar.good}%` }}>
                  <p>
                    <b>{bar.name}</b>
                    <span>{bar.limit}</span>
                  </p>
                  <span className="limit-bar" aria-hidden="true">
                    <i />
                  </span>
                  <small>{bar.about}</small>
                </div>
              ))}
            </div>
          )}
          <div className="checks-gains">
            {benefits.map((item) => (
              <div key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            ))}
          </div>
          {panel.note && <p className="checks-note">{panel.note}</p>}
        </Reveal>
      </div>
    </section>
  );
}
