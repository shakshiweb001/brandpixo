import { useEffect, useRef, useState } from 'react';
import { gsap, isReduced, useMotion } from '../lib/motion';
import { markup, plain } from '../lib/text';

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
const jobs = new Map();
let timer = 0;

// One timer turns every moving tile on the page, so a full board stays cheap.
function tick() {
  for (const [tile, job] of jobs) {
    if (job.wait > 0) {
      job.wait -= 1;
      continue;
    }
    job.turns -= 1;
    tile.textContent = job.turns <= 0 ? job.to : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
    tile.classList.toggle('b'); // swaps between two identical keyframes, which restarts the drop
    if (job.turns <= 0) jobs.delete(tile);
  }
  if (!jobs.size) {
    clearInterval(timer);
    timer = 0;
  }
}

function flip(tiles, letters, wait = 0) {
  tiles.forEach((tile, i) => {
    if (tile.textContent === letters[i] && !jobs.has(tile)) return;
    jobs.set(tile, { to: letters[i], wait: wait + Math.floor(i * 0.7), turns: letters[i] === ' ' ? 2 : 5 + (i % 3) });
  });
  if (!timer && jobs.size) timer = setInterval(tick, 50);
}

const fit = (text, size) => [...text.toUpperCase().padEnd(size).slice(0, size)];

// A row of split-flap tiles. It is decoration: put the same words next to it for screen readers.
export default function Flaps({ text, size = text.length, className = '', wait = 0 }) {
  const ref = useRef(null);
  const [first] = useState(() => fit(text, size));
  const letters = useRef(first);
  const live = useRef(false);

  useEffect(() => {
    if (isReduced()) {
      live.current = true;
      return undefined;
    }
    const tiles = [...ref.current.children];
    tiles.forEach((tile) => {
      tile.textContent = ' ';
    });
    const watch = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      watch.disconnect();
      live.current = true;
      flip(tiles, letters.current, wait);
    });
    watch.observe(ref.current);
    return () => {
      watch.disconnect();
      live.current = false;
      tiles.forEach((tile) => jobs.delete(tile));
    };
  }, [wait]);

  useEffect(() => {
    letters.current = fit(text, size);
    if (!live.current) return;
    const tiles = [...ref.current.children];
    if (isReduced())
      tiles.forEach((tile, i) => {
        tile.textContent = letters.current[i];
      });
    else flip(tiles, letters.current);
  }, [text, size]);

  return (
    <span ref={ref} className={`flaps ${className}`} aria-hidden="true">
      {first.map((letter, i) => (
        <i key={i}>{letter}</i>
      ))}
    </span>
  );
}

// A heading whose letters turn into place like the board. Uses the *accent* and | line break markup.
export function FlipTitle({ text, as: Tag = 'h1', className = '' }) {
  const ref = useRef(null);
  useMotion(
    ref,
    (el) => {
      gsap.from(el.querySelectorAll('.fl'), {
        rotationX: -100,
        autoAlpha: 0,
        duration: 0.55,
        ease: 'back.out(1.7)',
        stagger: 0.022,
        delay: 0.1,
      });
    },
    [text],
  );
  return (
    <Tag ref={ref} className={`title flip-title ${className}`} aria-label={plain(text)}>
      {markup(text).map((line, l) => (
        <span key={l} className="flip-line" aria-hidden="true">
          {line.map(({ word, accent }, i) => (
            <span key={i}>
              {i > 0 && ' '}
              <span className={accent ? 'flip-word serif' : 'flip-word'}>
                {[...word].map((letter, n) => (
                  <span key={n} className="fl">
                    {letter}
                  </span>
                ))}
              </span>
            </span>
          ))}{' '}
        </span>
      ))}
    </Tag>
  );
}
