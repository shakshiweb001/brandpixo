import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Browser from '../components/Browser';
import Button, { EnquireButton } from '../components/Button';
import { Arrow } from '../components/Icons';
import { Eyebrow, Words } from '../components/Title';
import { photos } from '../data/photos';
import { services } from '../data/site';
import { addressOf, altOf, getWork, kindName, picture } from '../data/work';
import { pad } from '../lib/frames';
import { ScrollTrigger, clamp, gsap, smooth, useMotion } from '../lib/motion';

const CUTS = [
  [0.06, 0.3],
  [0.36, 0.6],
  [0.66, 0.88],
]; // when each new layer is drawn over the last one

// Pinned opening of a service page: a real project (or a photo of the work) is built in four stages while you scroll.
// The first three stages are cut by art/photos.mjs.
export default function BuildHero({ id, service, page }) {
  const root = useRef(null);
  const no = services.findIndex((item) => item.id === id) + 1;
  const project = getWork(page.project);

  useMotion(
    root,
    (el) => {
      const $ = (selector) => el.querySelector(selector);
      const $$ = (selector) => [...el.querySelectorAll(selector)];
      const layers = $$('.build-layer').slice(1);
      const pen = $('.build-pen');
      const bars = $$('.build-steps i');
      const steps = $$('.build-steps li');
      const chip = $('.browser-chip');
      const word = chip.lastChild;
      const toast = $('.build-toast');
      const best = $('.build-best');
      const frame = $('.browser');
      let shown = -1;
      gsap.from($$('.wi'), { yPercent: 112, duration: 0.9, ease: 'power3.out', stagger: 0.06, delay: 0.05 });
      gsap.from([$('.eyebrow'), $('.lead'), $('.build-actions'), $('.build-steps')], {
        y: 24,
        autoAlpha: 0,
        duration: 0.8,
        ease: 'power3.out',
        stagger: 0.08,
        delay: 0.2,
      });

      const draw = (p) => {
        let edge = 0;
        let moving = 0;
        CUTS.forEach(([a, b], i) => {
          const t = clamp((p - a) / (b - a));
          const e = smooth(t);
          layers[i].style.clipPath = `inset(0 ${(100 - e * 100).toFixed(2)}% 0 0)`;
          if (t > 0 && t < 1) {
            edge = e;
            moving = Math.min(1, Math.sin(Math.PI * t) * 3);
          }
        });
        pen.style.transform = `translate3d(${(edge * 100).toFixed(2)}%,0,0)`;
        pen.style.opacity = moving.toFixed(2);
        const total = 0.7 + p * 3.75;
        bars.forEach((bar, i) => {
          bar.style.transform = `scaleX(${clamp(total - i).toFixed(3)})`;
        });
        const now = p < 0.2 ? 0 : p < 0.5 ? 1 : p < 0.78 ? 2 : 3;
        if (now !== shown) {
          shown = now;
          word.textContent = page.stages[now];
          steps.forEach((step, i) => step.classList.toggle('on', i === now));
        }
        const end = clamp((p - 0.86) / 0.09);
        toast.style.opacity = end;
        toast.style.transform = `translate3d(0,${((1 - end) * 16).toFixed(1)}px,0) scale(${(0.92 + 0.08 * end).toFixed(3)})`;
        const card = smooth(clamp((p - 0.8) / 0.14));
        best.style.opacity = card;
        best.style.transform = `translate3d(${(-40 * (1 - card)).toFixed(1)}px,${(26 * (1 - card)).toFixed(1)}px,0)`;
      };

      const media = gsap.matchMedia();
      media.add('(min-width: 901px)', () => {
        el.classList.add('is-pinned');
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => draw(self.progress),
          onRefresh: (self) => draw(self.progress),
        });
        draw(0);
        return () => {
          trigger.kill();
          el.classList.remove('is-pinned');
        };
      });
      media.add('(max-width: 900px)', () => {
        const trigger = ScrollTrigger.create({
          trigger: frame,
          start: 'top 82%',
          end: 'top 14%',
          onUpdate: (self) => draw(self.progress),
          onRefresh: (self) => draw(self.progress),
        });
        draw(0);
        return () => trigger.kill();
      });
      return () => media.revert();
    },
    [id],
  );

  return (
    <section ref={root} className="build" data-tone="light" data-quiet>
      <div className="build-stage" data-scene>
        <div className="build-in">
          <div className="build-copy">
            <Eyebrow>
              ( {pad(no, 2)} / {services.length} ) <i>—</i> {service.category}
            </Eyebrow>
            <h1 className="title" style={{ '--size': page.size }}>
              <Words text={page.h1} />
            </h1>
            <p className="lead">{service.tagline}</p>
            <div className="build-actions">
              <EnquireButton size="hero">
                Get a free quote <Arrow size={16} />
              </EnquireButton>
              <Button to="/work" variant="line" size="hero">
                See our work
              </Button>
            </div>
            <ol className="build-steps" aria-label="How a design comes together">
              {page.stages.map((name, i) => (
                <li key={name} className={i === 3 ? 'on' : ''}>
                  <span aria-hidden="true">
                    <i />
                  </span>
                  <b>{pad(i + 1, 2)}</b>
                  {name}
                </li>
              ))}
            </ol>
          </div>
          <div className="build-demo">
            <Browser address={project ? addressOf(project) : page.address} chip={page.stages[3]}>
              {[1, 2, 3].map((n) => (
                <img
                  key={n}
                  className="build-layer"
                  src={`/photos/stages/${id}-${n}.webp`}
                  alt=""
                  width="900"
                  height="540"
                />
              ))}
              <img
                className="build-layer"
                src={project ? picture(project) : `/photos/stages/${id}-4.webp`}
                alt={project ? altOf(project) : page.alt || photos[id].alt}
                width="900"
                height="540"
                fetchPriority="high"
              />
              <span className="build-pen" aria-hidden="true" />
            </Browser>
            <p className="build-toast" aria-hidden="true">
              {page.done}
            </p>
            <div className="build-best">
              <b>Best for</b>
              <p>{page.best}</p>
            </div>
            <p className="build-note">
              {project ? (
                <>
                  {kindName(project)} · <Link to={`/work/${project.slug}`}>{project.name}</Link>
                </>
              ) : (
                page.note
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
