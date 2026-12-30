import { useRef } from 'react';
import { Turn } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { pad } from '../lib/frames';
import { ScrollTrigger, clamp, gsap, lerp, smooth, useMotion } from '../lib/motion';

const Wheel = ({ x }) => (
  <g className="wheel">
    <circle cx={x} cy="80" r="9.500" fill="#2e2a24" stroke="#f6eddc" strokeWidth="2.500" />
    <path d={`M${x - 6} 80h12M${x} 74v12`} stroke="#f6eddc" strokeWidth="1.800" />
  </g>
);

// The BrandPixo train as a small drawing: two carriages, seen from the side.
export const Train = () => (
  <svg className="train" viewBox="0 0 244 96" fill="none" aria-hidden="true">
    <path
      className="train-wind"
      d="M-54 34h34M-78 50h50M-46 66h28"
      stroke="rgba(243,237,225,.5)"
      strokeWidth="2.500"
      strokeLinecap="round"
    />
    <path
      d="M44 20 54 9h14l10 11M54 9h14"
      stroke="#8f877a"
      strokeWidth="2.500"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <rect x="3" y="20" width="108" height="56" rx="13" fill="#f6eddc" />
    <path d="M3 56h108v8a12 12 0 0 1-12 12H15A12 12 0 0 1 3 64Z" fill="#d9481c" />
    <rect x="14" y="30" width="24" height="18" rx="5" fill="#2e2a24" />
    <rect x="45" y="30" width="24" height="18" rx="5" fill="#2e2a24" />
    <rect x="76" y="30" width="24" height="18" rx="5" fill="#2e2a24" />
    <path d="m19 46 9-14h5l-9 14ZM50 46l9-14h5l-9 14ZM81 46l9-14h5l-9 14Z" fill="#fff" opacity=".16" />
    <rect x="110" y="62" width="14" height="6" rx="2" fill="#5b5348" />
    <path
      d="M123 33a13 13 0 0 1 13-13h56c26 0 46 19 48 44a11 11 0 0 1-11 12h-94a12 12 0 0 1-12-12V33Z"
      fill="#f6eddc"
    />
    <path d="M123 56h115.500c1 2.500 1.500 5 1.500 8a12 12 0 0 1-12 12h-93a12 12 0 0 1-12-12v-8Z" fill="#d9481c" />
    <rect x="134" y="30" width="24" height="18" rx="5" fill="#2e2a24" />
    <path d="M167 35a5 5 0 0 1 5-5h20c14 0 26 7 32 18h-52a5 5 0 0 1-5-5v-8Z" fill="#2e2a24" />
    <path d="m139 46 9-14h5l-9 14ZM176 46l9-14h7l-9 14Z" fill="#fff" opacity=".16" />
    <circle cx="230" cy="63" r="4.500" fill="#ffd98a" />
    <path className="train-light" d="m236 58 60-16v44l-60-18Z" fill="url(#beam)" />
    <defs>
      <linearGradient id="beam" x1="236" x2="296" y1="0" y2="0" gradientUnits="userSpaceOnUse">
        <stop stopColor="#ffd98a" stopOpacity=".38" />
        <stop offset="1" stopColor="#ffd98a" stopOpacity="0" />
      </linearGradient>
    </defs>
    <Wheel x={28} />
    <Wheel x={86} />
    <Wheel x={150} />
    <Wheel x={212} />
  </svg>
);

// How the work goes, step by step. The train keeps its place while the line and its stops slide past.
export default function Track({
  title,
  steps,
  text = 'Every project follows the same line. Keep scrolling and the train pulls into each stop.',
  outro = ['Then we look at the results', 'and *keep improving.*'],
}) {
  const root = useRef(null);
  useMotion(
    root,
    (el) => {
      const $ = (selector) => el.querySelector(selector);
      const stops = [...el.querySelectorAll('.track-stop')];
      const media = gsap.matchMedia();
      const last = stops.length - 1;
      const mark = (now) =>
        stops.forEach((stop, i) => {
          stop.classList.toggle('done', i < now);
          stop.classList.toggle('now', i === now);
        });

      media.add('(min-width: 901px)', () => {
        el.classList.add('is-live');
        el.style.height = `calc(100vh + ${last * 520}px)`;
        const rail = $('.track-rail');
        const fill = $('.track-fill');
        const bar = $('.track-bar i');
        const train = $('.train');
        const wheels = [...el.querySelectorAll('.wheel')];
        let shown = -1;
        let gap = 391;
        let calm = 0;
        const draw = (p, speed = 0) => {
          const at = p * last;
          const i = Math.min(last - 1, Math.floor(at));
          const x = (i + lerp(at - i, smooth(at - i), 0.7)) * gap;
          rail.style.transform = `translate3d(${(-x).toFixed(1)}px,0,0)`;
          fill.style.transform = `scaleX(${((x + 170) / (gap * last + 170)).toFixed(4)})`;
          bar.style.transform = `scaleX(${p.toFixed(4)})`;
          wheels.forEach((wheel) => {
            wheel.style.transform = `rotate(${(x * 3.2).toFixed(1)}deg)`;
          });
          train.style.setProperty('--wind', clamp(Math.abs(speed) / 1400).toFixed(2));
          clearTimeout(calm);
          calm = setTimeout(() => train.style.setProperty('--wind', 0), 140);
          const now = Math.round(x / gap);
          if (now !== shown) {
            shown = now;
            mark(now);
          }
        };
        const measure = () => {
          gap = stops[1].offsetLeft - stops[0].offsetLeft;
        };
        measure();
        const trigger = ScrollTrigger.create({
          trigger: el,
          start: 'top top',
          end: 'bottom bottom',
          onUpdate: (self) => draw(self.progress, self.getVelocity()),
          onRefresh: (self) => {
            measure();
            draw(self.progress);
          },
        });
        draw(0);
        return () => {
          clearTimeout(calm);
          trigger.kill();
          el.classList.remove('is-live');
          el.style.height = '';
        };
      });
      media.add('(max-width: 900px)', () => {
        const rail = $('.track-rail');
        const fill = $('.track-fill');
        let shown = -1;
        const draw = (p) => {
          fill.style.transform = `scaleY(${p.toFixed(4)})`;
          const now = Math.min(last, Math.floor(p * (last + 0.9)));
          if (now !== shown) {
            shown = now;
            mark(now);
          }
        };
        const trigger = ScrollTrigger.create({
          trigger: rail,
          start: 'top 62%',
          end: 'bottom 62%',
          onUpdate: (self) => draw(self.progress),
          onRefresh: (self) => draw(self.progress),
        });
        draw(0);
        return () => trigger.kill();
      });
      return () => media.revert();
    },
    [steps],
  );

  return (
    <section ref={root} className="track" data-tone="dark" data-quiet style={{ '--n': steps.length - 1 }}>
      <div className="track-stage" data-scene>
        <header>
          <Eyebrow>How it works</Eyebrow>
          <Title text={title} />
          <Reveal as="p">{text}</Reveal>
        </header>
        <div className="track-view">
          <Train />
          <div className="track-rail">
            <span className="track-line" aria-hidden="true" />
            <span className="track-fill" aria-hidden="true" />
            <ol>
              {steps.map((step, i) => (
                <li key={step.title} className={`track-stop ${i === 0 ? 'now' : ''}`}>
                  <i aria-hidden="true" />
                  <div>
                    <p>{pad(i + 1, 2)}</p>
                    <h3>{step.title}</h3>
                    <p>{step.desc}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="track-end">
              <Turn size={34} />
              <p>
                {outro[0]}{' '}
                <em className="serif">
                  {outro[1].split('*')[0]}
                  {outro[1].split('*')[1]}
                </em>
              </p>
            </div>
          </div>
        </div>
        <span className="track-bar" aria-hidden="true">
          <i />
        </span>
      </div>
    </section>
  );
}
