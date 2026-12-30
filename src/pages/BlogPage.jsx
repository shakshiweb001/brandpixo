import { useState } from 'react';
import { Link } from 'react-router-dom';
import SoftPic from '../components/SoftPic';
import PostCard, { Byline } from '../components/PostCard';
import { Arrow, ArrowDown } from '../components/Icons';
import Title, { Accent, Eyebrow, Reveal } from '../components/Title';
import { blogPosts } from '../data/blogPosts';
import { accentTitle, sized } from '../lib/posts';

const STEP = 6; // articles shown below the latest one, and added by the button
const groups = [...new Set(blogPosts.map((post) => post.category))].map((name) => [
  name,
  blogPosts.filter((post) => post.category === name).length,
]);

export default function BlogPage() {
  const [group, setGroup] = useState('All');
  const [limit, setLimit] = useState(STEP);
  const [latest, ...rest] = group === 'All' ? blogPosts : blogPosts.filter((post) => post.category === group);
  const total = rest.length + 1;
  const shown = Math.min(total, limit + 1);
  const choose = (name) => {
    setGroup(name);
    setLimit(STEP);
  };

  return (
    <section className="blog" data-tone="light">
      <div className="blog-in">
        <Eyebrow>Blog</Eyebrow>
        <Title as="h1" text="Web design & SEO *tips.*" />
        <Reveal as="p" className="lead" delay={0.2}>
          Plain-language guides on websites, branding and getting found, with steps you can use this week.
        </Reveal>
        <Reveal className="blog-chips" role="group" aria-label="Filter articles by topic" delay={0.3}>
          {[['All', blogPosts.length], ...groups].map(([name, count]) => (
            <button key={name} type="button" aria-pressed={group === name} onClick={() => choose(name)}>
              {name} <i>{count}</i>
            </button>
          ))}
        </Reveal>
        <p className="blog-count" aria-live="polite">
          {total} {total === 1 ? 'article' : 'articles'}
        </p>

        <article key={latest.slug} className="blog-first">
          <Link to={`/blog/${latest.slug}`}>
            <SoftPic
              className="post-pic"
              src={sized(latest.image, 1240)}
              width="1240"
              height="775"
              fetchPriority="high"
            />
            <span className="blog-first-text">
              <span className="post-meta">
                <span className="blog-latest">{group === 'All' ? 'Latest' : 'Newest here'}</span>
                <b>{latest.category}</b>
                {latest.readTime}
              </span>
              <h2>
                <Accent text={accentTitle(latest)} />
              </h2>
              <span className="post-line">{latest.excerpt}</span>
              <Byline post={latest} />
              <span className="blog-read">
                Read the article{' '}
                <i>
                  <Arrow size={16} />
                </i>
              </span>
            </span>
          </Link>
        </article>

        {rest.length > 0 && (
          <div className="post-grid">
            {rest.map((post, i) => (
              <PostCard key={post.slug} post={post} hidden={i >= limit} />
            ))}
          </div>
        )}
        <div className="blog-more">
          {shown < total && (
            <button type="button" className="btn btn-line" onClick={() => setLimit(limit + STEP)}>
              Load more articles <ArrowDown size={15} />
            </button>
          )}
          <p>
            Showing {shown} of {total}
          </p>
        </div>
      </div>
    </section>
  );
}
