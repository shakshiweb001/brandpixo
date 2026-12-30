import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Logo, { Mark } from './Logo';
import Menu from './Menu';
import { EnquireButton } from './Button';
import { ScrollTrigger, atFooter, getLenis, pinnedScene } from '../lib/motion';

// The header is transparent and takes its colour from the section underneath: any element with
// data-tone="dark" switches it to cream. While you read down a page it steps aside, so it never covers the text; it
// returns with a soft background as soon as you scroll up. It stays in the pinned scenes, which leave room for it,
// and it leaves when the footer, which has its own, arrives.
export default function Nav() {
  const ref = useRef(null);
  const toggle = useRef(null);
  const { pathname } = useLocation();
  // The menu belongs to the page it was opened on, so it closes by itself when the address changes.
  const [openOn, setOpenOn] = useState(null);
  const open = openOn === pathname;
  const close = () => setOpenOn(null);

  useEffect(() => {
    const show = () => setOpenOn(pathname);
    window.addEventListener('bp:menu', show);
    return () => window.removeEventListener('bp:menu', show);
  }, [pathname]);
  useEffect(() => {
    const lenis = getLenis();
    if (open) lenis?.stop();
    else lenis?.start();
    document.documentElement.classList.toggle('menu-open', open);
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenOn(null);
        toggle.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  useEffect(() => {
    let frame = 0;
    let last = window.scrollY;
    let down = false;
    const read = () => {
      frame = 0;
      const nav = ref.current;
      if (!nav) return;
      const width = window.innerWidth;
      const low = window.innerHeight - 40;
      let logo = 'light';
      let side = 'light';
      let edge = 'light';
      for (const el of document.querySelectorAll('[data-tone]:not(.scene)')) {
        const { top, bottom, left, right } = el.getBoundingClientRect();
        const { tone } = el.dataset;
        const covers = (x, y) => top <= y && bottom > y && left <= x && right >= x;
        if (covers(width * 0.09, 41)) logo = tone;
        if (covers(width * 0.94, 41)) side = tone;
        if (covers(width * 0.94, low)) edge = tone;
      }
      const y = Math.max(0, window.scrollY);
      if (Math.abs(y - last) > 6) {
        down = y > last;
        last = y;
      }
      const free = y < 40 || Boolean(pinnedScene());
      const bar = !free && (!down || nav.hasAttribute('data-bar'));
      nav.toggleAttribute('data-bar', bar);
      nav.toggleAttribute('data-away', !free && down);
      nav.setAttribute('data-on', logo);
      nav.setAttribute('data-side', bar ? logo : side);
      document.documentElement.dataset.edge = edge;
      document.documentElement.toggleAttribute('data-end', atFooter());
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    const later = setTimeout(read, 400);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    ScrollTrigger.addEventListener('refresh', queue);
    return () => {
      cancelAnimationFrame(frame);
      clearTimeout(later);
      window.removeEventListener('scroll', queue);
      window.removeEventListener('resize', queue);
      ScrollTrigger.removeEventListener('refresh', queue);
    };
  }, [pathname]);

  return (
    <>
      <header ref={ref} className={`nav ${open ? 'is-open' : ''}`} data-on="light" data-side="light">
        <Link to="/" className="nav-logo" aria-label="BrandPixo home">
          <Logo />
        </Link>
        <div className="nav-side">
          <EnquireButton size="mono" className="nav-cta">
            Start a project <Mark />
          </EnquireButton>
          <button
            ref={toggle}
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="site-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={() => setOpenOn(open ? null : pathname)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>
      <Menu open={open} onClose={close} />
    </>
  );
}
