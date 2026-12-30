import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import Comments from '../components/Comments';
import Contents from '../components/Contents';
import Cta from '../components/Cta';
import PostCard from '../components/PostCard';
import SoftPic from '../components/SoftPic';
import { Arrow } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { blogPosts, getBlogPost } from '../data/blogPosts';
import { articleServices } from '../data/internalLinks';
import { services } from '../data/site';
import { pad } from '../lib/frames';
import { accentTitle, author, sized } from '../lib/posts';
import { renderRich } from '../utils/richText';
import NotFoundPage from './NotFoundPage';

const List = ({ items }) => (
  <ul className="art-list">
    {items.map((item) => (
      <li key={item}>{renderRich(item)}</li>
    ))}
  </ul>
);
const Table = ({ table: { headers, rows } }) => (
  <div className="art-table" role="region" aria-label={headers.join(', ')} tabIndex={0}>
    <table>
      <thead>
        <tr>
          {headers.map((cell) => (
            <th key={cell} scope="col">
              {cell}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((row, r) => (
          <tr key={r}>
            {row.map((cell, c) => (
              <td key={c}>{renderRich(cell)}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

// Sections use `blocks` when text, sub-headings, photos, tables and steps need a set order.
function Block({ block }) {
  if (block.heading) return <h3>{block.heading}</h3>;
  if (block.text) return <p>{renderRich(block.text)}</p>;
  if (block.image)
    return (
      <SoftPic
        as="figure"
        src={sized(block.image.src, 1320)}
        alt={block.image.alt}
        width="1200"
        height="800"
        loading="lazy"
      />
    );
  if (block.table) return <Table table={block.table} />;
  if (block.list) return <List items={block.list} />;
  if (block.steps)
    return (
      <ol className="art-steps">
        {block.steps.map((step) => (
          <li key={step.title}>
            <b>{step.title}</b> {renderRich(step.text)}
          </li>
        ))}
      </ol>
    );
  return null;
}

function Section({ section, no }) {
  return (
    <section>
      <h2 id={`section-${no}`} tabIndex={-1}>
        <i aria-hidden="true">{pad(no, 2)}</i>
        {section.title}
      </h2>
      {section.paragraphs?.map((text) => (
        <p key={text}>{renderRich(text)}</p>
      ))}
      {section.blocks?.map((block, i) => (
        <Block key={i} block={block} />
      ))}
      {section.table && <Table table={section.table} />}
      {section.list && <List items={section.list} />}
      {section.faqs?.map(({ q, a }) => (
        <div key={q}>
          <h3>{q}</h3>
          <p>{a}</p>
        </div>
      ))}
      {section.closing && <p>{renderRich(section.closing)}</p>}
      {section.link && (
        <p className="art-links">
          <Link to={section.link.to}>
            {section.link.label} <Arrow size={14} />
          </Link>
        </p>
      )}
      {section.links && (
        <p className="art-links">
          {section.links.map(({ to, label }) => (
            <Link key={to} to={to}>
              {label} <Arrow size={14} />
            </Link>
          ))}
        </p>
      )}
    </section>
  );
}

// Three articles to read next: the related ones first, then the newest.
const readNext = (post) =>
  [...new Set([...post.related.map(getBlogPost), ...blogPosts])].filter((other) => other && other !== post).slice(0, 3);

export default function BlogDetailPage() {
  const post = getBlogPost(useParams().slug?.toLowerCase());
  const contents = useMemo(() => post?.sections.map(({ title }, i) => ({ id: `section-${i + 1}`, title })), [post]);
  if (!post) return <NotFoundPage />;
  return (
    <div key={post.slug}>
      <article className="art" data-tone="light">
        <header className="art-head">
          <p className="art-tags">
            <Link to="/blog">← All articles</Link>
            <span>{post.category}</span>
          </p>
          <Title as="h1" text={accentTitle(post)} />
          <p className="art-excerpt">{post.excerpt}</p>
          <div className="art-by">
            <i aria-hidden="true">{author.initials}</i>
            <p>
              <b>{author.name}</b>BrandPixo
            </p>
            <p className="art-date">
              <time dateTime={post.datePublished}>{post.date}</time> · {post.readTime}
            </p>
          </div>
        </header>
        <Reveal className="art-cover" y={40} delay={0.1}>
          <SoftPic
            as="figure"
            src={sized(post.image, 1600)}
            alt={post.imageAlt}
            width="1600"
            height="762"
            fetchPriority="high"
          />
        </Reveal>
        <div className="art-grid">
          <Contents items={contents} />
          <div className="art-text">
            <aside className="art-note">
              <Eyebrow>In short</Eyebrow>
              <p>{post.pullQuote}</p>
            </aside>
            <p>{renderRich(post.intro)}</p>
            {post.sections.map((section, i) => (
              <Section key={section.title} section={section} no={i + 1} />
            ))}

            {post.externalLinks?.length > 0 && (
              <section className="art-more">
                <h2>Trusted resources</h2>
                <p>Official guides and tools, so you can check the advice and take the next step.</p>
                <p className="art-links">
                  {post.externalLinks.map(({ url, label }) => (
                    <a key={url} href={url} target="_blank" rel="noopener noreferrer">
                      {label} <Arrow size={14} />
                    </a>
                  ))}
                </p>
              </section>
            )}
            <section className="art-more">
              <h2>Put these ideas into practice</h2>
              <p>Planning a project? These BrandPixo services fit this guide.</p>
              <p className="art-links">
                {articleServices[post.slug]?.map((id) => {
                  const service = services.find((item) => item.id === id);
                  return (
                    <Link key={id} to={service.to}>
                      {service.name} <Arrow size={14} />
                    </Link>
                  );
                })}
              </p>
            </section>
            <footer className="art-by">
              <i aria-hidden="true">{author.initials}</i>
              <p>
                <small>Written by</small>
                <b>{author.name}</b>Practical guidance on brand strategy, digital design and conversion.
              </p>
              <Link to="/blog">← All articles</Link>
            </footer>
            <Comments slug={post.slug} />
          </div>
        </div>
      </article>
      <Cta
        title="Ready to put|this to work?"
        turns={['Let’s talk.', 'We can help.', 'Start small.']}
        text="Tell us what you need and we will reply within one business day with clear next steps."
      />
      <section className="read" data-tone="light">
        <div className="svc-in">
          <div className="read-head">
            <Title text="Keep *reading.*" />
            <Link to="/blog" className="btn btn-ghost btn-pill">
              All articles <Arrow size={14} />
            </Link>
          </div>
          <Reveal className="post-grid" each y={40}>
            {readNext(post).map((other) => (
              <PostCard key={other.slug} post={other} />
            ))}
          </Reveal>
        </div>
      </section>
    </div>
  );
}
