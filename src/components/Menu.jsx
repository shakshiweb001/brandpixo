import { Link, useLocation } from 'react-router-dom';
import { pages, mainServices, industryLinks, contact, countries } from '../data/site';
import { useEnquiry } from '../lib/enquiry';
import { ArrowUpRight, WhatsApp } from './Icons';
import { Mark } from './Logo';

export default function Menu({ open, onClose }) {
  const { open: enquire } = useEnquiry();
  const { pathname } = useLocation();
  const items = [...pages, { to: '/contact', label: 'Start a project', aside: 'tell us more.', action: enquire }];
  return (
    <div id="site-menu" className={`menu ${open ? 'is-open' : ''}`} inert={!open} data-lenis-prevent>
      <div className="menu-in">
        <nav className="menu-main" aria-label="Main">
          <ol>
            {items.map(({ to, label, aside, action }, i) => (
              <li key={label} style={{ '--i': i }}>
                <Link
                  to={to}
                  aria-current={!action && pathname === to ? 'page' : undefined}
                  onClick={(event) => {
                    if (action) {
                      event.preventDefault();
                      onClose();
                      action();
                    } else if (pathname === to) onClose();
                  }}
                >
                  <span className="menu-no" aria-hidden="true">
                    ( 0{i + 1} )
                  </span>
                  <span className="menu-roll">
                    <span>{label}</span>
                    <span aria-hidden="true" className="serif">
                      {aside}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </nav>
        <div className="menu-side">
          <p className="menu-label">Services</p>
          <ul className="menu-list">
            {mainServices.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} onClick={onClose}>
                  {label}
                  <ArrowUpRight />
                </Link>
              </li>
            ))}
          </ul>
          <p className="menu-label">Industries</p>
          <ul className="menu-list menu-small">
            {industryLinks.map(({ to, label }) => (
              <li key={to}>
                <Link to={to} onClick={onClose}>
                  {label}
                  <ArrowUpRight size={13} />
                </Link>
              </li>
            ))}
          </ul>
          <p className="menu-places">
            <span>Where we work</span>
            {countries.slice(0, 4).map((name) => (
              <b key={name}>{name}</b>
            ))}
          </p>
          <a className="menu-pill" href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            <WhatsApp size={15} /> WhatsApp us <ArrowUpRight size={12} />
          </a>
          <address className="menu-contact">
            <a href={`mailto:${contact.email}`}>{contact.email}</a>
            <a href="tel:+917807910801">{contact.phone}</a>
            <span>India × worldwide</span>
          </address>
        </div>
        <img className="menu-pixo" src="/art/pixo/wave.webp" alt="" width="900" height="900" loading="lazy" />
      </div>
      <div className="menu-tape" aria-hidden="true">
        <div>
          {Array.from({ length: 8 }, (_, i) => (
            <span key={i}>
              Branding that connects <Mark /> BrandPixo <Mark />
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
