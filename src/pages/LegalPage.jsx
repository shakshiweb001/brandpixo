import { Link } from 'react-router-dom';
import Contents from '../components/Contents';
import Title, { Eyebrow } from '../components/Title';
import { legalPages } from '../data/legal';
import { contact } from '../data/site';
import { pad } from '../lib/frames';

const tabs = [
  ['privacy', '/privacy-policy', 'Privacy'],
  ['terms', '/terms-and-conditions', 'Terms'],
];
const lists = Object.fromEntries(
  Object.entries(legalPages).map(([key, { sections }]) => [
    key,
    sections.map(({ title }, i) => ({ id: `section-${i + 1}`, title })),
  ]),
);

// Privacy policy and terms share one template.
export default function LegalPage({ page }) {
  const { title, intro, updated, sections } = legalPages[page];
  return (
    <section key={page} className="legal" data-tone="light">
      <div className="svc-wide">
        <Eyebrow>Legal</Eyebrow>
        <Title as="h1" text={title} />
        <div className="legal-bar">
          <nav aria-label="Legal pages">
            {tabs.map(([key, to, label]) => (
              <Link key={key} to={to} aria-current={key === page ? 'page' : undefined}>
                {label}
              </Link>
            ))}
          </nav>
          <p>Last updated: {updated}</p>
        </div>
        <div className="legal-grid">
          <Contents items={lists[page]} />
          <div className="legal-doc">
            <p className="legal-intro">{intro}</p>
            {sections.map((section, i) => (
              <section
                key={section.title}
                className={section.text ? '' : 'legal-card'}
                data-tone={section.text ? undefined : 'dark'}
              >
                <h2 id={`section-${i + 1}`} tabIndex={-1}>
                  <i aria-hidden="true">{pad(i + 1, 2)}</i>
                  {section.title}
                </h2>
                <p>
                  {section.text || (
                    <>
                      {section.before}
                      <a href={`mailto:${contact.email}`}>{contact.email}</a>
                      {section.after}
                    </>
                  )}
                </p>
              </section>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
