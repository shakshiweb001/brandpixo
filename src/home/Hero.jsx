import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button, { EnquireButton } from '../components/Button';
import { Arrow, ArrowUpRight } from '../components/Icons';
import { Words } from '../components/Title';
import { kindName, pick, widePicture } from '../data/work';
import { gsap, useMotion } from '../lib/motion';

// The project on the floating card. Put another slug from src/data/work.js here to change it.
const [item] = pick('specialty-pediatric-solutions');

// The first screen: one large photo, the headline and a floating card with one project. It stays in place while
// you scroll: the photo moves closer, the text and the card leave at different speeds, and the logo scene
// slides over it like a sheet.
export default function Hero() {
  const root = useRef(null);
  const film = useRef(null);
  const [hasFilm, setHasFilm] = useState(false);

  // The photo is the first frame of the film, so the change from one to the other cannot be seen. It is there at once;
  // on larger screens the film starts after everything else has loaded.
  // Phones, slow or metered connections and visitors who prefer less motion keep the photo.
  useEffect(() => {
    const suits = window.matchMedia('(min-width: 901px) and (prefers-reduced-motion: no-preference)').matches;
    if (!suits || navigator.connection?.saveData) return undefined;
    const add = () => setHasFilm(true);
    if (document.readyState !== 'complete') {
      window.addEventListener('load', add, { once: true });
      return () => window.removeEventListener('load', add);
    }
    const timer = setTimeout(add, 200);
    return () => clearTimeout(timer);
  }, []);

  // Photo and film rest while the next scene covers them, so they never slow down the scroll animations.
  useEffect(() => {
    const el = root.current;
    const check = () => {
      const covered = el.nextElementSibling?.getBoundingClientRect().top <= 0;
      el.classList.toggle('is-covered', covered);
      const video = film.current;
      if (!video) return;
      const rest = covered || document.hidden;
      if (rest && !video.paused) video.pause();
      else if (!rest && video.paused) video.play().catch(() => {});
    };
    check();
    window.addEventListener('scroll', check, { passive: true });
    document.addEventListener('visibilitychange', check);
    return () => {
      window.removeEventListener('scroll', check);
      document.removeEventListener('visibilitychange', check);
    };
  }, [hasFilm]);

  useMotion(root, (el) => {
    const $ = (selector) => el.querySelector(selector);
    const line = gsap.timeline({
      defaults: { ease: 'none' },
      scrollTrigger: {
        trigger: el.parentNode,
        start: 'top top',
        end: () => `+=${window.innerHeight * 1.35}`,
        scrub: 0.5,
        invalidateOnRefresh: true,
      },
    });
    line
      .fromTo($('.front-photo'), { scale: 1 }, { scale: 1.2, duration: 1 }, 0)
      .fromTo($('.front-dark'), { opacity: 0 }, { opacity: 0.82, duration: 0.8 }, 0.2)
      .fromTo($('.front-copy'), { y: 0, autoAlpha: 1 }, { y: -150, autoAlpha: 0, duration: 0.55 }, 0.06)
      .fromTo($('.front-card'), { y: 0, rotation: 0 }, { y: -330, rotation: -5, duration: 1 }, 0)
      .fromTo($('.front-card'), { autoAlpha: 1 }, { autoAlpha: 0, duration: 0.25 }, 0.62);

    // the photo and the card follow the pointer a little, at different depths
    if (!window.matchMedia('(hover: hover) and (min-width: 901px)').matches) return undefined;
    const move = (selector) => {
      const node = $(selector);
      return ['x', 'y'].map((axis) => gsap.quickTo(node, axis, { duration: 1.1, ease: 'power3.out' }));
    };
    const [photoX, photoY] = move('.front-near');
    const [cardX, cardY] = move('.front-float');
    const follow = (event) => {
      const x = event.clientX / window.innerWidth - 0.5;
      const y = event.clientY / window.innerHeight - 0.5;
      photoX(-22 * x);
      photoY(-14 * y);
      cardX(30 * x);
      cardY(20 * y);
    };
    el.addEventListener('pointermove', follow, { passive: true });
    return () => el.removeEventListener('pointermove', follow);
  });

  return (
    <section ref={root} className="front" data-tone="dark" data-quiet data-scene>
      <div className="front-photo">
        <div className="front-near">
          <picture>
            <source media="(max-width: 900px)" srcSet="/photos/hero-bg-m.webp" />
            <img
              src="/photos/hero-bg.webp"
              alt="Five people planning a project around a meeting table"
              width="1280"
              height="720"
              fetchPriority="high"
            />
          </picture>
          {hasFilm && (
            <video
              ref={film}
              className="front-video"
              src="/photos/hero-bg.mp4"
              loop
              muted
              playsInline
              aria-hidden="true"
              onPlaying={(event) => event.currentTarget.classList.add('is-ready')}
            />
          )}
        </div>
      </div>
      <div className="front-light" aria-hidden="true" />
      <div className="front-dark" aria-hidden="true" />
      <div className="front-in">
        <div className="front-copy">
          <p className="eyebrow front-up">
            Website design <i>·</i> Branding <i>·</i> SEO
          </p>
          <h1 className="title">
            <Words text="Web design agency|for businesses|ready to *grow.*" />
          </h1>
          <p className="front-sub front-up">
            BrandPixo designs and builds websites, branding and SEO that explain what you do, build trust and turn
            visitors into enquiries.
          </p>
          <div className="front-actions front-up">
            <EnquireButton size="hero">
              Discuss your website <Arrow size={17} />
            </EnquireButton>
            <Button to="/work" variant="outline" size="hero">
              See our work
            </Button>
          </div>
          <p className="front-trust front-up">
            <span>Reply within one business day</span>
            <span>India × worldwide</span>
          </p>
        </div>
        <div className="front-card">
          <div className="front-float">
            <Link to={`/work/${item.slug}`} className="front-work front-up">
              <span className="front-screen">
                <img src={widePicture(item)} alt="" width="1308" height="818" />
              </span>
              <span className="front-name">
                <b>{item.name}</b>
                <small>{kindName(item)}</small>
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
