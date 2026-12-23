import React from 'react';
import { Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import { FiArrowUpRight, FiCode, FiCompass, FiEdit3, FiLayout, FiLifeBuoy, FiMessageCircle, FiPenTool, FiSearch, FiSmartphone } from 'react-icons/fi';
import { pricingPlans } from '../data/pricingData';
import { industryList } from '../data/industriesData';
import { realTestimonials } from '../data/testimonialsData';
import styles from './HomePage.module.scss';
import FAQ from '../components/FAQ';
import Contact from '../components/Contact';
import HomeHero from '../components/HomeHero';
import { servicesData } from '../data/servicesData';
import { blogPosts } from '../data/blogPosts';
import StackedCheck from '../components/StackedCheck';

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0, transition: { duration: .7, ease: [0.16, 1, 0.3, 1] } }
};

const services = [
  { number: '01', title: 'Brand & identity', copy: 'Brand strategy, logo design and visual identity that give your business a consistent, recognisable presence.', icon: <FiCompass />, link: '/services/brand-identity' },
  { number: '02', title: 'Digital experiences', copy: 'User-focused UI/UX design that makes your website easier to navigate, understand and use.', icon: <FiPenTool />, link: '/services/ui-ux' },
  { number: '03', title: 'Web development', copy: 'Responsive WordPress and custom websites built around your content, customers and business goals.', icon: <FiCode />, link: '/services/custom-website' }
];

const steps = [
  ['Discover', 'We listen, question, and define the opportunity.'],
  ['Define', 'We turn insight into a focused creative direction.'],
  ['Design', 'We shape the identity and experience in detail.'],
  ['Deliver', 'We build, refine, launch, and keep momentum moving.']
];

const reasons = [
  ['Fixed price, agreed upfront', 'You receive a clear scope, timeline and price before work starts. There are no hourly surprises or hidden add-ons.'],
  ['A website that is yours', 'Your website, domain and hosting accounts are registered in your name, so you keep full ownership and control from day one.'],
  ['Speed and SEO built in', 'Fast loading, clean code, sensible page structure and technical SEO are part of every build, not an expensive extra at the end.'],
  ['Working across time zones', 'We work with clients in India, the UK, the USA, Canada, Australia and the UAE, with clear updates and scheduled calls that suit your day.']
];

// Everything here is part of the Launch package, so it is true of every website we build.
const included = [
  { icon: <FiLayout />, title: 'Custom-designed pages', copy: 'Each page is planned around your content and the action you want visitors to take.' },
  { icon: <FiSmartphone />, title: 'Mobile-first build', copy: 'Pages are designed for phones first, then extended to tablets and desktops.' },
  { icon: <FiSearch />, title: 'On-page SEO setup', copy: 'Clear headings, editable page titles and descriptions, and a sitemap for search engines.' },
  { icon: <FiMessageCircle />, title: 'Contact form and WhatsApp', copy: 'Visitors can send an enquiry or start a WhatsApp chat from your website.' },
  { icon: <FiEdit3 />, title: 'Rounds of revisions', copy: 'You review the design and ask for changes before anything goes live.' },
  { icon: <FiLifeBuoy />, title: 'Launch support', copy: 'We stay close after launch while everything settles in.' }
];

const marqueeItems = Object.values(servicesData).map((service) => service.title);
const latestPosts = blogPosts.slice(0, 3);

export default function HomePage() {
  return (
    <main className={styles.page}>
      <HomeHero />

      <div className={styles.marquee}>
        <div className={styles.marqueeTrack}>
          {[0, 1].map((group) => (
            <div key={group} aria-hidden={group === 1}>
              {marqueeItems.map((item) => <span key={item}>{item}</span>)}
            </div>
          ))}
        </div>
      </div>

      <section className={styles.studio} id="studio">
        <motion.div className={styles.studioCopy} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-80px' }} variants={fadeUp}>
          <span>What we do</span>
          <h2>One studio for branding,<br />web design and SEO</h2>
          <p>We bring brand strategy, website design and development together in one process. That means a clearer message, a consistent visual identity and a website built to support real business goals.</p>
          <Link to="/about">Meet BrandPixo <FiArrowUpRight /></Link>
        </motion.div>
        <div className={styles.collage}>
          <figure><img src="/illustrations/studio-brand.webp" alt="Illustration of a brand identity sheet with a logo, typography and colour palette" width="1000" height="900" loading="lazy" decoding="async" /></figure>
          <figure><img src="/illustrations/studio-search.webp" alt="Illustration of a local business appearing in a map search" width="800" height="1000" loading="lazy" decoding="async" /></figure>
        </div>
      </section>

      <section className={styles.statement}>
        <span>Our point of view</span>
        <h2>A better website does more than look good.<br /><em>It makes the next step clear.</em></h2>
        <p>From the first impression to the enquiry form, we focus on clear messaging, useful page structure and thoughtful design that helps visitors understand your offer and take action.</p>
      </section>

      <section className={styles.services}>
        <div className={styles.sectionHead}><span>Capabilities</span><h2>Website design, branding and digital growth.</h2><Link to="/services">View all services <FiArrowUpRight /></Link></div>
        <div className={styles.serviceGrid}>
          {services.map((service) => (
            <motion.article key={service.title} initial="hidden" whileInView="visible" whileHover={{ y: -8 }} viewport={{ once: true, margin: '-60px' }} variants={fadeUp}>
              <div><span>{service.number}</span>{service.icon}</div>
              <h3>{service.title}</h3><p>{service.copy}</p>
              <Link to={service.link} aria-label={`Explore ${service.title}`}><FiArrowUpRight /></Link>
            </motion.article>
          ))}
        </div>
        <nav className={styles.allServices} aria-label="All services">
          <span>All services</span>
          {Object.entries(servicesData).map(([id, service]) => <Link key={id} to={`/services/${id}`}>{service.title}</Link>)}
        </nav>
      </section>

      <section className={styles.why}>
        <div className={styles.sectionHead}><span>Why choose us</span><h2>Why choose BrandPixo for your website</h2><Link to="/about">About our studio <FiArrowUpRight /></Link></div>
        <div className={styles.whyGrid}>
          {reasons.map(([title, copy], index) => (
            <motion.article key={title} initial="hidden" whileInView="visible" viewport={{ once: true, margin: '-60px' }} variants={fadeUp}>
              <span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className={styles.included} id="included">
        <div className={styles.includedHead}>
          <div><span>What you get</span><h2>What every website<br />we build includes</h2></div>
          <div className={styles.includedIntro}><p>These basics come with every package. Larger packages add more pages, brand direction and technical SEO.</p><Link to="/pricing">Compare packages <FiArrowUpRight /></Link></div>
        </div>
        <ul className={styles.includedGrid}>
          {included.map(({ icon, title, copy }) => <li key={title}>{icon}<h3>{title}</h3><p>{copy}</p></li>)}
        </ul>
      </section>

      <section className={styles.industries}>
        <div className={styles.sectionHead}><span>Industries</span><h2>Industries we design websites for</h2><Link to="/contact">Discuss your project <FiArrowUpRight /></Link></div>
        <div className={styles.industryGrid}>
          {industryList.map((industry) => (
            <Link key={industry.slug} to={`/industries/${industry.slug}`}>
              <h3>{industry.name}</h3><p>{industry.short}</p><small>Explore {industry.name.toLowerCase()} <FiArrowUpRight /></small>
            </Link>
          ))}
        </div>
      </section>

      {realTestimonials.length > 0 && (
        <section className={styles.reviews}>
          <div className={styles.sectionHead}><span>Client reviews</span><h2>What clients say about working with BrandPixo</h2><Link to="/contact">Start your project <FiArrowUpRight /></Link></div>
          <div className={styles.reviewGrid}>
            {realTestimonials.slice(0, 3).map((item) => (
              <figure key={item.id}><blockquote>{item.quote}</blockquote><figcaption><strong>{item.name}</strong><small>{item.role}, {item.company}</small></figcaption></figure>
            ))}
          </div>
        </section>
      )}

      <section className={styles.process}>
        <div className={styles.processLead}><span>Our process</span><h2>Our website design process</h2><p>You stay involved at every stage. We agree on the goals, share progress, gather feedback and test the finished experience before launch.</p></div>
        <div className={styles.steps}>{steps.map(([title, copy], index) => <div key={title}><span>0{index + 1}</span><h3>{title}</h3><p>{copy}</p></div>)}</div>
      </section>

      <section className={styles.pricing}>
        <div className={styles.sectionHead}><span>Pricing</span><h2>Website design packages and pricing</h2><Link to="/pricing">Compare all plans <FiArrowUpRight /></Link></div>
        <div className={styles.pricingGrid}>
          {pricingPlans.map((plan) => (
            <article key={plan.id} className={plan.featured ? styles.pricingFeatured : ''}>
              <h3>{plan.name}</h3><p>{plan.tagline}</p>
              <strong>{plan.price}</strong><small>{plan.note}</small>
              <ul>{plan.features.slice(0, 4).map((feature) => <li key={feature}><StackedCheck />{feature}</li>)}</ul>
              <Link to="/pricing">{plan.cta} <FiArrowUpRight /></Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.journal}>
        <div className={styles.sectionHead}><span>From the journal</span><h2>Website design and SEO tips from our blog</h2><Link to="/blog">Read all articles <FiArrowUpRight /></Link></div>
        <div className={styles.journalGrid}>
          {latestPosts.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`} className={styles.journalCard}>
              <img src={post.image} alt={post.imageAlt} loading="lazy" />
              <div>
                <span>{post.category} · {post.readTime}</span>
                <h3>{post.title}</h3>
                <small>Read article <FiArrowUpRight /></small>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className={styles.faqContact} id="faq-contact">
        <FAQ />
        <Contact />
      </section>
    </main>
  );
}
