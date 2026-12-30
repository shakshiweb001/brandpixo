import { useState } from 'react';
import { Link } from 'react-router-dom';
import Cta from '../components/Cta';
import { Arrow, ArrowUpRight, Close, Search } from '../components/Icons';
import Title, { Accent, Eyebrow, Reveal } from '../components/Title';
import { altOf, deepDives, drawers, kindName, picture, widePicture, work } from '../data/work';
import { pad } from '../lib/frames';

const tabs = [['All files', work], ...drawers.map((name) => [name, work.filter((item) => item.drawer === name)])];
const clients = work.filter((item) => item.kind === 'client').length;
const textOf = (item) =>
  [item.name, item.category, item.drawer, item.place, item.line, kindName(item), ...item.part].join(' ').toLowerCase();

// One paper card in the folder. In the list view the same card becomes a row.
function File({ item, i }) {
  const client = item.kind === 'client';
  return (
    <li style={{ '--i': Math.min(i, 12) }}>
      <Link to={`/work/${item.slug}`} className={`file ${client ? '' : 'is-concept'}`}>
        <span className="file-pic">
          <img src={picture(item)} alt={altOf(item)} width="900" height="540" loading={i < 8 ? 'eager' : 'lazy'} />
        </span>
        <h3>{item.name}</h3>
        <p>{item.line}</p>
        <span className="file-foot">
          <span className="file-where">{item.place ?? item.category}</span>
          <span className="file-kind">{client ? 'Client' : 'Concept'}</span>
          <span className="file-go">
            Open <ArrowUpRight size={11} />
          </span>
        </span>
      </Link>
    </li>
  );
}

export default function WorkPage() {
  const [tab, setTab] = useState(0);
  const [query, setQuery] = useState('');
  const [rows, setRows] = useState(false);
  const words = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const files = tabs[tab][1].filter((item) => words.every((word) => textOf(item).includes(word)));
  const search = (value) => {
    setQuery(value);
    setTab(0);
  };
  return (
    <>
      <section className="archive" data-tone="dark">
        <div className="archive-in">
          <Eyebrow>Our work · the files</Eyebrow>
          <div className="archive-head">
            <Title as="h1" text="Website design projects. *Open a file.*" />
            <Reveal delay={0.2}>
              <p>
                Client websites, online stores and app designs from BrandPixo. Search the files or pull out a drawer.
              </p>
              <p className="archive-facts">
                <span>
                  <b>{work.length}</b> projects
                </span>
                <span>
                  <b>{clients}</b> client websites
                </span>
                <span>
                  <b>{work.length - clients}</b> concepts
                </span>
              </p>
            </Reveal>
          </div>
          <Reveal className="archive-find" delay={0.3}>
            <p>
              Client files are websites we designed for real businesses. Our own design ideas carry a <b>Concept</b>{' '}
              tag.
            </p>
            <label>
              <Search />
              <span className="sr-only">Search projects</span>
              <input
                type="search"
                value={query}
                onChange={(event) => search(event.target.value)}
                placeholder={`Search ${work.length} files`}
                autoComplete="off"
              />
              {query && (
                <button type="button" aria-label="Clear search" onClick={() => search('')}>
                  <Close size={15} />
                </button>
              )}
            </label>
          </Reveal>

          <div className="cabinet" data-tone="light">
            <div className="cabinet-tabs" role="group" aria-label="Filter projects" data-lenis-prevent-horizontal>
              {tabs.map(([name, list], i) => (
                <button key={name} type="button" aria-pressed={tab === i} onClick={() => setTab(i)}>
                  <i aria-hidden="true">{pad(i, 2)}</i> {name} <sup>{pad(list.length, 2)}</sup>
                </button>
              ))}
            </div>
            <div className="cabinet-body">
              <div className="cabinet-bar">
                <h2>
                  Archive / <b>{tabs[tab][0]}</b>
                </h2>
                <p aria-live="polite">
                  <b>{files.length}</b> {files.length === 1 ? 'file' : 'files'}
                </p>
                <div role="group" aria-label="Layout">
                  <button type="button" aria-pressed={!rows} onClick={() => setRows(false)}>
                    Grid
                  </button>
                  <button type="button" aria-pressed={rows} onClick={() => setRows(true)}>
                    List
                  </button>
                </div>
              </div>
              {files.length ? (
                <ul key={`${tab}${rows}`} className={rows ? 'files is-rows' : 'files'}>
                  {files.map((item, i) => (
                    <File key={item.slug} item={item} i={i} />
                  ))}
                </ul>
              ) : (
                <p className="cabinet-none">
                  Nothing filed under “{query.trim()}”.{' '}
                  <button type="button" className="text-link" onClick={() => search('')}>
                    Show all files
                  </button>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="dives" data-tone="dark">
        <div className="archive-in">
          <Eyebrow>Client projects</Eyebrow>
          <Title text="Two projects, *up close.*" />
          <div className="dives-grid">
            {deepDives.map((item) => (
              <Reveal as="article" key={item.slug} y={50}>
                <Link to={`/work/${item.slug}`}>
                  <span className="dives-pic">
                    <img src={widePicture(item)} alt={altOf(item)} width="1308" height="818" loading="lazy" />
                  </span>
                  <span className="dives-text">
                    <span className="spots-tag">
                      {item.category} · {item.place}
                    </span>
                    <h3>{item.name}</h3>
                    <span className="dives-line">
                      <Accent text={item.intro} />
                    </span>
                    <span className="dives-go">
                      See the project <Arrow size={15} />
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <Cta
        title="Your website|could be"
        turns={['the next file.', 'easy to find.', 'clear and quick.', 'live soon.']}
        text="Tell us what you do and who you want to reach. We reply within one business day with clear next steps."
        also={{ to: '/services', label: 'See our services' }}
      />
    </>
  );
}
