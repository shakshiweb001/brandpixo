import { useRef } from 'react';
import Button, { EnquireButton } from '../components/Button';
import { Arrow, Check } from '../components/Icons';
import { Eyebrow, Words } from '../components/Title';
import { services } from '../data/site';
import { isPortrait, pad } from '../lib/frames';
import { ScrollTrigger, clamp, gsap, smooth, useMotion } from '../lib/motion';

const steps = [
  ['The whole city', 'People search in every street.'],
  ['Your street', 'They look for someone close by.'],
  ['Your front door', 'They want to know you are open.'],
  ['Their phone', 'Be the name they tap.'],
];
// When each photo starts to appear, and the point it zooms into (parts of the picture: wide, tall).
const stops = [
  { at: 0, wide: [0.44, 0.6], tall: [0.5, 0.62] },
  { at: 0.24, wide: [0.8, 0.4], tall: [0.72, 0.42] },
  { at: 0.48, wide: [0.47, 0.68], tall: [0.5, 0.52] },
  { at: 0.7, wide: [0.6, 0.45], tall: [0.5, 0.45] },
];
const FADE = 0.1;
const TIMES = [0, 0.3, 0.54, 0.77]; // when each step becomes the current one
const RATE = 6.4; // how fast the zoom runs: a photo grows this many times over the whole scroll

// The phone screen in the last photo as [left, top, right, bottom]. Printed by art/photos.mjs.
const SCREEN = { wide: [0.5145, 0.1227, 0.6845, 0.7653], tall: [0.1986, 0.1224, 0.8014, 0.764] };

// Opening of the SEO page: one long zoom from the city to the search on a customer's phone.
export default function ZoomHero({ service, page }) {
  const root = useRef(null);
  const no = services.findIndex((item) => item.id === 'seo') + 1;
  useMotion(root, (el) => {
    const $ = (selector) => el.querySelector(selector);
    const $$ = (selector) => [...el.querySelectorAll(selector)];
    const box = $('.zoom-box');
    const shots = $$('.zoom-shot');
    const copy = $('.zoom-copy');
    const veil = $('.zoom-veil');
    const rows = $$('.zoom-steps li');
    const phone = $('.zoom-phone');
    const words = $('.zoom-phone b');
    const typed = words.textContent;
    const results = $$('.zoom-phone li');
    el.classList.add('is-live');
    let shown = -1;
    let progress = 0;
    const show = (node, opacity) => {
      node.style.opacity = opacity.toFixed(3);
      node.style.visibility = opacity <= 0.002 ? 'hidden' : 'visible';
    };
    gsap.from($$('.zoom-copy .wi'), { yPercent: 112, duration: 0.9, ease: 'power3.out', stagger: 0.05, delay: 0.05 });

    const draw = (p) => {
      progress = p;
      const gone = smooth(clamp((p - 0.03) / 0.09));
      show(copy, 1 - gone);
      copy.style.transform = `translate3d(${(-60 * gone).toFixed(1)}px,0,0)`;
      show(veil, 1 - gone);
      shots.forEach((shot, i) => {
        const { at } = stops[i];
        const next = stops[i + 1];
        const visible = i === 0 ? 1 : smooth(clamp((p - at) / FADE));
        // hidden as soon as the next photo covers it completely
        show(shot, next && p >= next.at + FADE ? 0 : visible);
        // the last photo comes to rest with the whole phone in view
        const run = next ? p - at : 0;
        const scale = next ? RATE ** (Math.max(0, run) * 2.1) : 1 + 0.12 * (1 - smooth(clamp((p - at) / 0.2)));
        shot.style.transform = `scale(${scale.toFixed(4)})`;
      });
      const now = TIMES.filter((time) => p >= time).length - 1;
      if (now !== shown) {
        shown = now;
        rows.forEach((row, i) => {
          row.classList.toggle('done', i < now);
          row.classList.toggle('now', i === now);
        });
      }
      const letters = Math.round(clamp((p - 0.8) / 0.08) * typed.length);
      words.textContent = typed.slice(0, letters) || ' ';
      results.forEach((result, i) => {
        const t = smooth(clamp((p - 0.89 - i * 0.02) / 0.04));
        result.style.opacity = t;
        result.style.transform = `translateY(${((1 - t) * 14).toFixed(1)}px)`;
      });
    };
    const setup = () => {
      const kind = isPortrait() ? 'tall' : 'wide';
      const { clientWidth: W, clientHeight: H } = $('.zoom-stage');
      const ratio = kind === 'tall' ? 0.5 : 16 / 9;
      const w = Math.max(W, H * ratio);
      const h = w / ratio;
      box.style.width = `${w}px`;
      box.style.height = `${h}px`;
      box.style.margin = `${-h / 2}px 0 0 ${-w / 2}px`;
      shots.forEach((shot, i) => {
        const [x, y] = stops[i][kind];
        shot.style.transformOrigin = `${x * 100}% ${y * 100}%`;
      });
      const [left, top, right, bottom] = SCREEN[kind];
      const size = ((right - left) * w) / 300;
      phone.style.height = `${((bottom - top) * h) / size}px`;
      phone.style.transform = `translate(${left * w}px, ${top * h}px) scale(${size})`;
    };
    setup();
    draw(0);
    ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => draw(self.progress),
      onRefresh: (self) => {
        setup();
        draw(self.progress || progress);
      },
    });
    return () => {
      words.textContent = typed;
      el.classList.remove('is-live');
    };
  });

  return (
    <section ref={root} className="zoom" data-tone="dark" data-quiet>
      <div className="zoom-stage" data-scene>
        <div className="zoom-box">
          {[1, 2, 3, 4].map((n) => (
            <div key={n} className="zoom-shot">
              <picture>
                <source media="(max-aspect-ratio: 4/5)" srcSet={`/photos/zoom/${n}-m.webp`} />
                <img
                  className="fill"
                  src={`/photos/zoom/${n}.webp`}
                  alt=""
                  width="1920"
                  height="1080"
                  fetchPriority={n === 1 ? 'high' : 'low'}
                />
              </picture>
              {n === 4 && (
                <div className="zoom-phone" aria-hidden="true">
                  <p>
                    <span />
                    <b>coffee shop near me</b>
                  </p>
                  <ul>
                    <li>
                      <i>1</i>
                      <div>
                        <strong>Your business</strong>
                        <small>Open now · 2 min walk</small>
                        <em>
                          <u>Directions</u>
                          <u>Call</u>
                        </em>
                      </div>
                    </li>
                    {[2, 3].map((place) => (
                      <li key={place}>
                        <i>{place}</i>
                        <div>
                          <s />
                          <s />
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="zoom-veil" aria-hidden="true" />
        <div className="zoom-copy">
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
            <Button to="/contact" variant="outline" size="hero">
              Ask a question
            </Button>
          </div>
          <p className="zoom-best">
            <b>Best for</b> {page.best}
          </p>
        </div>
        <div className="zoom-steps">
          <p>Zooming in</p>
          <ol>
            {steps.map(([name, line], i) => (
              <li key={name} className={i === 0 ? 'now' : ''}>
                <span aria-hidden="true">
                  <Check size={12} />
                </span>
                <div>
                  <b>{name}</b>
                  <small>{line}</small>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
