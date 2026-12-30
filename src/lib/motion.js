// Shared animation helpers: GSAP + ScrollTrigger for timelines, Lenis for smooth scrolling.
import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export const isReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const smooth = (t) => t * t * (3 - 2 * t);
export const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
export const out = (t) => 1 - (1 - t) ** 3;

let lenis = null;
export const getLenis = () => lenis;

export function startSmoothScroll() {
  if (lenis || isReduced()) return () => {};
  lenis = new Lenis({ lerp: 0.11, wheelMultiplier: 1, stopInertiaOnNavigate: true });
  lenis.on('scroll', ScrollTrigger.update);
  const tick = (time) => lenis?.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);
  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenis = null;
  };
}

export function scrollToY(y, { duration = 1.3, immediate = false } = {}) {
  if (lenis) lenis.scrollTo(y, { duration, immediate, force: true });
  else window.scrollTo({ top: y, behavior: 'auto' });
}

// True once the footer has come up to the given part of the screen: the header and the floating buttons step aside then.
export const atFooter = (part = 0.6) =>
  (document.querySelector('.foot-card')?.getBoundingClientRect().top ?? Infinity) < window.innerHeight * part;

// The full-screen scene that is held in place right now, if any. Such scenes are marked with data-scene and sit in a
// taller section, which is what makes them stay while the page scrolls.
export const pinnedScene = () =>
  [...document.querySelectorAll('[data-scene]')].reverse().find((el) => {
    const { top, height } = el.getBoundingClientRect();
    return Math.abs(top) < 2 && height > window.innerHeight * 0.8 && el.parentNode.offsetHeight > height + 40;
  });

// Runs an animation set-up scoped to one element. Skipped when the visitor prefers reduced motion.
export function useMotion(ref, setup, deps = []) {
  useLayoutEffect(() => {
    if (!ref.current || isReduced()) return undefined;
    let cleanup;
    const context = gsap.context(() => {
      cleanup = setup(ref.current);
    }, ref);
    return () => {
      cleanup?.();
      context.revert();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

export { gsap, ScrollTrigger };
