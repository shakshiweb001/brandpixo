import { useRef } from 'react';
import Title, { Eyebrow } from '../components/Title';
import { pad } from '../lib/frames';
import { ScrollTrigger, useMotion } from '../lib/motion';

const values = [
  ['Strategy before styling', 'We agree on the business goal first and choose the look second.'],
  ['Restraint with purpose', 'Every element earns its place. Good design feels composed, never crowded.'],
  ['Clarity at every stage', 'A focused process keeps decisions simple and progress easy to see.'],
  ['Direct and collaborative', 'You talk to the people doing the work, not to layers of account managers.'],
  ['Craft through delivery', 'The standard stays high from the first idea to the last detail on a phone.'],
  ['Clear scope, no pressure', 'You see the plan and the full cost before you commit to anything.'],
];

// The row nearest to the middle of the screen lights up while the others stay dimmed.
export default function Values() {
  const root = useRef(null);
  useMotion(root, (el) => {
    const rows = [...el.querySelectorAll('li')];
    let shown = -1;
    el.classList.add('is-live');
    const read = () => {
      const line = window.innerHeight * 0.5;
      let near = 0;
      let best = Infinity;
      rows.forEach((row, i) => {
        const box = row.getBoundingClientRect();
        const far = Math.abs(box.top + box.height / 2 - line);
        if (far < best) {
          best = far;
          near = i;
        }
      });
      if (near !== shown) {
        shown = near;
        rows.forEach((row, i) => row.classList.toggle('on', i === near));
      }
    };
    ScrollTrigger.create({ trigger: el, start: 'top bottom', end: 'bottom top', onUpdate: read, onRefresh: read });
    return () => el.classList.remove('is-live');
  });
  return (
    <section ref={root} className="values" data-tone="dark">
      <div className="values-in">
        <header>
          <div>
            <Eyebrow>Our values</Eyebrow>
            <Title text="What we *work by.*" />
          </div>
          <p aria-hidden="true">( 01–{pad(values.length, 2)} )</p>
        </header>
        <ol>
          {values.map(([name, text], i) => (
            <li key={name}>
              <span aria-hidden="true">{pad(i + 1, 2)}</span>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
