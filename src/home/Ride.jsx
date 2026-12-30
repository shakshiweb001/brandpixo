import { useRef } from 'react';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { FramePlayer, canPlayFrames, isPortrait, pad, whenQuiet } from '../lib/frames';
import { ScrollTrigger, clamp, scrollToY, smooth, useMotion } from '../lib/motion';
import { RIDE_FRAMES } from './rideFrames';

const stops = [
  {
    name: 'Discovery',
    note: 'We listen first',
    text: 'We learn about your business, customers and competitors, and agree on goals, pages and timeline.',
    get: 'A clear scope, page list and schedule.',
  },
  {
    name: 'Structure',
    note: 'Plan the pages',
    text: 'We plan the sitemap and page layouts so content and calls to action sit in the right place.',
    get: 'A sitemap and wireframes to approve.',
  },
  {
    name: 'Design',
    note: 'See it early',
    text: 'We design the key pages in full detail and refine them with your feedback before development.',
    get: 'Page designs you have signed off.',
  },
  {
    name: 'Build',
    note: 'Code and test',
    text: 'We build the site, then test it on different devices and browsers for speed, forms and SEO basics.',
    get: 'A tested website, ready to go live.',
  },
  {
    name: 'Launch',
    note: 'And support',
    text: 'We go live, connect Search Console and analytics, and stay available for fixes and improvements.',
    get: 'A live website, tracking and ongoing help.',
  },
];

// Realistic 3D studio icon resting over the skyline accent at the foot of each station board.
const Skyline = ({ i }) => (
  <div className="board-art" aria-hidden="true">
    <svg className="board-sky" viewBox="0 0 210 84">
      <circle cx="186" cy="16" r="11" fill="#e8803a" />
      <g fill="#d9713a">
        <path d="M0 52h16v32H0zM20 60h14v24H20zM150 46h15v38h-15zM170 56h16v28h-16z" />
      </g>
      <g fill="#c4a184">
        <path d="M36 44h13v40H36zM134 60h13v24h-13zM190 48h20v36h-20z" />
      </g>
    </svg>
    <img className="board-icon" src={`/art/ride/icon-${i + 1}.png`} alt="" width="128" height="128" loading="lazy" />
  </div>
);

const TRAVEL = 6525;
const LEGS = [
  [500, 1100],
  [1900, 2900],
  [3500, 4600],
  [5200, 6300],
]; // when the train moves
const HOLDS = [250, 1500, 3200, 4900, 6450]; // where the route buttons take you

export default function Ride() {
  const root = useRef(null);
  const jump = useRef(() => {});

  useMotion(root, (el) => {
    el.classList.add('is-live');
    const $$ = (selector) => [...el.querySelectorAll(selector)];
    const stills = $$('.ride-stop > picture');
    const boards = $$('.board');
    const canvas = el.querySelector('canvas');
    const hint = el.querySelector('.ride-hint');
    const fill = el.querySelector('.route-fill');
    const train = el.querySelector('.route-train');
    const dots = $$('.route button');
    let player = null;
    let folder = '';
    let begun = false;
    let counts = RIDE_FRAMES.f;
    let starts = []; // frames per leg, and where each leg begins in the sequence
    const show = (node, opacity) => {
      node.style.opacity = opacity.toFixed(3);
      node.style.visibility = opacity <= 0.002 ? 'hidden' : 'visible';
    };

    const draw = (p) => {
      const at = (a, b) => clamp((p - a) / (b - a));
      let leg = -1;
      let t = 0;
      let place = 0;
      LEGS.forEach(([a, b], i) => {
        const u = at(a, b);
        place += u;
        if (u > 0 && u < 1) {
          leg = i;
          t = u;
        }
      });
      const ready = Boolean(player?.shown);
      const here = Math.round(place);
      if (leg >= 0) {
        // frames sit between the two stills, which fade over the first and last step
        const count = counts[leg];
        const f = t * (count + 1);
        player?.seek(starts[leg] + clamp(f - 1, 0, count - 1));
        stills.forEach((still, i) => {
          if (ready) show(still, i === leg ? 1 - clamp(f) : i === leg + 1 ? clamp(f - count) : 0);
          else show(still, i === leg ? 1 : i === leg + 1 ? smooth(clamp((t - 0.3) / 0.4)) : 0);
        });
      } else {
        stills.forEach((still, i) => show(still, i === here ? 1 : 0));
        if (player?.started) player.seek(clamp(starts[here] - 1 + (player.direction > 0 ? 1 : 0), 0, starts[4] - 1));
      }
      boards.forEach((board, i) => {
        const into = i === 0 ? 1 : at(LEGS[i - 1][1] - 70, LEGS[i - 1][1] + 110);
        const away = i === 4 ? 0 : at(LEGS[i][0] - 110, LEGS[i][0] + 40);
        const shown = Math.min(into, 1 - away);
        show(board, shown);
        board.style.transform = `translate3d(0,${(38 * (1 - smooth(into)) + 60 * smooth(away)).toFixed(1)}px,0) rotate(${(-1.6 * (1 - smooth(shown))).toFixed(2)}deg)`;
      });
      fill.style.transform = `scaleX(${(place / 4).toFixed(4)})`;
      train.style.left = `${(place * 25).toFixed(3)}%`;
      dots.forEach((dot, i) => {
        dot.classList.toggle('done', place >= i - 0.02);
        dot.setAttribute('aria-current', i === here ? 'step' : 'false');
      });
      show(hint, 1 - at(160, 420));
    };

    const setup = () => {
      const tall = isPortrait();
      const next = tall ? 'm' : 'f';
      if (next === folder || !canPlayFrames()) return;
      folder = next;
      counts = RIDE_FRAMES[next];
      starts = counts.reduce((list, count) => [...list, list.at(-1) + count], [0]);
      player?.destroy();
      player = new FramePlayer(
        canvas,
        counts.flatMap((count, r) =>
          Array.from({ length: count }, (_, i) => `/art/ride/${next}/${r + 1}-${pad(i)}.webp`),
        ),
        { ahead: 8, behind: 4, priority: 'low' },
      );
      if (begun) player.load();
    };
    setup();
    draw(0);
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => draw(self.progress * TRAVEL),
      onRefresh: (self) => {
        setup();
        draw(self.progress * TRAVEL);
      },
    });
    // The frames download right after the hero's own, long before the train is on screen. If the visitor gets close first, they start at once.
    const begin = () => {
      if (begun) return;
      begun = true;
      player?.load();
      watch.disconnect();
    };
    let cancel = () => {};
    const queue = () => {
      cancel();
      cancel = whenQuiet(begin);
    };
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) begin();
      },
      { rootMargin: '400% 0px' },
    );
    watch.observe(el);
    const idle = setTimeout(queue, 4000);
    window.addEventListener('scroll', queue, { once: true, passive: true });
    jump.current = (i) =>
      scrollToY(trigger.start + ((trigger.end - trigger.start) * HOLDS[i]) / TRAVEL, { duration: 2.2 });
    return () => {
      cancel();
      clearTimeout(idle);
      window.removeEventListener('scroll', queue);
      watch.disconnect();
      player?.destroy();
      el.classList.remove('is-live');
    };
  });

  return (
    <>
      <div className="ride-intro" data-tone="light">
        <div>
          <Eyebrow>Our process</Eyebrow>
          <Title text="Five stops to *launch.*" />
        </div>
        <Reveal as="p" className="lead">
          Every website project takes the same route, so you always know what is next. Keep scrolling and ride along.
        </Reveal>
      </div>
      <section
        ref={root}
        className="ride"
        data-tone="light"
        data-quiet
        data-still
        aria-label="How a website project works"
      >
        <div className="ride-stage" data-scene>
          <canvas className="fill" aria-hidden="true" />
          <ol className="ride-stops">
            {stops.map((stop, i) => (
              <li key={stop.name} className="ride-stop">
                <picture>
                  <source media="(max-aspect-ratio: 4/5)" srcSet={`/art/ride/stop-${i + 1}-m.webp`} />
                  <img src={`/art/ride/stop-${i + 1}.webp`} alt="" width="1920" height="1080" loading="lazy" />
                </picture>
                <article className="board">
                  <div>
                    <span className="board-no" aria-hidden="true">
                      {pad(i + 1, 2)}
                    </span>
                    <h3>{stop.name}</h3>
                    <p className="board-note">{stop.note}</p>
                    <p className="board-text">{stop.text}</p>
                    <p className="board-get">
                      <b>You get</b>
                      {stop.get}
                    </p>
                    <Skyline i={i} />
                  </div>
                </article>
              </li>
            ))}
          </ol>
          <p className="ride-hint" aria-hidden="true">
            Scroll to ride ↓
          </p>
          <div className="route">
            <div>
              <span className="route-fill" aria-hidden="true" />
              <span className="route-train" aria-hidden="true">
                <i />
              </span>
              {stops.map((stop, i) => (
                <button key={stop.name} type="button" style={{ left: `${i * 25}%` }} onClick={() => jump.current(i)}>
                  <i aria-hidden="true" />
                  <span>{stop.name}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
