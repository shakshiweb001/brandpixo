import { useCallback, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import Logo, { Mark } from '../components/Logo';
import Button from '../components/Button';
import { Words } from '../components/Title';
import { Arrow, ArrowUpRight, Skip } from '../components/Icons';
import { isPortrait, pad } from '../lib/frames';
import { ScrollTrigger, clamp, gsap, inOut, isReduced, lerp, scrollToY, smooth } from '../lib/motion';
import { O, LOGO_BOX } from '../lib/logoPaths';
import { addressOf, altOf, drawers, kindName, picture, wheelWork } from '../data/work';

// Timeline positions are in the scroll pixels of a 900px tall screen and scale with the real one.
// The scene starts at START, with the first line and the logo already in place, and ends at TRAVEL.
const START = 2240;
const TRAVEL = 5940;
const READY = 5420;
const TURNS = 3;
const groups = drawers
  .map((name) => [name, wheelWork.filter((item) => item.drawer === name)])
  .filter(([, list]) => list.length);
const beats = [
  ['01 · The idea', 'Every website starts|as one *clear* idea.', [START - 2, START - 1, 2720, 2960]],
  ['02 · The build', 'We turn it into a site that *works.*', [3030, 3230, 3650, 3950]],
  ['03 · The growth', 'Each page brings in the next|enquiry. That’s how it *grows.*', [3980, 4180, 4480, 4680]],
];

// Pinned scene after the first screen: a line above the logo, then its letters leave, and the "o" breaks into
// pieces that fly out and become our projects on a wheel.
export default function Wheel() {
  const root = useRef(null);
  const wheel = useRef(null);
  const [filter, setFilter] = useState('All');
  const [active, setActive] = useState(0);
  const shown = useMemo(() => wheelWork.filter((item) => filter === 'All' || item.drawer === filter), [filter]);
  const current = shown[active % shown.length] || shown[0];

  useLayoutEffect(() => {
    const el = root.current;
    const $ = (selector) => el.querySelector(selector),
      $$ = (selector) => [...el.querySelectorAll(selector)];
    if (isReduced()) {
      el.classList.add('is-static');
      return () => el.classList.remove('is-static');
    }
    const logo = $('.hero-logo'),
      letters = $$('.hero-logo .logo-letters g'),
      ring = $('.hero-logo .logo-o'),
      arcs = $('.hero-logo .logo-arcs'),
      hub = $('.wheel-hub'),
      beatEls = $$('.beat'),
      head = $('.wheel-head'),
      foot = $$('.wheel-foot'),
      skip = $('.hero-skip'),
      cards = $$('.wcard');
    const S = { p: START, user: 0, open: 1, visible: cards.map((_, i) => i), spin: 0, active: -1, ready: null };
    let G = {};
    const seg = (a, b) => clamp((S.p - a) / (b - a));

    const measure = () => {
      const W = window.innerWidth,
        H = el.querySelector('.hero-stage').offsetHeight || window.innerHeight;
      const tall = isPortrait();
      const k = tall ? Math.min(W / 390, H / 844) : clamp(Math.min(W / 1440, H / 900), 0.5, 1.6);
      G = {
        W,
        H,
        tall,
        k,
        cx: W / 2,
        cy: H * (tall ? 0.47 : 0.54),
        rx: tall ? Math.min(150 * k, W * 0.4) : Math.min(548 * k, W * 0.39),
        ry: tall ? 74 * k : 135 * k,
        card: (tall ? 0.525 : 1) * k,
        logo: tall ? Math.min(W * 0.8, 560) : 873 * k,
      };
      G.unit = G.logo / LOGO_BOX.w;
      G.mark = 1.35;
      G.ring = O.r * G.unit * G.mark;
      el.style.setProperty('--card', G.card);
      el.style.setProperty('--logo', `${G.logo}px`);
    };

    const place = (node, x, y, scale, extra = '') => {
      node.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) scale(${scale.toFixed(4)}) ${extra}`;
    };
    const show = (node, opacity) => {
      node.style.opacity = opacity.toFixed(3);
      node.style.visibility = opacity <= 0.002 ? 'hidden' : 'visible';
    };

    const draw = () => {
      const p = S.p;
      show(logo, p > 3300 ? 0 : 1);
      place(logo, G.cx, G.cy, 1);
      const gone = seg(2530, 2900),
        centre = inOut(seg(2530, 2960));
      letters.forEach((g, i) => {
        const a = clamp(gone * 1.5 - (7 - i) * 0.07);
        g.style.opacity = (1 - a).toFixed(3);
        g.style.transform = `translateX(${(-84 * a).toFixed(1)}px)`;
      });
      const mx = (LOGO_BOX.x + LOGO_BOX.w / 2 - O.x) * centre,
        my = (LOGO_BOX.y + LOGO_BOX.h / 2 - O.y) * centre,
        ms = lerp(1, G.mark, centre);
      const split = seg(2580, 2960),
        length = (2 * Math.PI * O.r) / cards.length;
      ring.style.transform = `translate(${mx.toFixed(2)}px,${my.toFixed(2)}px) scale(${ms.toFixed(4)}) rotate(${(-90 + 180 * inOut(seg(2330, 2990))).toFixed(2)}deg)`;
      ring.style.strokeDasharray =
        split > 0 ? `${(length * (1 - 0.15 * split)).toFixed(2)} ${(length * 0.15 * split).toFixed(2)}` : 'none';
      ring.style.strokeDashoffset = (-length * 0.075 * split).toFixed(2);
      ring.style.opacity = p >= 3000 ? 0 : 1;
      const ao = seg(3000, 3240);
      arcs.style.transform = `translate(${mx.toFixed(2)}px,${my.toFixed(2)}px) scale(${(ms * (1 - 0.45 * ao)).toFixed(4)}) rotate(${(360 * inOut(seg(2330, 3000))).toFixed(2)}deg)`;
      arcs.style.opacity = (1 - ao).toFixed(3);
      // ring segments fly out and turn into the project cards
      const list = S.visible,
        count = list.length;
      const turn = TURNS > 0 ? [0, 1, 2].reduce((sum, i) => sum + inOut(seg(4250 + i * 417, 4590 + i * 417)), 0) : 0;
      const spun = turn + S.user;
      cards.forEach((card, i) => {
        const q = list.indexOf(i);
        if (q < 0 || p < 2996) {
          show(card, 0);
          return;
        }
        const t = inOut(clamp((p - 3000 - q * 34) / 640)),
          slow = smooth(clamp((p - 3040 - q * 34) / 930));
        const angle = Math.PI / 2 + ((q - spun) * 2 * Math.PI) / count + (1 - t) * Math.PI;
        const s = Math.sin(angle),
          d = (1 + s) / 2;
        const open = S.open;
        const x = G.cx + lerp(G.ring, G.rx, t) * Math.cos(angle) * open,
          y = G.cy + lerp(G.ring, G.ry, t) * s * open;
        const full = ((0.62 + 0.5 * d + 0.5 * d ** 24) / 1.62) * G.card * lerp(0.5, 1, open),
          bead = (0.135 / 1.62) * (G.ring / 57);
        let tilt = ((((angle * 180) / Math.PI + 90) % 180) + 180) % 180;
        if (tilt > 90) tilt -= 180;
        place(card, x, y, lerp(bead, full, t), `rotate(${(tilt * (1 - slow)).toFixed(2)}deg)`);
        show(card, lerp(1, 0.4 + 0.6 * d, t) * open);
        card.style.zIndex = Math.round(d * 40) + 2;
        card.style.setProperty('--pic', seg(3680 + q * 18, 3960 + q * 18).toFixed(3));
        card.style.setProperty('--tint', q % 5 === 2 ? (1 - t).toFixed(3) : 0);
      });
      const h = seg(3600, 4000);
      show(hub, h);
      place(hub, G.cx, G.cy - 4 * G.k, lerp(0.72, 1, h), `rotate(${(-spun * 36).toFixed(1)}deg)`);
      beatEls.forEach((beat, i) => {
        const [a, b, y, z] = beats[i][2];
        const into = seg(a, b),
          away = seg(y, z);
        show(beat, Math.min(into, 1 - away));
        beat.style.transform = `translate3d(-50%,${(14 * (1 - into) - 10 * away).toFixed(1)}px,0)`;
      });
      const hd = seg(4700, 5000);
      show(head, hd);
      head.style.transform = `translate3d(-50%,${(14 * (1 - hd)).toFixed(1)}px,0)`;
      const ft = seg(4850, 5300);
      foot.forEach((node) => {
        show(node, ft);
        node.style.transform = `translate3d(0,${(16 * (1 - ft)).toFixed(1)}px,0)`;
      });
      show(skip, 1 - seg(4400, 4630));
      const front = ((Math.round(spun) % count) + count) % count;
      if (front !== S.active) {
        S.active = front;
        setActive(front);
      }
      const ready = p >= READY;
      if (ready !== S.ready) {
        S.ready = ready;
        el.classList.toggle('is-ready', ready);
        if (ready) S.restart?.();
      }
    };

    measure();
    draw();
    const trigger = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        S.p = lerp(START, TRAVEL, self.progress);
        draw();
      },
      onRefresh: (self) => {
        measure();
        S.p = lerp(START, TRAVEL, self.progress);
        draw();
      },
    });
    // turning the wheel by hand, and slowly on its own
    let auto = null;
    let paused = false;
    let drag = null;
    let goal = null; // where the wheel is turning to, or null when it rests
    const stop = () => {
      gsap.killTweensOf(S, 'user');
      goal = null;
    };
    const go = (to, duration = 0.8, ease = 'power3.out') => {
      stop();
      goal = to;
      gsap.to(S, { user: to, duration, ease, onUpdate: draw, onComplete: stop });
    };
    // quick clicks add up: each one counts from where the last one was going
    const step = (by) => {
      go((goal ?? Math.round(S.user)) + by);
      S.restart();
    };
    S.restart = () => {
      auto?.kill();
      auto = gsap.delayedCall(3.4, () => {
        if (S.ready && !paused && !drag && !document.hidden && trigger.isActive)
          go(Math.round(S.user) + 1, 1.1, 'power3.inOut');
        S.restart();
      });
    };
    const toIndex = (q) => {
      const count = S.visible.length;
      let by = (q - S.active) % count;
      if (by > count / 2) by -= count;
      if (by < -count / 2) by += count;
      if (!by) return;
      go(Math.round(S.user) + by);
      S.restart();
    };
    wheel.current = {
      step,
      toIndex,
      isActive: (q) => q === S.active,
      position: (i) => S.visible.indexOf(i),
      refilter: (list) => {
        stop();
        gsap.killTweensOf(S, 'open');
        gsap
          .timeline()
          .to(S, { open: 0, duration: 0.34, ease: 'power2.in', onUpdate: draw })
          .add(() => {
            S.visible = list;
            const turnNow = [0, 1, 2].reduce((sum, i) => sum + inOut(seg(4250 + i * 417, 4590 + i * 417)), 0);
            S.user = -Math.round(turnNow);
            S.active = -1;
            draw();
          })
          .to(S, { open: 1, duration: 0.75, ease: 'back.out(1.35)', onUpdate: draw });
        S.restart();
      },
    };
    const hold = () => {
        paused = true;
      },
      free = () => {
        paused = false;
      };
    const zone = $('.wheel-zone');
    el.addEventListener('focusin', hold);
    el.addEventListener('focusout', free);
    cards.forEach((card) => {
      card.addEventListener('pointerenter', hold);
      card.addEventListener('pointerleave', free);
    });
    const down = (event) => {
      if (S.ready && event.button === 0) drag = { x: event.clientX, y: event.clientY, user: S.user, moved: false };
    };
    const move = (event) => {
      if (!drag) return;
      const dx = event.clientX - drag.x;
      if (!drag.moved && Math.abs(dx) < 8) return;
      if (!drag.moved) {
        drag.moved = true;
        el.classList.add('is-dragging');
        stop();
      }
      S.user = drag.user - dx / (G.rx * 0.62);
      draw();
    };
    const up = () => {
      if (drag?.moved) {
        S.dragged = performance.now();
        go(Math.round(S.user), 0.5);
        S.restart();
        el.classList.remove('is-dragging');
      }
      drag = null;
    };
    const swallow = (event) => {
      if (S.dragged && performance.now() - S.dragged < 250) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    zone.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move, { passive: true });
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    zone.addEventListener('click', swallow, true);
    zone.addEventListener('dragstart', (event) => event.preventDefault());
    return () => {
      trigger.kill();
      auto?.kill();
      gsap.killTweensOf(S);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, []);

  const choose = useCallback((group) => {
    setFilter(group);
    wheel.current?.refilter(wheelWork.map((_, i) => i).filter((i) => group === 'All' || wheelWork[i].drawer === group));
  }, []);
  const skipTo = () => {
    const el = root.current;
    scrollToY(el.offsetTop + (el.offsetHeight - window.innerHeight) * 0.9, { duration: 2.2 });
  };
  const openCard = (event, i) => {
    const w = wheel.current;
    if (!w) return;
    const q = w.position(i);
    if (!w.isActive(q)) {
      event.preventDefault();
      w.toIndex(q);
    }
  };

  return (
    <section ref={root} className="hero" data-tone="dark" data-quiet aria-label="Selected work">
      <div className="hero-stage" data-scene>
        <div className="hero-logo" aria-hidden="true">
          <Logo title="" />
        </div>
        {beats.map(([label, text]) => (
          <div key={label} className="beat">
            <p>{label}</p>
            <p className="beat-line">
              <Words text={text} />
            </p>
          </div>
        ))}

        <div className="wheel-head">
          <p className="eyebrow">Selected work</p>
          <h2 className="title">
            <Words text="Give it a *spin.*" />
          </h2>
          <div className="chips" role="group" aria-label="Filter projects">
            {[['All', wheelWork], ...groups].map(([group, list]) => (
              <button key={group} type="button" aria-pressed={filter === group} onClick={() => choose(group)}>
                {group} {group !== 'All' && <sup>{list.length}</sup>}
              </button>
            ))}
          </div>
        </div>
        <div className="wheel-zone">
          <span className="wheel-hub" aria-hidden="true">
            <Mark />
          </span>
          {wheelWork.map((item, i) => (
            <Link
              key={item.slug}
              to={`/work/${item.slug}`}
              className={`wcard ${current?.slug === item.slug ? 'is-front' : ''}`}
              onClick={(event) => openCard(event, i)}
              draggable="false"
              tabIndex={-1}
            >
              <span className="wcard-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <em>{addressOf(item)}</em>
              </span>
              <img src={picture(item)} alt={altOf(item)} width="900" height="540" loading="lazy" draggable="false" />
              <b>{item.name}</b>
            </Link>
          ))}
        </div>
        <div className="wheel-foot wheel-panel">
          <p className="wheel-count">
            {pad((active % shown.length) + 1, 2)} / {pad(shown.length, 2)}
          </p>
          <h3 key={current.slug}>{current.name}</h3>
          <p>
            {current.category} · {kindName(current)}
          </p>
          <div>
            <Button to={`/work/${current.slug}`} size="pill">
              View project <ArrowUpRight size={12} />
            </Button>
            <Button to="/work" variant="outline" size="pill">
              All work
            </Button>
          </div>
        </div>
        <div className="wheel-foot wheel-control">
          <button type="button" aria-label="Previous project" onClick={() => wheel.current?.step(-1)}>
            <Arrow />
          </button>
          <span className="dots" aria-hidden="true">
            {shown.map((item, i) => (
              <i key={item.slug} className={i === active % shown.length ? 'on' : ''} />
            ))}
          </span>
          <button type="button" aria-label="Next project" onClick={() => wheel.current?.step(1)}>
            <Arrow />
          </button>
        </div>
        <button type="button" className="hero-skip" onClick={skipTo}>
          Skip <Skip />
        </button>
      </div>
    </section>
  );
}
