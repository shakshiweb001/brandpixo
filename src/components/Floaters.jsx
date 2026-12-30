import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { contact } from '../data/site';
import { atFooter, pinnedScene, scrollToY } from '../lib/motion';
import { ArrowDown, WhatsApp } from './Icons';

// One button in the corner at a time. In the pinned scenes it is the scroll pill, because there it is not obvious that
// scrolling moves the story on; everywhere else it is WhatsApp. Sections can say no: data-quiet hides WhatsApp,
// data-still and a scene with its own controls (is-ready) hide the pill.
export default function Floaters() {
  const { pathname } = useLocation();
  const [cue, setCue] = useState(false);
  const [chat, setChat] = useState(false);
  useEffect(() => {
    const read = () => {
      const foot = atFooter(0.97);
      const scene = pinnedScene();
      const quiet = [...document.querySelectorAll('[data-quiet]')].some((el) => {
        const box = el.getBoundingClientRect();
        return box.top < window.innerHeight * 0.85 && box.bottom > window.innerHeight * 0.6;
      });
      setCue(Boolean(scene) && !foot && !scene.closest('[data-still], .is-ready'));
      setChat(!scene && !quiet && !foot && window.scrollY > 120);
    };
    const first = requestAnimationFrame(read);
    const timer = setInterval(read, 260);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(timer);
    };
  }, [pathname]);
  return (
    <>
      <button
        type="button"
        className={`cue ${cue ? '' : 'is-off'}`}
        tabIndex={cue ? 0 : -1}
        onClick={() => scrollToY(window.scrollY + window.innerHeight * 0.86)}
      >
        <span>Scroll</span>
        <ArrowDown />
      </button>
      <a
        className={`chat ${chat ? '' : 'is-off'}`}
        href={contact.whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={chat ? 0 : -1}
        aria-label="Chat with BrandPixo on WhatsApp"
      >
        <WhatsApp size={22} />
        <span>WhatsApp us</span>
      </a>
    </>
  );
}
