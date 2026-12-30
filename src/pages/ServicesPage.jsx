import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import Cta from '../components/Cta';
import Flaps, { FlipTitle } from '../components/Flaps';
import Title, { Accent, Eyebrow, Reveal, Words } from '../components/Title';
import { Arrow, ArrowDown, Turn } from '../components/Icons';
import { Mark } from '../components/Logo';
import { moreSkills, skills } from '../data/skills';
import { pad } from '../lib/frames';
import { ScrollTrigger, clamp, lerp, scrollToY, smooth, useMotion } from '../lib/motion';

const indiaTime = () =>
  new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }).format(new Date());
function Clock() {
  const [now, setNow] = useState(indiaTime);
  useEffect(() => {
    const timer = setInterval(() => setNow(indiaTime()), 5000);
    return () => clearInterval(timer);
  }, []);
  const [hours, minutes] = now.split(':');
  return (
    <div className="board-clock" aria-hidden="true">
      <span>
        India<b>local time</b>
      </span>
      <Flaps text={hours} className="is-hot" wait={6} />
      <em>:</em>
      <Flaps text={minutes} className="is-hot" wait={8} />
    </div>
  );
}

// The departures board. It holds two pages of five services; the button at the bottom flips to the other page.
function Board({ onPick }) {
  const [page, setPage] = useState(0);
  const [lamp, setLamp] = useState(0);
  const rows = (page === 0 ? skills : moreSkills).map((item, i) => ({ ...item, no: page * 5 + i + 1 }));
  return (
    <div className="flapboard">
      <div className="flapboard-head">
        <span className="flapboard-logo" aria-hidden="true">
          <Mark />
        </span>
        <Flaps text="Our services" className="is-title" />
        <Clock />
      </div>
      <div className="flapboard-labels" aria-hidden="true">
        <span>No.</span>
        <span>Service</span>
        <span>What you get</span>
        <span>Status</span>
      </div>
      <ol>
        {rows.map((row, i) => (
          <li key={i}>
            <a
              href={`#${page === 0 ? 'service' : 'more'}-${i + 1}`}
              className={lamp === i ? 'is-lit' : ''}
              onMouseEnter={() => setLamp(i)}
              onFocus={() => setLamp(i)}
              onClick={(event) => {
                event.preventDefault();
                onPick(page, i);
              }}
            >
              <span className="sr-only">
                {row.name}: {row.row[1].toLowerCase()}. Go to details
              </span>
              <Flaps text={pad(row.no, 2)} className="is-hot" wait={i * 3} />
              <Flaps text={row.row[0]} size={15} wait={i * 3 + 2} />
              <Flaps text={row.row[1]} size={21} className="flaps-get" wait={i * 3 + 5} />
              <Flaps text={lamp === i ? 'See more' : 'Open now'} size={8} className="flaps-status" wait={i * 3 + 9} />
              <span className="flapboard-go" aria-hidden="true">
                Details{' '}
                <i>
                  <ArrowDown size={12} />
                </i>
              </span>
            </a>
          </li>
        ))}
      </ol>
      <div className="flapboard-foot">
        <span>
          Ten services, <b>one team</b>
        </span>
        <button type="button" onClick={() => setPage((value) => 1 - value)}>
          <Turn size={13} /> Show {page === 0 ? '06–10' : '01–05'}
        </button>
        <span>Or scroll. Every service is below ↓</span>
      </div>
    </div>
  );
}

// Five service cards coupled like carriages. On wide screens they roll sideways while the section is pinned.
const PULL = 1.15; // pixels of scroll for each pixel the cards travel
const showCard = (id) =>
  scrollToY(document.getElementById(id).getBoundingClientRect().top + window.scrollY - 100, { duration: 1.4 });

function Line({ ref }) {
  const root = useRef(null);
  const travel = useRef((i) => showCard(`service-${i + 1}`));
  const [now, setNow] = useState(0);
  useImperativeHandle(ref, () => ({ go: (i) => travel.current(i) }), []);
  useMotion(root, (el) => {
    const track = el.querySelector('.line-track');
    const cars = [...el.querySelectorAll('.car')];
    const pictures = cars.map((car) => car.querySelector('.car-pic img'));
    const wide = window.matchMedia('(min-width: 901px)');
    let trigger = null;
    let gap = 0;
    let shown = -1;
    const draw = (p) => {
      // each card rests for a moment in the middle of the screen
      const at = p * (cars.length - 1);
      const i = Math.floor(at);
      const f = at - i;
      const eased = i + lerp(f, smooth(f), 0.55);
      track.style.transform = `translate3d(${(-eased * gap).toFixed(1)}px,0,0)`;
      pictures.forEach((picture, n) => {
        picture.style.transform = `translate3d(${(clamp(eased - n, -1, 1) * 5).toFixed(2)}%,0,0) scale(1.12)`;
      });
      const near = Math.round(eased);
      if (near !== shown) {
        shown = near;
        setNow(near);
      }
    };
    const start = () => {
      stop();
      if (!wide.matches) return;
      el.classList.add('is-live');
      const measure = () => {
        gap = cars[1].offsetLeft - cars[0].offsetLeft;
        el.style.height = `${Math.round(gap * (cars.length - 1) * PULL + window.innerHeight)}px`;
      };
      measure();
      ScrollTrigger.addEventListener('refreshInit', measure);
      trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => draw(self.progress),
        onRefresh: (self) => draw(self.progress),
      });
      trigger.measure = measure;
      draw(0);
    };
    const stop = () => {
      if (trigger) {
        ScrollTrigger.removeEventListener('refreshInit', trigger.measure);
        trigger.kill();
        trigger = null;
      }
      el.classList.remove('is-live');
      el.style.height = '';
      track.style.transform = '';
      pictures.forEach((picture) => {
        picture.style.transform = '';
      });
    };
    const change = () => {
      start();
      ScrollTrigger.refresh();
    };
    start();
    wide.addEventListener('change', change);
    travel.current = (i) => {
      if (trigger)
        scrollToY(trigger.start + ((trigger.end - trigger.start) * i) / (cars.length - 1), { duration: 1.6 });
      else showCard(`service-${i + 1}`);
    };
    // keep a card in view when its link is reached with the keyboard
    const focus = (event) => {
      const i = cars.indexOf(event.target.closest('.car'));
      el.querySelector('.line-stage').scrollLeft = 0;
      if (i >= 0 && trigger && event.target.matches(':focus-visible')) travel.current(i);
    };
    el.addEventListener('focusin', focus);
    return () => {
      wide.removeEventListener('change', change);
      el.removeEventListener('focusin', focus);
      stop();
    };
  });
  return (
    <section ref={root} className="line" data-tone="light" data-quiet aria-label="Our five main services">
      <div className="line-stage" data-scene>
        <div className="line-track">
          {skills.map((skill, i) => (
            <article key={skill.name} className="car" id={`service-${i + 1}`}>
              <div className="car-pic">
                <img
                  src={`/photos/cards/${skill.art}.webp`}
                  alt=""
                  width="1040"
                  height="930"
                  loading={i ? 'lazy' : 'eager'}
                />
              </div>
              <div className="car-text">
                <header>
                  <Flaps text={pad(i + 1, 2)} className="is-big is-hot" />
                  <div>
                    <p>Service {pad(i + 1, 2)}</p>
                    <h2>{skill.name}</h2>
                  </div>
                  <span className="car-open">Open now</span>
                </header>
                <p className="car-label">Best for</p>
                <p className="car-quote">{skill.best}</p>
                <h3 className="title">
                  <Words text={skill.line} />
                </h3>
                <p className="car-copy">{skill.text}</p>
                <Button to={skill.to} size="hero">
                  {skill.cta} <Arrow size={16} />
                </Button>
                <p className="car-meta">
                  <span>
                    No. <b>{pad(i + 1, 2)}</b>
                  </span>
                  <span>
                    Team <b>{skill.group}</b>
                  </span>
                  <span>
                    You get <b>{skill.get}</b>
                  </span>
                </p>
              </div>
            </article>
          ))}
        </div>
        <Dock now={now} />
      </div>
    </section>
  );
}

function Dock({ now }) {
  return (
    <div className="dock">
      <span className="dock-label">Now showing</span>
      <Flaps text={pad(now + 1, 2)} className="is-hot is-small" />
      <b>{skills[now].name}</b>
      <span className="dock-dots" aria-hidden="true">
        {skills.map((skill, i) => (
          <i key={skill.name} className={i === now ? 'on' : ''} />
        ))}
      </span>
      <button type="button" onClick={() => scrollToY(0, { duration: 1.4 })}>
        All services ↑
      </button>
    </div>
  );
}

export default function ServicesPage() {
  const line = useRef(null);
  const pick = (page, i) => (page === 0 ? line.current.go(i) : showCard(`more-${i + 1}`));
  return (
    <>
      <section className="depart" data-tone="light">
        <div className="depart-in">
          <Eyebrow>Services</Eyebrow>
          <FlipTitle text="Web design, branding|and *SEO services.*" />
          <div className="depart-row">
            <Reveal as="p" className="lead">
              Everything a growing business needs to look good online and be found. Start with one service, or let one
              team plan them together.
            </Reveal>
            <p className="depart-hint">
              Pick a service or scroll{' '}
              <b aria-hidden="true">
                <ArrowDown size={12} />
              </b>
            </p>
          </div>
          <Reveal y={50}>
            <Board onPick={pick} />
          </Reveal>
        </div>
      </section>
      <Line ref={line} />
      <section className="more" data-tone="dark">
        <div className="more-in">
          <header>
            <div>
              <Eyebrow>More services</Eyebrow>
              <Title text="Five more ways|*we help.*" />
            </div>
            <Reveal as="p">
              Some projects need only one of these. Most use them to support a website, a rebrand or a campaign.
            </Reveal>
          </header>
          <div className="more-grid">
            {moreSkills.map((item, i) => (
              <Reveal
                as="article"
                key={item.id}
                id={`more-${i + 1}`}
                className={`more-card ${i === 0 ? 'is-light' : ''}`}
                y={40}
                data-tone={i === 0 ? 'light' : undefined}
              >
                <div className="more-top">
                  <p>{item.name}</p>
                  <Flaps text={`No. ${pad(i + 6, 2)}`} className="is-small is-hot" />
                </div>
                <h3>
                  <Accent text={item.head} />
                </h3>
                <p className="more-text">{item.text}</p>
                <ul>
                  {item.list.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
                <Link to={item.to} className="more-link">
                  {item.cta} <Arrow size={15} />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Cta
        turns={['stand out.', 'get found.', 'win trust.', 'bring leads.']}
        text="Not sure which service you need? Tell us your goal and we will suggest the simplest way to reach it."
      />
    </>
  );
}
