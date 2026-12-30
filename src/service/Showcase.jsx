import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Browser from '../components/Browser';
import { ArrowUpRight } from '../components/Icons';
import Title, { Eyebrow } from '../components/Title';
import { industryList } from '../data/industriesData';
import { addressOf, altOf, fullPicture, industryWork, kindName, picture } from '../data/work';
import { pad } from '../lib/frames';
import { ScrollTrigger, clamp, gsap, scrollToY, smooth, useMotion } from '../lib/motion';

const STEP = 900; // pixels of scroll for each website

// Pinned list of our websites, one for each industry. Scrolling reads down the page in the browser, then opens the next.
export default function Showcase() {
  const root = useRef(null);
  const go = useRef(() => {});
  const list = industryList.map((item) => ({
    ...item,
    site: industryWork[item.slug],
    address: addressOf(industryWork[item.slug]),
  }));

  useMotion(root, (el) => {
    const rows = [...el.querySelectorAll('.show-list > li')];
    const pictures = [...el.querySelectorAll('.show-demo .browser-view > div')];
    const chip = el.querySelector('.show-demo .browser-chip').lastChild;
    const bars = [...el.querySelectorAll('.show-bars i')];
    const url = el.querySelector('.show-demo .browser-url b');
    const media = gsap.matchMedia();
    media.add('(min-width: 901px)', () => {
      el.classList.add('is-live');
      el.style.height = `calc(100vh + ${STEP * rows.length}px)`;
      let shown = -1;
      let typed = -1;
      const draw = (p) => {
        const at = Math.min(p * rows.length, rows.length - 0.001);
        const now = Math.floor(at);
        const part = at - now;
        if (now !== shown) {
          shown = now;
          rows.forEach((row, i) => row.classList.toggle('on', i === now));
          chip.textContent = kindName(list[now].site);
        }
        rows[now].style.setProperty('--part', part.toFixed(3));
        bars.forEach((bar, i) => {
          bar.style.transform = `scaleX(${clamp(at - i).toFixed(3)})`;
        });
        pictures.forEach((picture, i) => {
          const into = i === 0 ? 1 : smooth(clamp((at - i + 0.16) / 0.3)); // the next page slides up over the last one
          picture.style.clipPath = `inset(${(100 - into * 100).toFixed(2)}% 0 0 0)`;
          const [w, h] = list[i].site.full;
          const rest = 1 - (w / h) * (picture.clientHeight / picture.clientWidth); // the part of the page below the window
          const read = smooth(clamp((at - i - 0.16) / 0.66));
          picture.firstChild.style.transform = `translate3d(0,${(-100 * rest * read).toFixed(3)}%,0)`;
        });
        const letters = Math.round(clamp(part * 5 + (now === 0 ? 1 : 0)) * list[now].address.length);
        if (letters + now * 1000 !== typed) {
          typed = letters + now * 1000;
          url.textContent = list[now].address.slice(0, letters) || ' ';
        }
      };
      const trigger = ScrollTrigger.create({
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => draw(self.progress),
        onRefresh: (self) => draw(self.progress),
      });
      go.current = (i) =>
        scrollToY(trigger.start + ((trigger.end - trigger.start) * (i + 0.4)) / rows.length, { duration: 1.2 });
      draw(0);
      return () => {
        trigger.kill();
        el.classList.remove('is-live');
        el.style.height = '';
      };
    });
    return () => media.revert();
  });

  return (
    <section ref={root} className="show" data-tone="light" data-quiet>
      <div className="show-stage" data-scene>
        <div className="show-in">
          <div className="show-copy">
            <Eyebrow>Our websites</Eyebrow>
            <Title text="Read a page|*up close.*" />
            <ol className="show-list">
              {list.map((item, i) => (
                <li key={item.slug} className={i === 0 ? 'on' : ''}>
                  <button type="button" onClick={() => go.current(i)}>
                    <i>{pad(i + 1, 2)}</i>
                    <b>{item.site.name}</b>
                    <span>{item.name}</span>
                  </button>
                  <div className="show-more">
                    <div>
                      <p>{item.site.line}</p>
                      <Link to={`/work/${item.site.slug}`}>
                        See the project <ArrowUpRight size={13} />
                      </Link>
                      <span className="show-inline">
                        <img src={picture(item.site)} alt={altOf(item.site)} width="900" height="540" loading="lazy" />
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
          <div className="show-demo" aria-hidden="true">
            <Browser address={list[0].address} chip={kindName(list[0].site)}>
              {list.map((item) => (
                <div key={item.slug}>
                  <img
                    src={fullPicture(item.site)}
                    alt=""
                    width={item.site.full[0]}
                    height={item.site.full[1]}
                    loading="lazy"
                  />
                </div>
              ))}
            </Browser>
            <p className="show-bars">
              {list.map((item) => (
                <span key={item.slug}>
                  <i />
                </span>
              ))}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
