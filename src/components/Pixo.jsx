import { useEffect, useRef } from 'react';
import { isReduced } from '../lib/motion';

// Pixo's eyes are separate elements so they can look at the cursor and blink.
export default function Pixo({ className = '' }) {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (isReduced() || !window.matchMedia('(hover: hover)').matches) return undefined;
    const eyes = el.querySelector('.pixo-eyes');
    let frame = 0;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let visible = false;
    const step = () => {
      x += (tx - x) * 0.14;
      y += (ty - y) * 0.14;
      eyes.style.transform = `translate(${x.toFixed(2)}%, ${y.toFixed(2)}%)`;
      frame = visible && Math.abs(tx - x) + Math.abs(ty - y) > 0.03 ? requestAnimationFrame(step) : 0;
    };
    const move = (event) => {
      if (!visible) return;
      const box = el.getBoundingClientRect();
      const dx = event.clientX - (box.left + box.width * 0.42),
        dy = event.clientY - (box.top + box.height * 0.4);
      const far = Math.hypot(dx, dy) || 1;
      const pull = Math.min(1, far / 320);
      tx = (dx / far) * pull * 5.2;
      ty = (dy / far) * pull * 4.6;
      if (!frame) frame = requestAnimationFrame(step);
    };
    const watch = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    watch.observe(el);
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      watch.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', move);
    };
  }, []);
  return (
    <div ref={ref} className={`pixo ${className}`} aria-hidden="true">
      <img src="/art/pixo/stand.webp" alt="" width="900" height="900" loading="lazy" />
      <span className="pixo-eyes">
        <i />
        <i />
      </span>
    </div>
  );
}
