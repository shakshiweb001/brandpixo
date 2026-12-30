import { Link } from 'react-router-dom';
import Title, { Accent, Eyebrow, Reveal } from '../components/Title';
import Button from '../components/Button';
import SoftPic from '../components/SoftPic';
import { Arrow } from '../components/Icons';
import { blogPosts } from '../data/blogPosts';
import { accentTitle, sized } from '../lib/posts';

export default function Journal() {
  return (
    <section className="news" data-tone="light">
      <div className="wrap">
        <header className="news-head">
          <div>
            <Eyebrow>Blog</Eyebrow>
            <Title text="Fresh from the *journal.*" />
            <Reveal as="p" className="lead">
              Practical guides on websites, search and branding, written for business owners.
            </Reveal>
          </div>
          <Button to="/blog" variant="line" size="pill-lg">
            All articles <Arrow size={16} />
          </Button>
        </header>
        <Reveal className="news-grid" each y={34}>
          {blogPosts.slice(0, 3).map((post, i) => (
            <article key={post.slug} className={`news-card ${i === 0 ? 'is-lead' : ''}`}>
              <Link to={`/blog/${post.slug}`}>
                <SoftPic
                  className="news-pic"
                  src={sized(post.image, i === 0 ? 1240 : 640)}
                  width={i === 0 ? 1240 : 640}
                  height={i === 0 ? 760 : 640}
                  loading="lazy"
                />
                <span className="news-text">
                  <span className="news-meta">
                    <b className="tag">{post.category}</b>
                    {post.readTime}
                  </span>
                  <h3>
                    <Accent text={accentTitle(post)} />
                  </h3>
                  {i === 0 && <span className="news-line">{post.excerpt}</span>}
                  <span className="news-read">
                    Read article <Arrow size={15} />
                  </span>
                </span>
              </Link>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
