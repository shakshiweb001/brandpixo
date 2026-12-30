import { useRef } from 'react';
import Title, { Eyebrow, Reveal, Words } from '../components/Title';
import Button from '../components/Button';
import { Arrow } from '../components/Icons';
import { ScrollTrigger, clamp, gsap, inOut, lerp, scrollToY, useMotion } from '../lib/motion';
import { pad } from '../lib/frames';
import { skills } from '../data/skills';

const cards = skills.slice(0, 4); // four fit side by side; the rest are on the services page

const TRAVEL = 1000; // length of the scene, counted in steps from 0 to 1000
const DEALT = 700; // from here on all the cards lie side by side
const GAP = 18;
const mix = (a, b, t) => a.map((value, i) => lerp(value, b[i], t));

// The cards wait in a tilted pile beside the heading. A short scroll deals them into one straight row,
// where every card can be read at the same time.
export default function Deck() {
  const root = useRef(null);

  useMotion(root, (el) => {
    const $ = (selector) => el.querySelector(selector);
    const $$ = (selector) => [...el.querySelectorAll(selector)];
    const media = gsap.matchMedia();

    media.add('(min-width: 1100px)', () => {
      el.classList.add('is-live');
      const intro = $('.deck-intro');
      const night = $('.deck-night');
      const items = $$('.deck-card').map((card) => ({
        card,
        body: card.querySelector('.deck-body'),
        shade: card.querySelector('.deck-shadow'),
      }));
      let G = {};
      let tone = '';
      const show = (node, opacity) => {
        node.style.opacity = opacity.toFixed(3);
        node.style.visibility = opacity <= 0.002 ? 'hidden' : 'visible';
      };

      const draw = (p) => {
        const seg = (from, to) => clamp((p - from) / (to - from));
        const gone = seg(20, 260);
        show(intro, 1 - gone);
        intro.style.transform = `translate3d(0,${(-34 * gone).toFixed(1)}px,0)`;
        show(night, seg(120, 480));

        // poses: x, y, z, rotateX, rotateZ, scale
        items.forEach(({ card, body, shade }, i) => {
          const wait = 34 * (3 - i); // the last card leaves the pile first
          const t = inOut(seg(60 + wait, 500 + wait));
          const pile = [298 * G.k, (8.3 * i - 19) * G.k, -5.6 * i, 56, 0.75 * i - 21.8, G.pile];
          const row = [(i - 1.5) * (G.w + GAP), G.y, 0, 0, 0, 1];
          const [x, y, z, rx, rz, scale] = mix(pile, row, t);
          const lift = Math.sin(Math.PI * t) * 34 * G.k;
          card.style.transform = `translate(-50%,-50%) translate3d(${x.toFixed(2)}px,${(y - lift).toFixed(2)}px,${z.toFixed(2)}px) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(4)})`;
          show(body, i === 0 ? 1 : clamp((t - 0.35) / 0.4));
          shade.style.opacity = lerp(0.9, 0.5, t).toFixed(3);
        });
        el.classList.toggle('is-dealt', p >= DEALT - 60);

        const next = p > 300 ? 'dark' : 'light';
        if (next !== tone) {
          tone = next;
          el.dataset.tone = next;
        }
      };

      const size = () => {
        const W = el.clientWidth;
        const H = window.innerHeight;
        const w = Math.min(400, (W - 2 * intro.offsetLeft - 3 * GAP) / 4);
        const h = clamp(w * 1.28, 390, Math.max(390, Math.min(480, H - 240)));
        const k = clamp(Math.min(W / 1440, H / 900), 0.6, 1.5);
        // the row sits a little below the middle, clear of the header
        G = { w, k, pile: Math.min(1.3, (382 * k) / w), y: 22 };
        el.style.setProperty('--card-w', `${w}px`);
        el.style.setProperty('--card-h', `${h}px`);
      };
      size();
      draw(0);
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => draw(self.progress * TRAVEL),
        onRefresh: (self) => {
          size();
          draw(self.progress * TRAVEL);
        },
      });
      // tabbing to a card that is still in the pile deals the cards first
      const reach = (event) => {
        if (event.target.closest('.deck-card') && trigger.progress * TRAVEL < DEALT)
          scrollToY(trigger.start + ((trigger.end - trigger.start) * (DEALT + 100)) / TRAVEL, { duration: 0.9 });
      };
      el.addEventListener('focusin', reach);
      return () => {
        el.removeEventListener('focusin', reach);
        el.classList.remove('is-live', 'is-dealt');
        el.removeAttribute('data-tone');
        [intro, night, ...items.flatMap((item) => Object.values(item))].forEach((node) => {
          node.style.transform = '';
          node.style.opacity = '';
          node.style.visibility = '';
        });
      };
    });

    // On small screens each card slides over the one before it.
    media.add('(max-width: 900px)', () => {
      $$('.deck-card').forEach((card, i, all) => {
        if (i === all.length - 1) return;
        gsap.to(card.querySelector('.deck-front'), {
          scale: 0.93,
          '--veil': 0.62,
          ease: 'none',
          scrollTrigger: { trigger: all[i + 1], start: 'top 92%', end: 'top 92px', scrub: true },
        });
      });
    });
    return () => media.revert();
  });

  return (
    <section ref={root} className="deck" data-quiet aria-label="What we do">
      <div className="deck-stage" data-scene>
        <div className="deck-night" aria-hidden="true" />
        <div className="deck-intro">
          <Eyebrow>What we do</Eyebrow>
          <Title text="Four skills.|*One* studio." />
          <Reveal as="p" className="lead">
            Your website, store, brand and search work better when one team plans them together. Start with one, or
            combine them.
          </Reveal>
          <p className="deck-hint">Scroll to see all four</p>
        </div>
        <div className="deck-cards">
          {cards.map((card, i) => (
            <article key={card.name} className="deck-card" style={{ '--i': i }}>
              <span className="deck-shadow" aria-hidden="true" />
              <div className="deck-front">
                <img src={`/photos/cards/${card.art}.webp`} alt="" width="1040" height="930" loading="lazy" />
                <div className="deck-body">
                  <span className="deck-no" aria-hidden="true">
                    {pad(i + 1, 2)} <i>/ {pad(cards.length, 2)}</i>
                  </span>
                  <h3>{card.name}</h3>
                  <p className="deck-head">
                    <Words text={card.head} />
                  </p>
                  <Button to={card.to} size="card">
                    {card.cta} <Arrow size={15} />
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
