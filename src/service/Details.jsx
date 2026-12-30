import Glyph from '../components/Glyph';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { pad } from '../lib/frames';
import { accentLast } from '../lib/text';

// Six things that are included, in one rounded grid.
export function Included({ service, icons }) {
  return (
    <section className="incl" data-tone="light">
      <div className="svc-in">
        <Eyebrow>What you get</Eyebrow>
        <Title text={accentLast(service.featuresHeading)} />
        <Reveal as="ol" className="incl-grid" y={50}>
          {service.features.map((item, i) => (
            <li key={item.title}>
              <span className="incl-no" aria-hidden="true">
                {pad(i + 1, 2)}
              </span>
              <Glyph name={icons[i]} />
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  );
}

// The two longer explanations about the service, each with a picture.
export function GoodToKnow({ service, art }) {
  const listed = service.contentSections.find((item) => item.list?.length);
  const items = service.contentSections.filter((item) => item !== listed);
  return (
    <section className="know" data-tone="light">
      <div className="svc-in">
        <Eyebrow>Before you decide</Eyebrow>
        <Title text="Good *to know.*" />
        <div className="know-grid">
          {items.map((item, i) => (
            <Reveal as="article" key={item.title} className="know-card" y={50} delay={i * 0.08}>
              <span className="know-pic">
                <img src={`/photos/cards/${art[i] || art[0]}.webp`} alt="" width="1040" height="930" loading="lazy" />
              </span>
              <div>
                <h3>{item.title}</h3>
                {item.paragraphs?.map((text) => (
                  <p key={text}>{text}</p>
                ))}
                {item.list?.length > 0 && (
                  <ul>
                    {item.list.map((line) => (
                      <li key={line}>{line}</li>
                    ))}
                  </ul>
                )}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
