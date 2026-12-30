import { Fragment, useRef } from 'react';
import { gsap, useMotion } from '../lib/motion';
import { markup } from '../lib/text';

// Splits a heading into words that rise into place. Wrap words in *stars* for the serif accent
// and use | for a line break: "Five skills.|*One* studio."
export function Words({ text }) {
  return markup(text).map((line, l) => (
    <Fragment key={l}>
      {l > 0 && (
        <>
          {' '}
          <br />
        </>
      )}
      {line.map(({ word, accent }, i) => (
        <Fragment key={i}>
          {i > 0 && ' '}
          <span className="w">
            <span className={accent ? 'wi serif' : 'wi'}>{word}</span>
          </span>
        </Fragment>
      ))}
    </Fragment>
  ));
}

// The same *accent* markup without the word-by-word animation, for card titles and body text.
export const Accent = ({ text }) =>
  text.split('*').map((part, i) =>
    i % 2 ? (
      <em key={i} className="serif">
        {part}
      </em>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );

// `children` go inside the heading, before the animated words.
export default function Title({
  as: Tag = 'h2',
  text,
  className = '',
  animate = true,
  start = 'top 88%',
  delay = 0,
  children,
}) {
  const ref = useRef(null);
  useMotion(
    ref,
    (el) => {
      if (!animate) return;
      gsap.from(el.querySelectorAll('.wi'), {
        yPercent: 112,
        duration: 0.9,
        ease: 'power3.out',
        stagger: 0.045,
        delay,
        scrollTrigger: { trigger: el, start, once: true },
      });
    },
    [text],
  );
  return (
    <Tag ref={ref} className={`title ${className}`}>
      {children}
      <Words text={text} />
    </Tag>
  );
}

export const Eyebrow = ({ children, className = '' }) => <p className={`eyebrow ${className}`}>{children}</p>;

// Fades its children up when they scroll into view. Use `each` to stagger the direct children.
export function Reveal({
  as: Tag = 'div',
  children,
  className = '',
  each = false,
  y = 26,
  delay = 0,
  start = 'top 88%',
  ...rest
}) {
  const ref = useRef(null);
  useMotion(ref, (el) => {
    gsap.from(each ? el.children : el, {
      y,
      autoAlpha: 0,
      duration: 0.85,
      ease: 'power3.out',
      delay,
      stagger: each ? 0.08 : 0,
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: { trigger: el, start, once: true },
    });
  });
  return (
    <Tag ref={ref} className={className} {...rest}>
      {children}
    </Tag>
  );
}
