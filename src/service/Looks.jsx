import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { kindName, picture, serviceWork } from '../data/work';
import { gsap, useMotion } from '../lib/motion';

// Three or four projects held like a hand of cards. They fan out on scroll; hover or tap brings one forward.
const seats = [
  [-112, 58, -13],
  [-30, 22, -6.5],
  [54, 0, 1],
  [136, 26, 8],
]; // x, y, rotation

export default function Looks({ id, look }) {
  const root = useRef(null);
  const items = serviceWork[id];
  const [front, setFront] = useState(items.length - 1);
  const chosen = items[front];
  useMotion(
    root,
    (el) => {
      const cards = [...el.querySelectorAll('.look-seat')];
      const line = gsap.timeline({ scrollTrigger: { trigger: el, start: 'top 82%', end: 'center 52%', scrub: 0.6 } });
      cards.forEach((card, i) =>
        line.fromTo(
          card,
          { x: 20 - i * 6, y: 160 + i * 12, rotation: -3 + i * 2 },
          {
            x: () => seats[i][0] * (window.innerWidth < 640 ? 0.36 : window.innerWidth < 901 ? 0.8 : 1),
            y: seats[i][1],
            rotation: seats[i][2],
            ease: 'power2.out',
            duration: 1,
          },
          i * 0.06,
        ),
      );
    },
    [id],
  );
  return (
    <section ref={root} className="looks" data-tone="light">
      <div className="svc-in">
        <div>
          <Eyebrow>Our work</Eyebrow>
          <Title text={look.title} />
          <Reveal as="p" className="svc-text">
            {look.text}
          </Reveal>
          <Reveal as="p" className="looks-hint">
            {items.length === 4 ? 'Four' : 'Three'} projects <i>·</i> pick one to bring it forward
          </Reveal>
          <Link className="looks-open" to={`/work/${chosen.slug}`}>
            See {chosen.name} <ArrowUpRight size={14} />
          </Link>
        </div>
        <div className="looks-fan">
          {items.map((item, i) => (
            <div
              key={item.slug}
              className="look-seat"
              style={{
                '--x': `${seats[i][0]}px`,
                '--y': `${seats[i][1]}px`,
                '--r': `${seats[i][2]}deg`,
                zIndex: front === i ? 9 : i,
              }}
            >
              <button
                type="button"
                className={`look ${front === i ? 'is-front' : ''}`}
                onMouseEnter={() => setFront(i)}
                onFocus={() => setFront(i)}
                onClick={() => setFront(i)}
                aria-pressed={front === i}
                aria-label={`Bring forward: ${item.name}, ${item.category}`}
              >
                <img src={picture(item)} alt="" width="900" height="540" loading="lazy" />
                <span className="look-foot">
                  <b>{item.name}</b> <i>·</i> {item.category}
                  <span className="look-kind">{kindName(item).split(' ')[0]}</span>
                </span>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
