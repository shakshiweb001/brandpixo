import React, { useEffect } from 'react';
import { renderRich } from '../utils/richText';
import { Link, useParams } from 'react-router-dom';
import { m as motion, useScroll, useSpring } from 'framer-motion';
import { FiArrowLeft, FiArrowRight, FiArrowUpRight, FiClock, FiMonitor, FiSearch, FiTrendingUp } from 'react-icons/fi';
import { blogPosts, getBlogPost } from '../data/blogPosts';
import { servicesData } from '../data/servicesData';
import BlogComments from '../components/BlogComments';
import styles from './BlogDetailPage.module.scss';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }
};

const renderTable = (table) => (
  <div className={styles.tableWrap}><table><thead><tr>{table.headers.map((header) => <th key={header}>{header}</th>)}</tr></thead><tbody>{table.rows.map((row) => <tr key={row[0]}>{row.map((cell) => <td key={cell}>{cell}</td>)}</tr>)}</tbody></table></div>
);

// Sections can use `blocks` when text, sub-headings, photos, tables and steps need a set order.
const renderBlock = (block, index) => {
  if (block.heading) return <h3 key={index} className={styles.subHeading}>{block.heading}</h3>;
  if (block.text) return <p key={index}>{renderRich(block.text, styles.textLink)}</p>;
  if (block.image) return <figure key={index} className={styles.sectionPhoto}><img src={block.image.src} alt={block.image.alt} width="1200" height="800" loading="lazy" decoding="async" /></figure>;
  if (block.table) return <React.Fragment key={index}>{renderTable(block.table)}</React.Fragment>;
  if (block.list) return <ul key={index} className={styles.articleList}>{block.list.map((item) => <li key={item}>{renderRich(item, styles.textLink)}</li>)}</ul>;
  if (block.steps) return <ol key={index} className={styles.stepList}>{block.steps.map((step) => <li key={step.title}><strong>{step.title}</strong> {renderRich(step.text, styles.textLink)}</li>)}</ol>;
  return null;
};

export default function BlogDetailPage() {
  const { slug } = useParams();
  const post = getBlogPost(slug);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  if (!post) {
    return (
      <main className={styles.page}>
        <div className={styles.notFound}>
          <h1>Article not found.</h1>
          <Link to="/blog">Back to journal</Link>
        </div>
      </main>
    );
  }

  const currentIndex = blogPosts.findIndex((item) => item.slug === post.slug);
  const previousPost = blogPosts.length > 1 ? blogPosts[(currentIndex - 1 + blogPosts.length) % blogPosts.length] : null;
  const nextPost = blogPosts.length > 1 ? blogPosts[(currentIndex + 1) % blogPosts.length] : null;
  const relatedPosts = post.related
    .map((relatedSlug) => blogPosts.find((item) => item.slug === relatedSlug))
    .filter(Boolean);
  const imageOne = relatedPosts[0]?.image || post.image;
  const imageTwo = relatedPosts[1]?.image || post.image;
  const relatedRail = relatedPosts.length
    ? relatedPosts.slice(0, 4)
    : blogPosts.filter((item) => item.slug !== post.slug).slice(0, 4);

  // Match each guide to the most relevant commercial service pages.
  const articleServiceMap = {
    'chatgpt-ads-in-india': ['performance-marketing', 'landing-page', 'seo'],
    'is-your-business-invisible-on-chatgpt': ['seo', 'custom-website', 'social-media'],
    'what-is-a-brand-identity': ['brand-identity', 'graphic-design', 'ui-ux'],
    'how-to-choose-a-web-design-agency': ['custom-website', 'wordpress', 'ui-ux'],
    'core-web-vitals-for-small-business-websites': ['custom-website', 'wordpress', 'seo'],
    'local-seo-for-small-businesses': ['seo', 'performance-marketing', 'custom-website'],
    'seo-friendly-blog-for-today': ['seo', 'custom-website', 'social-media'],
    'website-redesign-without-losing-seo': ['custom-website', 'wordpress', 'seo'],
    'website-design-vs-seo': ['custom-website', 'ui-ux', 'seo'],
    'custom-website-vs-website-builder': ['custom-website', 'wordpress', 'ui-ux'],
    'wordpress-vs-shopify': ['wordpress', 'shopify', 'custom-website']
  };
  const relevantServices = (articleServiceMap[post.slug] || ['custom-website', 'wordpress', 'seo'])
    .map((id) => ({ id, ...servicesData[id] }))
    .filter((service) => service.title);

  return (
    <main className={styles.page}>
      <motion.div className={styles.progress} style={{ scaleX }} />

      <header className={styles.hero}>
        <div className={styles.iconStack} aria-hidden="true"><span><FiMonitor /></span><span><FiSearch /></span><span><FiTrendingUp /></span></div>
        <div className={styles.heroMeta}>
          <Link to="/blog"><FiArrowLeft /> Journal</Link>
          <div><span>{post.category}</span><span><FiClock /> {post.readTime}</span></div>
        </div>
        <motion.div className={styles.heroCopy} initial="hidden" animate="visible" variants={fadeUp}>
          <span className={styles.eyebrow}>Field Note / {post.category}</span>
          <h1>{post.title}</h1>
          <p>{post.intro}</p>
        </motion.div>
        <motion.figure className={styles.heroPhoto} initial={{ opacity: 0, y: 34, rotate: -1 }} animate={{ opacity: 1, y: 0, rotate: 0 }} transition={{ duration: .85, ease: [0.16, 1, 0.3, 1] }}>
          <span className={styles.tape} />
          <div className={styles.heroBannerVisual}>
            <img src={post.image} alt={post.imageAlt} width="1376" height="768" fetchPriority="high" />
            <span className={styles.heroBannerKicker}>BrandPixo Journal <i /> Field note {String(currentIndex + 1).padStart(2, '0')}</span>
            <span className={styles.heroBannerTitle}>{post.category}<small>Ideas into impact.</small></span>
            <span className={styles.heroBannerFooter}>STRATEGY · DESIGN · DIGITAL GROWTH</span>
          </div>
          <figcaption>{post.title} <span>· {post.readTime}</span></figcaption>
        </motion.figure>
      </header>

      <article className={styles.article}>
        {relatedRail.length > 0 && <aside className={styles.relatedRail} aria-label="Related blogs">
          <div className={styles.relatedRailInner}>
            <span className={styles.relatedLabel}>Keep reading</span>
            <h2>Related blogs</h2>
            <div className={styles.relatedList}>
              {relatedRail.map((item, index) => (
                <Link key={item.slug} to={`/blog/${item.slug}`} className={styles.relatedCard}>
                  <img src={item.image} alt={item.imageAlt} width="1376" height="768" loading="lazy" />
                  <div>
                    <span>0{index + 1} / {item.category}</span>
                    <h3>{item.title}</h3>
                    <small>{item.readTime} <FiArrowUpRight /></small>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </aside>}

        <div className={styles.articleContent}>
        <div className={styles.openingGrid}><p className={styles.lead}>{post.excerpt}</p></div>

        {post.sections.map((section, index) => (
          <React.Fragment key={section.title}>
            <motion.section id={`section-${index + 1}`} className={styles.articleSection} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp}>
              <span>{String(index + 1).padStart(2, '0')} / Insight</span>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => <p key={paragraph}>{renderRich(paragraph, styles.textLink)}</p>)}
              {section.body && <p>{section.body}</p>}
              {section.blocks?.map(renderBlock)}
              {section.table && renderTable(section.table)}
              {section.list && <ul className={styles.articleList}>{section.list.map((item) => <li key={item}>{renderRich(item, styles.textLink)}</li>)}</ul>}
              {section.faqs && <div className={styles.articleFaqs}>{section.faqs.map((item) => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}</div>}
              {section.closing && <p>{renderRich(section.closing, styles.textLink)}</p>}
              {section.link && <Link className={styles.inlineLink} to={section.link.to}>{section.link.label} <FiArrowUpRight /></Link>}
              {section.links && <div className={styles.serviceLinks}>{section.links.map((link) => <Link key={link.to} to={link.to}>{link.label} <FiArrowUpRight /></Link>)}</div>}
            </motion.section>

            {index === 0 && (
              <>
                <blockquote>{post.pullQuote}</blockquote>
                {relatedPosts.length > 0 && <div className={styles.photoPair}>
                  <figure><span>Related perspective</span><img src={imageOne} alt={relatedPosts[0]?.imageAlt || post.imageAlt} width="1376" height="768" loading="lazy" /><figcaption>{relatedPosts[0]?.title || post.title}</figcaption></figure>
                  <figure><span>Another angle</span><img src={imageTwo} alt={relatedPosts[1]?.imageAlt || post.imageAlt} width="1376" height="768" loading="lazy" /><figcaption>{relatedPosts[1]?.title || post.title}</figcaption></figure>
                </div>}
              </>
            )}

          </React.Fragment>
        ))}

        {post.externalLinks?.length > 0 && (
          <section className={styles.articleSection} aria-labelledby="further-reading">
            <span>Further reading</span>
            <h2 id="further-reading">Trusted resources</h2>
            <p>Explore these official guides and tools to check the recommendations and take the next step.</p>
            <div className={styles.serviceLinks}>
              {post.externalLinks.map((resource) => (
                <a key={resource.url} href={resource.url} target="_blank" rel="noopener noreferrer">
                  {resource.label} <FiArrowUpRight />
                </a>
              ))}
            </div>
          </section>
        )}

        <section className={styles.articleSection} aria-labelledby="related-services">
          <span>Explore what we do</span>
          <h2 id="related-services">Put these ideas into practice.</h2>
          <p>If you are planning a project, explore the BrandPixo services connected to this guide.</p>
          <div className={styles.serviceLinks}>
            {relevantServices.map((service) => (
              <Link key={service.id} to={`/services/${service.id}`}>
                {service.title} <FiArrowUpRight />
              </Link>
            ))}
            <Link to="/services">All services <FiArrowUpRight /></Link>
            <Link to="/pricing">Packages and pricing <FiArrowUpRight /></Link>
            <Link to="/contact">Discuss a project <FiArrowUpRight /></Link>
          </div>
        </section>

        <section className={styles.authorCard}>
          <div className={styles.authorMark}>MK</div>
          <div><span>Written by</span><h3>Manjeet Kumar</h3><p>Practical guidance shaped by brand strategy, digital design, and conversion experience.</p><div className={styles.authorTags}><span>Brand strategy</span><span>Digital craft</span></div></div>
          <Link to="/blog" className={styles.tapLink}>More field notes <FiArrowUpRight /></Link>
        </section>

        <Link to="/contact" className={`${styles.askButton} hover-target`}>Ask our team <FiArrowUpRight /></Link>

        <BlogComments slug={post.slug} />

        {previousPost && nextPost && <nav className={styles.postNav} aria-label="Article navigation">
          <Link to={`/blog/${previousPost.slug}`}><span><FiArrowLeft /> Previous</span><strong>{previousPost.title}</strong></Link>
          <Link to={`/blog/${nextPost.slug}`}><span>Next <FiArrowRight /></span><strong>{nextPost.title}</strong></Link>
        </nav>}
        </div>
      </article>
    </main>
  );
}
