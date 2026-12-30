import { Link, useParams } from 'react-router-dom';
import Button, { EnquireButton } from '../components/Button';
import Cta from '../components/Cta';
import { Arrow, ArrowUpRight } from '../components/Icons';
import LongShot from '../components/LongShot';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { industries } from '../data/industriesData';
import { services } from '../data/site';
import { getWork, kindName, work } from '../data/work';
import NotFoundPage from './NotFoundPage';

const conceptNotes = [
  'We made this design to explore an idea. It is not a client’s live website.',
  'The brand, prices, figures and reviews in the picture are examples.',
  'Like the direction? We can plan one around your own business and content.',
];

export default function ProjectPage() {
  const item = getWork(useParams().slug?.toLowerCase());
  if (!item) return <NotFoundPage />;
  const { slug, name, category, place, year, head, intro, part, built, link, changed } = item;
  const client = item.kind === 'client';
  const app = item.drawer === 'Apps';
  const industry = industries[item.industry];
  const next = work[(work.indexOf(item) + 1) % work.length];
  const facts = [
    [client ? 'Client' : 'Brand', `${name} · ${category}`],
    client ? ['Where', place] : ['Type', `Design concept, ${app ? 'mobile app' : 'website'}`],
    ['Our part', part.join(', ')],
    client ? ['Year', year] : ['Status', 'Not a live website'],
  ];
  const visit = (
    <Button href={link} variant="dark" size="mono" className="case-visit">
      Visit the live site <ArrowUpRight size={12} />
    </Button>
  );
  const ask = (
    <EnquireButton variant="dark" size="mono" className="case-visit">
      Plan {app ? 'an app' : 'a site'} like this <ArrowUpRight size={12} />
    </EnquireButton>
  );
  return (
    <article key={slug}>
      <section className="case" data-tone="light">
        <div className="case-in">
          <header className="case-bar">
            <Eyebrow>
              {kindName(item)} · {category}
            </Eyebrow>
            <Link to="/work">
              <Arrow size={13} /> All work
            </Link>
          </header>
          <div className="case-head">
            <div>
              <Title as="h1" text={head}>
                <span className="case-name">{name}</span>{' '}
              </Title>
              <Reveal as="p" className="lead" delay={0.2}>
                {intro}
              </Reveal>
              <Reveal delay={0.3}>{link ? visit : ask}</Reveal>
            </div>
            <Reveal as="dl" className="case-facts" delay={0.15} y={40}>
              {facts.map(([label, value]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </Reveal>
          </div>
          <Reveal className={`case-shot ${app ? 'is-app' : ''}`} y={70} delay={0.25} start="top bottom">
            <LongShot item={item} chip={client ? `Designed ${year}` : 'Concept'} eager />
          </Reveal>
        </div>
      </section>

      <section className="case-built" data-tone="dark">
        <div className="case-in">
          <Eyebrow>{client ? 'The website' : 'The concept'}</Eyebrow>
          <Title text="What we *designed.*" />
          <Reveal as="ul" each y={40}>
            {built.map(([title, text]) => (
              <li key={title}>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="case-about" data-tone="light">
        <div className="case-in">
          <div>
            <Eyebrow>
              <span className="case-label">About {client ? name : 'this concept'}</span>
            </Eyebrow>
            <Reveal as="ul" each y={24}>
              {(client ? item.about : conceptNotes).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </Reveal>
          </div>
          <div className="case-more">
            <p className="eyebrow">Services in this project</p>
            <ul>
              {item.services.map((id) => {
                const service = services.find((entry) => entry.id === id);
                return (
                  <li key={id}>
                    <Link to={service.to} className="under-link">
                      {service.name} <Arrow size={14} />
                    </Link>
                  </li>
                );
              })}
              {industry && (
                <li>
                  <Link to={`/industries/${industry.slug}`} className="under-link">
                    {industry.name} websites <Arrow size={14} />
                  </Link>
                </li>
              )}
            </ul>
            {link ? visit : ask}
            {client && (
              <p className="case-note">
                The picture shows the website as we designed it in {year}.
                {changed && ' The live site has changed since then.'}
              </p>
            )}
          </div>
        </div>
      </section>

      <Link to={`/work/${next.slug}`} className="case-next" data-tone="dark" data-quiet>
        <span className="case-in">
          <span>
            <span className="eyebrow">More work</span>
            <strong>
              {next.name} <em className="serif">next.</em>
            </strong>
          </span>
          <i aria-hidden="true">
            <Arrow size={28} />
          </i>
        </span>
      </Link>
      <Cta also={{ to: '/services', label: 'See our services' }} />
    </article>
  );
}
