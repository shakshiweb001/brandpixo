import { useRef } from 'react';
import { Check } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { ScrollTrigger, clamp, useMotion } from '../lib/motion';
import { pad } from '../lib/frames';

// About the service on the left; on the right a checklist that ticks itself off as it scrolls past.
export default function Fit({ service, page }) {
  const root = useRef(null);
  const section = service.contentSections.find((item) => item.list?.length);
  useMotion(
    root,
    (el) => {
      const rows = [...el.querySelectorAll('.fit-list li')];
      const pin = el.querySelector('.fit-pin');
      const count = el.querySelector('.fit-count');
      el.classList.add('is-live');
      const draw = (p) => {
        const at = p * (rows.length + 0.3);
        const done = Math.min(rows.length, Math.floor(at));
        rows.forEach((row, i) => {
          row.classList.toggle('done', i < done);
          row.classList.toggle('now', i === done);
        });
        pin.style.left = `${(clamp(at / rows.length) * 100).toFixed(2)}%`;
        count.textContent = `${done} / ${rows.length}`;
      };
      ScrollTrigger.create({
        trigger: el.querySelector('.fit-card'),
        start: 'top 78%',
        end: 'center 42%',
        onUpdate: (self) => draw(self.progress),
        onRefresh: (self) => draw(self.progress),
      });
      return () => el.classList.remove('is-live');
    },
    [service],
  );
  return (
    <section ref={root} className="fit" data-tone="light">
      <div className="svc-in">
        <div className="fit-copy">
          <Eyebrow>About this service</Eyebrow>
          <Title text={page.about} />
          <Reveal as="p" className="svc-text">
            {service.aboutText}
          </Reveal>
          <Reveal as="p" className="fit-tools">
            <b>Tools we use</b> {service.technologies.join(' · ')}
          </Reveal>
        </div>
        <Reveal className="fit-card" y={50}>
          <div className="fit-bar">
            <i />
            <i />
            <i />
            <h3>{section.title}</h3>
            <span className="fit-count" aria-hidden="true">
              {section.list.length} / {section.list.length}
            </span>
          </div>
          <div className="fit-ruler" aria-hidden="true">
            <span className="fit-pin" />
            {section.list.map((item, i) => (
              <b key={item} style={{ left: `${(i / section.list.length) * 100}%` }}>
                {pad(i + 1, 2)}
              </b>
            ))}
          </div>
          {section.paragraphs?.length > 0 && <p className="fit-intro">{section.paragraphs[0]}</p>}
          <ul className="fit-list">
            {section.list.map((item) => (
              <li key={item} className="done">
                <span aria-hidden="true">
                  <Check size={13} />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
