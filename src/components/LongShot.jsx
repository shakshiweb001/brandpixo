import { useRef } from 'react';
import Browser from './Browser';
import { addressOf, altOf, fullPicture } from '../data/work';
import { gsap, useMotion } from '../lib/motion';

// A project's whole page inside a browser window. It rolls down while the pointer is over it;
// on touch screens it follows the scroll of the page. A click opens the full picture.
export default function LongShot({ item, chip, hint = true, eager = false }) {
  const ref = useRef(null);
  const [width, height] = item.full;
  useMotion(ref, (el) => {
    if (window.matchMedia('(hover: hover)').matches) return;
    const picture = el.querySelector('img');
    gsap.to(picture, {
      y: () => Math.min(0, el.querySelector('.longshot').clientHeight - picture.offsetHeight),
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 60%', end: 'bottom 40%', scrub: 0.6, invalidateOnRefresh: true },
    });
  });
  return (
    <div ref={ref}>
      <Browser address={addressOf(item)} chip={chip}>
        <a
          className="longshot"
          href={fullPicture(item)}
          target="_blank"
          rel="noopener"
          aria-label={`Open the full page of ${item.name}`}
          style={{ '--roll': `${Math.round(Math.min(15, 1.5 + (height / width) * 1.9) * 10) / 10}s` }}
        >
          <img
            src={fullPicture(item)}
            alt={altOf(item)}
            width={width}
            height={height}
            loading={eager ? 'eager' : 'lazy'}
          />
        </a>
        {hint && (
          <span className="longshot-hint" aria-hidden="true">
            <i>Hover to scroll · </i>Click to open
          </span>
        )}
      </Browser>
    </div>
  );
}
