import { useRef } from 'react';
import { Accent } from '../components/Title';
import Title from '../components/Title';
import { Mark } from '../components/Logo';
import { services } from '../data/site';
import { getWork, kindName, picture } from '../data/work';
import { gsap, useMotion } from '../lib/motion';

// The film is a list of scenes: a line of text, or one of our projects on a coloured background.
const scenes = [
  { words: 'Pages people *understand.*' },
  { id: 'specialty-pediatric-solutions', back: '#cfd2f2' },
  { words: 'Brands people *remember.*', dark: true },
  { id: 'paws-whiskers', back: '#bfe0cb' },
  { words: 'Stores people *trust.*' },
  { id: 'kora-studio', back: '#d8d4cb' },
  { words: 'All made by *one team.*', dark: true },
  { id: 'live-junk-free', back: '#d9481c' },
];

// A tablet that lies back and tilts flat on scroll, playing a short film made of HTML instead of video.
export default function Reel() {
  const root = useRef(null);
  useMotion(root, (el) => {
    const tablet = el.querySelector('.tablet');
    const parts = [...el.querySelectorAll('.scene')];
    gsap.fromTo(
      tablet,
      { rotationX: 44, scale: 0.9, transformPerspective: 1500, transformOrigin: '50% 100%' },
      {
        rotationX: 0,
        scale: 1,
        ease: 'none',
        scrollTrigger: { trigger: el.querySelector('.tablet-seat'), start: 'top 96%', end: 'center 56%', scrub: 0.5 },
      },
    );

    const film = gsap.timeline({ repeat: -1, paused: true });
    parts.forEach((scene, i) => {
      const last = parts[(i - 1 + parts.length) % parts.length];
      const at = i * 2.3;
      film
        .set(scene, { zIndex: 2, autoAlpha: 1 }, at)
        .set(last, { zIndex: 1 }, at)
        .fromTo(
          scene,
          { clipPath: 'inset(100% 0% 0% 0%)' },
          { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.85, ease: 'power3.inOut' },
          at,
        )
        .fromTo(
          scene.firstChild,
          { yPercent: 34, scale: 1.08 },
          { yPercent: 0, scale: 1, duration: 1.25, ease: 'power3.out' },
          at + 0.12,
        )
        .to(scene.firstChild, { yPercent: -3, duration: 1.3, ease: 'none' }, at + 1.37)
        .set(last, { autoAlpha: 0 }, at + 0.9);
    });
    film.to({}, { duration: 0.2 }, parts.length * 2.3).time(1.1); // start with the first scene already up, never on an empty screen
    const watch = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) film.play();
      else film.pause();
    });
    watch.observe(tablet);
    return () => watch.disconnect();
  });
  return (
    <section ref={root} className="reel" data-tone="light">
      <p className="reel-line serif">A few of the websites and concepts we have designed.</p>
      <Title text="See it *in motion.*" />
      <div className="tablet-seat">
        <div className="tablet">
          <div className="tablet-screen" aria-hidden="true">
            {scenes.map(({ words, dark, id, back }) => (
              <div
                key={words || id}
                className={`scene ${dark ? 'is-dark' : ''} ${id ? 'is-page' : ''}`}
                style={{ background: back }}
                data-tone={dark ? 'dark' : undefined}
              >
                {words ? (
                  <p>
                    <Accent text={words} />
                  </p>
                ) : (
                  <img src={picture(getWork(id))} alt="" width="900" height="540" loading="lazy" />
                )}
                {id && (
                  <span>
                    {getWork(id).name} · {kindName(getWork(id))}
                  </span>
                )}
              </div>
            ))}
            <b className="tablet-tag">Our work</b>
          </div>
          <div className="tablet-tape" aria-hidden="true">
            <div>
              {[0, 1].map((n) => (
                <span key={n}>
                  {services.map((service) => (
                    <b key={service.id}>
                      {service.name}
                      <Mark />
                    </b>
                  ))}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
