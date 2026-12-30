import { useRef } from 'react';
import Reel from '../about/Reel';
import Values from '../about/Values';
import Cta from '../components/Cta';
import { EnquireButton } from '../components/Button';
import { Arrow } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { photos } from '../data/photos';
import { contact, places } from '../data/site';
import { gsap, useMotion } from '../lib/motion';

const crew = [
  ['plan', 'Strategy', 'Goals and direction'],
  ['design', 'Design', 'Identity and screens'],
  ['build', 'Build', 'Development and launch'],
  ['grow', 'Growth', 'SEO, ads and content'],
];

export default function AboutPage() {
  const root = useRef(null);
  useMotion(root, (el) => {
    el.querySelectorAll('.shot').forEach((shot) => {
      gsap.fromTo(
        shot.querySelector('img'),
        { yPercent: -5, scale: 1.12 },
        {
          yPercent: 5,
          scale: 1.12,
          ease: 'none',
          scrollTrigger: { trigger: shot, start: 'top bottom', end: 'bottom top', scrub: true },
        },
      );
    });
  });
  return (
    <div ref={root}>
      <section className="about" data-tone="light">
        <div className="about-in">
          <Eyebrow>About us</Eyebrow>
          <div className="about-head">
            <Title as="h1" text="A web design|& *branding studio.*" />
            <Reveal as="p" className="lead" delay={0.25}>
              Strategy, design, development and growth in one place, for brands that want to be clear and easy to find.
            </Reveal>
          </div>
          <Reveal as="figure" className="shot is-wide" y={50} delay={0.15}>
            <img src="/photos/team.webp" alt={photos.hero.alt} width="1760" height="1100" fetchPriority="high" />
            <figcaption>Planned together · India × worldwide</figcaption>
          </Reveal>
        </div>
      </section>

      <section className="story" data-tone="light">
        <div className="about-in">
          <Title text="Built for brands|that outgrew|*ordinary.*" />
          <Reveal>
            <p>
              We created BrandPixo to close the gap between beautiful creative work and practical business results. That
              means positioning with substance, screens people understand and technology that works quietly in the
              background.
            </p>
            <p>
              Our approach stays direct. You work with the people shaping the strategy and making the work, not with
              layers of account management.
            </p>
            <EnquireButton variant="line" size="hero">
              Start a conversation <Arrow size={16} />
            </EnquireButton>
          </Reveal>
        </div>
      </section>

      <section className="crew" data-tone="light">
        <div className="about-in">
          <header>
            <div>
              <Eyebrow>One connected studio</Eyebrow>
              <Title text="Four skills,|*one* team." />
            </div>
            <Reveal as="p">A website, a brand and a campaign work best when the same people plan them together.</Reveal>
          </header>
          <Reveal as="ul" className="crew-grid" each y={50}>
            {crew.map(([art, name, role]) => (
              <li key={art}>
                <span>
                  <img src={`/photos/crew/${art}.webp`} alt="" width="604" height="756" loading="lazy" />
                </span>
                <h3>{name}</h3>
                <p>{role}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <Reel />
      <Values />

      <section className="belief" data-tone="light">
        <div className="about-in">
          <Reveal as="figure" className="shot" y={50}>
            <img
              src="/photos/cards/planning.webp"
              alt={photos.aboutPlanning.alt}
              width="1040"
              height="930"
              loading="lazy"
            />
          </Reveal>
          <div>
            <Eyebrow>What we believe</Eyebrow>
            <Title text="Premium is the feeling of *everything working.*" />
            <Reveal as="p">
              It is not a visual effect. It is a page that loads quickly, reads clearly and makes the next step obvious.
              That is the standard we work towards on every project.
            </Reveal>
          </div>
        </div>
      </section>

      <section className="where" data-tone="dark">
        <div className="about-in">
          <Eyebrow>Where we work</Eyebrow>
          <Title text="India *×* worldwide." />
          <Reveal className="where-grid" each y={40}>
            {places.map(({ name, tag, text }, i) => (
              <article key={name}>
                {i === 0 && <img src="/photos/skyline.webp" alt="" loading="lazy" />}
                <p className="spots-tag">{tag}</p>
                <h3>{name}</h3>
                <p>{text}</p>
              </article>
            ))}
          </Reveal>
          <p className="hello-lines">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
              {contact.phone}
            </a>
          </p>
        </div>
      </section>
      <Cta title="Let’s make|your brand" turns={['easy to find.', 'hard to forget.', 'clear.', 'stand out.']} />
    </div>
  );
}
