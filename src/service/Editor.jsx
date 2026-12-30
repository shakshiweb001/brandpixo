import { useEffect, useId, useRef, useState } from 'react';
import { Check } from '../components/Icons';
import Browser from '../components/Browser';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { isReduced } from '../lib/motion';

const kinds = {
  page: {
    title: 'Change it *yourself.*',
    text: 'Opening hours, offers and photos change all the time. Your team can update them without calling a developer. Try it: type in a field, then press Publish.',
    panel: 'Edit page',
    address: 'your-website.com',
    image: '/photos/cafe.webp',
    first: ['Heading', 'Open until 8 pm'],
    old: 'Open until 6 pm',
    second: ['Text', 'Fresh coffee and cake, Monday to Saturday.'],
    button: 'Plan a visit',
    toggle: 'Show the button',
  },
  product: {
    title: 'Run it *yourself.*',
    text: 'Add products, change prices and update stock in a few clicks. We hand over a tidy store and show your team how it works. Try it: change a field, then press Publish.',
    panel: 'Edit product',
    address: 'your-store.com',
    image: '/photos/clay.webp',
    first: ['Product name', 'Clay cup, large'],
    old: 'Clay cup',
    second: ['Price', '₹450'],
    button: 'Add to cart',
    toggle: 'In stock',
  },
};

// A small working editor. It types one change by itself, then it is the visitor's turn.
export default function Editor({ kind }) {
  const demo = kinds[kind];
  const id = useId();
  const root = useRef(null);
  const taken = useRef(false);
  const [first, setFirst] = useState(() => (isReduced() ? demo.first[1] : demo.old));
  const [second, setSecond] = useState(demo.second[1]);
  const [on, setOn] = useState(true);
  const [step, setStep] = useState(2);
  const edit = (set) => (event) => {
    taken.current = true;
    set(event.target.value);
    setStep(0);
  };
  const publish = () => {
    taken.current = true;
    setStep(1);
    setTimeout(() => setStep(2), 650);
  };

  useEffect(() => {
    if (isReduced()) return undefined;
    const timers = [];
    const later = (ms, run) =>
      timers.push(
        setTimeout(() => {
          if (!taken.current) run();
        }, ms),
      );
    const watch = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        watch.disconnect();
        let start = 0;
        while (demo.old[start] === demo.first[1][start] && start < demo.old.length) start += 1;
        let at = 900;
        later(at - 200, () => setStep(0));
        for (let i = demo.old.length; i > start; i -= 1) {
          later(at, () => setFirst(demo.old.slice(0, i - 1)));
          at += 70;
        }
        for (let i = start; i < demo.first[1].length; i += 1) {
          at += 85;
          later(at, () => setFirst(demo.first[1].slice(0, i + 1)));
        }
        later(at + 700, () => setStep(1));
        later(at + 1500, () => setStep(2));
      },
      { threshold: 0.5 },
    );
    watch.observe(root.current);
    return () => {
      watch.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [demo]);

  return (
    <section className="edit" data-tone="light">
      <div className="svc-in">
        <div>
          <Eyebrow>Easy editing</Eyebrow>
          <Title text={demo.title} />
          <Reveal as="p" className="svc-text">
            {demo.text}
          </Reveal>
          <p className="edit-steps" aria-hidden="true">
            {['Edit', 'Publish', 'Live'].map((name, i) => (
              <span key={name} className={i === step ? 'on' : ''}>
                {name}
              </span>
            ))}
          </p>
        </div>
        <Reveal y={50}>
          <div ref={root} className="edit-box">
            <form
              className="edit-panel"
              onSubmit={(event) => {
                event.preventDefault();
                publish();
              }}
            >
              <p>{demo.panel}</p>
              <label htmlFor={`${id}a`}>{demo.first[0]}</label>
              <input
                id={`${id}a`}
                value={first}
                onChange={edit(setFirst)}
                onFocus={() => {
                  taken.current = true;
                }}
                maxLength={34}
                autoComplete="off"
              />
              <label htmlFor={`${id}b`}>{demo.second[0]}</label>
              <input
                id={`${id}b`}
                value={second}
                onChange={edit(setSecond)}
                onFocus={() => {
                  taken.current = true;
                }}
                maxLength={70}
                autoComplete="off"
              />
              <label className="edit-switch">
                <input
                  type="checkbox"
                  checked={on}
                  onChange={(event) => {
                    taken.current = true;
                    setOn(event.target.checked);
                    setStep(0);
                  }}
                />
                <span aria-hidden="true" />
                {demo.toggle}
              </label>
              <div>
                <span role="status">{['Not saved yet', 'Saving…', 'Saved'][step]}</span>
                <button type="submit" className="btn btn-solid btn-small">
                  Publish
                </button>
              </div>
            </form>
            <Browser address={demo.address} className={`edit-view is-${kind} ${step === 2 ? 'is-saved' : ''}`}>
              <img src={demo.image} alt="" loading="lazy" />
              <div>
                <p className="edit-title">{first || ' '}</p>
                <p>{second || ' '}</p>
                {kind === 'page' ? (
                  on && <span>{demo.button}</span>
                ) : (
                  <span className={on ? '' : 'off'}>{on ? demo.button : 'Sold out'}</span>
                )}
              </div>
              <em aria-hidden="true">
                <Check size={14} /> Live
              </em>
            </Browser>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
