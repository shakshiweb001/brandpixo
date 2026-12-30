import { useRef } from 'react';
import { Link } from 'react-router-dom';
import Logo, { Mark } from './Logo';
import Pixo from './Pixo';
import { Words } from './Title';
import { EnquireButton } from './Button';
import { gsap, useMotion } from '../lib/motion';
import { pages, mainServices, industryLinks, contact, countries } from '../data/site';

const tools = [
  'React',
  'WordPress',
  'Shopify',
  'Figma',
  'WooCommerce',
  'Google Ads',
  'Meta Ads',
  'Search Console',
  'GA4',
];
const extra = [
  { to: '/services/wordpress', label: 'WordPress' },
  { to: '/services/ui-ux', label: 'UI/UX design' },
  { to: '/services/landing-page', label: 'Landing pages' },
  { to: '/services/social-media', label: 'Social media' },
];
const year = new Date().getFullYear();

export default function Footer() {
  const ref = useRef(null);
  useMotion(ref, (el) => {
    const line = el.querySelector('.foot-line path');
    const dot = el.querySelector('.foot-line circle');
    const length = line.getTotalLength();
    gsap.set(line, { strokeDasharray: length, strokeDashoffset: length });
    gsap.set(dot, { scale: 0, transformOrigin: 'center' });
    gsap
      .timeline({ scrollTrigger: { trigger: '.foot-title', start: 'top 82%', once: true } })
      .from('.foot-title .wi', { yPercent: 112, duration: 0.9, ease: 'power3.out', stagger: 0.07 })
      .to(line, { strokeDashoffset: 0, duration: 1.1, ease: 'power2.inOut' }, '-=.35')
      .to(dot, { scale: 1, duration: 0.35, ease: 'back.out(3)' }, '-=.12');
    gsap.from('.foot-cols > *', {
      y: 34,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power3.out',
      stagger: 0.1,
      clearProps: 'all',
      scrollTrigger: { trigger: '.foot-cols', start: 'top 85%', once: true },
    });
  });
  return (
    <footer ref={ref} className="foot" data-tone="dark">
      <div className="foot-card">
        <svg className="foot-rings" viewBox="0 0 1392 900" aria-hidden="true" preserveAspectRatio="xMidYMid slice">
          {[210, 330, 460, 600, 750].map((r) => (
            <ellipse key={r} cx="696" cy="560" rx={r * 1.18} ry={r * 0.82} />
          ))}
        </svg>
        <div className="foot-top">
          <Link to="/" aria-label="BrandPixo home">
            <Logo />
          </Link>
          <div className="nav-side">
            <EnquireButton size="mono">
              <Mark /> Start a project
            </EnquireButton>
            <button
              type="button"
              className="burger"
              aria-label="Open menu"
              onClick={() => window.dispatchEvent(new Event('bp:menu'))}
            >
              <span />
              <span />
            </button>
          </div>
        </div>
        <h2 className="foot-title">
          <Words text="Ready to *elevate*|your *brand?*" />
          <svg className="foot-line" viewBox="0 0 330 46" fill="none" aria-hidden="true">
            <path d="M6 20C78 7 214 4 316 12C232 14 118 20 64 32C130 25 218 22 262 27C288 30 292 40 274 41C262 41 262 31 280 29" />
            <circle cx="294" cy="28" r="4.5" />
          </svg>
        </h2>
        <div className="foot-cols">
          <nav aria-label="Pages">
            <p>Pages</p>
            <ul>
              {pages.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
            <p>Industries</p>
            <ul className="small">
              {industryLinks.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="foot-mid">
            <Pixo />
            <EnquireButton size="mono" className="foot-quote">
              Request a quote <Mark />
            </EnquireButton>
          </div>
          <nav aria-label="Services">
            <p>Services</p>
            <ul>
              {mainServices.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
            <p>More help</p>
            <ul className="small">
              {extra.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to}>{label}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <div className="foot-tape" aria-hidden="true">
          <div>
            {[0, 1].map((n) => (
              <span key={n}>
                {tools.map((tool, i) => (
                  <b key={tool} className={i % 3 === 0 ? 'serif' : i % 3 === 1 ? '' : 'mono'}>
                    {tool}
                  </b>
                ))}
              </span>
            ))}
          </div>
        </div>
        <div className="foot-end">
          <p>
            © {year} <b>BrandPixo</b>. Branding that connects.
          </p>
          <p className="foot-areas">
            <span>We work with</span> {countries.join(' · ')}
          </p>
          <ul>
            <li>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                Instagram
              </a>
            </li>
            <li>
              <a href={`mailto:${contact.email}`}>Email</a>
            </li>
            <li>
              <Link to="/privacy-policy">Privacy</Link>
            </li>
            <li>
              <Link to="/terms-and-conditions">Terms</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
