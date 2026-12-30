import { Link } from 'react-router-dom';
import PostCard from '../components/PostCard';
import { Arrow } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { getBlogPost } from '../data/blogPosts';
import { relatedServices, serviceReading } from '../data/internalLinks';
import { services } from '../data/site';
import { pad } from '../lib/frames';

const find = (id) => services.find((item) => item.id === id);

// Articles about the service and the services that are often combined with it.
export function Reading({ id }) {
  return (
    <section className="read" data-tone="light">
      <div className="svc-in">
        <Eyebrow>From the blog</Eyebrow>
        <Title text="Keep *reading.*" />
        <Reveal className="post-grid" each y={40}>
          {serviceReading[id].map((slug) => (
            <PostCard key={slug} post={getBlogPost(slug)} />
          ))}
        </Reveal>
        <div className="pairs">
          <h3>Works well with</h3>
          <ul>
            {relatedServices[id].map(([other, reason]) => (
              <li key={other}>
                <Link to={`/services/${other}`}>
                  <b>{find(other).name}</b>
                  <span>{reason}</span>
                  <Arrow size={16} />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

// Every service as a pill, then a dark band that leads to the next one.
export default function Onward({ id }) {
  const at = services.findIndex((item) => item.id === id);
  const next = services[(at + 1) % services.length];
  return (
    <>
      <nav className="pills" data-tone="light" aria-label="All services">
        <div className="svc-in">
          <p>Services ( 01–{services.length} )</p>
          <ul>
            {services.map((item, i) => (
              <li key={item.id}>
                <Link to={item.to} aria-current={item.id === id ? 'page' : undefined}>
                  <i>{pad(i + 1, 2)}</i>
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>
      <Link to={next.to} className="next" data-tone="dark">
        <span className="svc-in">
          <span>
            <span className="eyebrow">Next service →</span>
            <span className="title">
              {next.name} <em className="serif">next.</em>
            </span>
            <span className="next-line">{next.line}</span>
          </span>
          <span className="next-pic">
            <img src={`/photos/cards/${next.id}.webp`} alt="" width="1040" height="930" loading="lazy" />
          </span>
        </span>
      </Link>
    </>
  );
}
