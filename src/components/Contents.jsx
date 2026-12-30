import { useEffect, useState } from 'react';
import { scrollToY } from '../lib/motion';
import { pad } from '../lib/frames';

// "On this page": a numbered list that follows the reader down the text.
export default function Contents({ items }) {
  const [now, setNow] = useState(0);
  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      let current = 0;
      items.forEach(({ id }, i) => {
        if (document.getElementById(id)?.getBoundingClientRect().top < window.innerHeight * 0.36) current = i;
      });
      setNow(current);
    };
    const queue = () => {
      if (!frame) frame = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', queue, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', queue);
    };
  }, [items]);

  const jump = (event, id) => {
    event.preventDefault();
    const heading = document.getElementById(id);
    scrollToY(heading.getBoundingClientRect().top + window.scrollY - 110, { duration: 1.1 });
    heading.focus({ preventScroll: true });
    window.history.replaceState(window.history.state, '', `#${id}`);
  };

  return (
    <nav className="contents" aria-label="On this page">
      <p className="eyebrow">On this page</p>
      <ol>
        {items.map(({ id, title }, i) => (
          <li key={id} className={i === now ? 'on' : ''}>
            <a href={`#${id}`} onClick={(event) => jump(event, id)} aria-current={i === now ? 'location' : undefined}>
              <i aria-hidden="true">{pad(i + 1, 2)}</i>
              {title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
