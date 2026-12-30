import { useEffect, useRef, useState } from 'react';
import Button, { EnquireButton } from './Button';
import Title, { Eyebrow, Reveal } from './Title';
import { Arrow } from './Icons';
import { Mark } from './Logo';
import { gsap, isReduced, useMotion } from '../lib/motion';

const Row = ({ words, className }) => (
  <div className={`cta-row ${className}`}>
    {[0, 1].map((n) => (
      <span key={n}>
        {words.map((word) => (
          <b key={word}>
            {word}
            <Mark />
          </b>
        ))}
      </span>
    ))}
  </div>
);

// Closing call to action: one line of the heading keeps changing, with outlined words drifting behind it.
export default function Cta({
  title = 'Let’s make|your website',
  turns = ['stand out.', 'get found.', 'win trust.', 'bring leads.'],
  text = 'Tell us what you need. We reply within one business day with clear next steps.',
  eyebrow = 'Ready when you are',
  also = { to: '/work', label: 'See our work' },
}) {
  const ref = useRef(null);
  const [turn, setTurn] = useState(0);
  useEffect(() => {
    if (isReduced() || turns.length < 2) return undefined;
    let visible = false;
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watch.observe(ref.current);
    const timer = setInterval(() => {
      if (visible && !document.hidden) setTurn((value) => value + 1);
    }, 2400);
    return () => {
      watch.disconnect();
      clearInterval(timer);
    };
  }, [turns.length]);
  useMotion(ref, () => {
    const scrub = { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.8 };
    gsap.fromTo('.cta-row.one', { xPercent: -4 }, { xPercent: -26, ease: 'none', scrollTrigger: scrub });
    gsap.fromTo('.cta-row.two', { xPercent: -30 }, { xPercent: -8, ease: 'none', scrollTrigger: scrub });
  });
  return (
    <section ref={ref} className="cta" data-tone="light">
      <div className="cta-back" aria-hidden="true">
        <Row className="one" words={['brandpixo', 'websites']} />
        <Row className="two" words={['start a project', 'branding']} />
      </div>
      <div className="cta-in">
        <Eyebrow>{eyebrow}</Eyebrow>
        <Title text={title} />
        <p className="cta-turn">
          <span className="sr-only">{turns[0]}</span>
          <span aria-hidden="true">
            {turns.map((word, i) => (
              <em
                key={word}
                className={`serif ${i === turn % turns.length ? 'on' : turn > 0 && i === (turn - 1) % turns.length ? 'off' : ''}`}
              >
                {word}
              </em>
            ))}
          </span>
        </p>
        <Reveal as="p" className="cta-text">
          {text}
        </Reveal>
        <Reveal className="cta-actions">
          <EnquireButton size="big">
            Get a free quote{' '}
            <span className="btn-ring">
              <Arrow size={16} />
            </span>
          </EnquireButton>
          <Button to={also.to} variant="ghost" size="hero">
            {also.label}
          </Button>
        </Reveal>
        <p className="cta-trust">
          <span>Reply within one business day</span>
          <span>India × worldwide</span>
        </p>
      </div>
    </section>
  );
}
