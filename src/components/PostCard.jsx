import { Link } from 'react-router-dom';
import SoftPic from './SoftPic';
import { Accent } from './Title';
import { accentTitle, author, shortDate, sized } from '../lib/posts';

export const Byline = ({ post }) => (
  <span className="byline">
    <i aria-hidden="true">{author.initials}</i>
    {author.name} · {shortDate(post.date)}
  </span>
);

// One article in a grid of three.
export default function PostCard({ post, hidden = false }) {
  return (
    <article className="post" hidden={hidden}>
      <Link to={`/blog/${post.slug}`}>
        <SoftPic className="post-pic" src={sized(post.image, 760)} width="760" height="475" loading="lazy" />
        <span className="post-meta">
          <b>{post.category}</b>
          {post.readTime}
        </span>
        <h3>
          <Accent text={accentTitle(post)} />
        </h3>
        <span className="post-line">{post.excerpt}</span>
        <Byline post={post} />
      </Link>
    </article>
  );
}
