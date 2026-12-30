import { Link, useParams } from 'react-router-dom';
import Button, { EnquireButton } from '../components/Button';
import { Arrow, Close } from '../components/Icons';
import { Mark } from '../components/Logo';
import LongShot from '../components/LongShot';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { industries, industryList } from '../data/industriesData';
import { projectSteps } from '../data/projectSteps';
import { services } from '../data/site';
import { industryWork, kindName } from '../data/work';
import { pad } from '../lib/frames';
import { accentLast } from '../lib/text';
import NotFoundPage from './NotFoundPage';

export default function IndustryPage() {
  const industry = industries[useParams().slug?.toLowerCase()];
  if (!industry) return <NotFoundPage />;
  const { slug, name, heading, intro, points, pagesHeading, pages, mistakes, serviceIds } = industry;
  const kind = name.toLowerCase();
  const project = industryWork[slug];
  return (
    <div key={slug}>
      <section className="trade" data-tone="light">
        <div className="trade-in">
          <div>
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link to="/">Home</Link> / <span aria-current="page">{name}</span>
            </nav>
            <Eyebrow>{name} websites</Eyebrow>
            <Title as="h1" text={accentLast(heading)} />
            <Reveal as="p" className="lead" delay={0.2}>
              {intro}
            </Reveal>
            <Reveal className="build-actions" delay={0.3}>
              <EnquireButton size="hero">
                Get a free quote <Arrow size={16} />
              </EnquireButton>
              <Button to="/work" variant="ghost" size="hero">
                See our work
              </Button>
            </Reveal>
          </div>
          <Reveal as="aside" className="trade-card" data-tone="dark" y={50} delay={0.15}>
            <p>
              <i>
                <Mark />
              </i>
              What to include
            </p>
            <ol>
              {pages.map(([page]) => (
                <li key={page}>{page}</li>
              ))}
            </ol>
            <p>{pages.length} pages · one clear path</p>
          </Reveal>
        </div>
      </section>

      <section className="trade-look" data-tone="light">
        <div className="trade-in">
          <Reveal y={60}>
            <LongShot item={project} chip={kindName(project)} />
            <p className="trade-note">
              <span>{project.line}</span>
              <Link to={`/work/${project.slug}`}>
                See {project.name} <Arrow size={15} />
              </Link>
            </p>
          </Reveal>
          <ul>
            {points.map(([title, text], i) => (
              <Reveal as="li" key={title} delay={i * 0.06}>
                <span aria-hidden="true">{pad(i + 1, 2)}</span>
                <h2>{title}</h2>
                <p>{text}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="trade-pages" data-tone="light">
        <div className="trade-in">
          <Eyebrow>Page by page</Eyebrow>
          <Title text={accentLast(pagesHeading)} />
          <Reveal as="ol" className="trade-grid" each y={40}>
            {pages.map(([page, text], i) => (
              <li key={page}>
                <span aria-hidden="true">{pad(i + 1, 2)}</span>
                <h3>{page}</h3>
                <p>{text}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="trade-avoid" data-tone="dark">
        <div className="trade-in">
          <div>
            <Eyebrow>Worth checking</Eyebrow>
            <Title text="Mistakes *to avoid.*" />
            <Reveal as="p">
              Look at your current website and see how many of these you can find. Each one sends visitors back to the
              search results.
            </Reveal>
          </div>
          <Reveal as="ul" each y={30}>
            {mistakes.map((mistake) => (
              <li key={mistake}>
                <i aria-hidden="true">
                  <Close size={13} />
                </i>
                {mistake}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="trade-steps" data-tone="light">
        <div className="trade-in">
          <Eyebrow>Process</Eyebrow>
          <Title text="How it *works.*" />
          <Reveal as="ol" each y={30}>
            {projectSteps.map(({ title, copy }, i) => (
              <li key={title}>
                <span aria-hidden="true">{pad(i + 1, 2)}</span>
                <h3>{title}</h3>
                <p>{copy}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="trade-end" data-tone="light">
        <div className="trade-in">
          <Reveal className="trade-talk" data-tone="dark" y={50}>
            <Title text={`Let’s plan your|*${kind}* website.`} />
            <p>Tell us where you are today and what you want next. We reply within one business day.</p>
            <div>
              <EnquireButton size="hero">
                Get a free quote <Arrow size={16} />
              </EnquireButton>
              <Button to="/services" variant="outline" size="hero">
                See our services
              </Button>
            </div>
          </Reveal>
          <nav className="trade-links" aria-label="Keep exploring">
            <p className="eyebrow">Keep exploring</p>
            <p>Services that fit</p>
            <ul>
              {serviceIds.map((id) => {
                const service = services.find((item) => item.id === id);
                return (
                  <li key={id}>
                    <Link to={service.to}>{service.name}</Link>
                  </li>
                );
              })}
            </ul>
            <p>Other industries</p>
            <ul>
              {industryList
                .filter((item) => item.slug !== slug)
                .map((item) => (
                  <li key={item.slug}>
                    <Link to={`/industries/${item.slug}`}>{item.name}</Link>
                  </li>
                ))}
            </ul>
          </nav>
        </div>
      </section>
    </div>
  );
}
