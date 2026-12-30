import { useId, useState } from 'react';
import Title, { Eyebrow, Reveal } from './Title';
import { useEnquiry } from '../lib/enquiry';

// Question list, dark by default. The answers stay in the HTML, so search engines read them too.
export default function Faq({ items, title, eyebrow = 'Questions', intro, light = false }) {
  const id = useId();
  const [open, setOpen] = useState(0);
  const enquiry = useEnquiry();
  return (
    <section className={`faq ${light ? 'is-light' : ''}`} data-tone={light ? 'light' : 'dark'}>
      <div className="faq-in">
        <header>
          <Eyebrow>{eyebrow}</Eyebrow>
          <Title text={title} />
          {intro && (
            <Reveal as="p" className="faq-intro">
              {intro}
            </Reveal>
          )}
          <Reveal as="p" className="faq-ask">
            Something else on your mind?{' '}
            <a
              href="/contact"
              onClick={(event) => {
                event.preventDefault();
                enquiry.open();
              }}
            >
              Ask us directly
            </a>
            . We reply within one business day.
          </Reveal>
        </header>
        <Reveal className="faq-list" each y={20}>
          {items.map(({ q, a }, i) => (
            <div key={q} className={`faq-item ${open === i ? 'is-open' : ''}`}>
              <h3>
                <button
                  type="button"
                  id={`${id}q${i}`}
                  aria-expanded={open === i}
                  aria-controls={`${id}a${i}`}
                  onClick={() => setOpen(open === i ? -1 : i)}
                >
                  <span className="faq-no" aria-hidden="true">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <span>{q}</span>
                  <span className="faq-sign" aria-hidden="true" />
                </button>
              </h3>
              <div className="faq-answer" id={`${id}a${i}`} role="region" aria-labelledby={`${id}q${i}`}>
                <div>
                  <p>{a}</p>
                </div>
              </div>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
