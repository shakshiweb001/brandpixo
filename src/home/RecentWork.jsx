import { Link } from 'react-router-dom';
import Title, { Accent, Eyebrow, Reveal } from '../components/Title';
import Button from '../components/Button';
import { Arrow } from '../components/Icons';
import { addressOf, altOf, recentWork, widePicture } from '../data/work';

export default function RecentWork() {
  return (
    <section className="work" data-tone="light">
      <div className="wrap">
        <header className="work-head">
          <div>
            <Eyebrow>Recent work</Eyebrow>
            <Title text="Websites for *real* businesses." />
            <Reveal as="p" className="lead">
              Four client websites we designed for healthcare, education, finance and home services. Open one to see the
              whole page.
            </Reveal>
          </div>
          <Button to="/work" variant="line" size="pill-lg">
            See all work <Arrow size={16} />
          </Button>
        </header>
        <div className="work-grid">
          {recentWork.map((item) => (
            <Reveal as="article" key={item.slug} className="work-card" y={40}>
              <Link to={`/work/${item.slug}`} className="work-frame" tabIndex={-1} aria-hidden="true">
                <span className="work-bar">
                  <i />
                  <i />
                  <i />
                  <b>{addressOf(item)}</b>
                </span>
                <span className="work-pic">
                  <img src={widePicture(item)} alt={altOf(item)} width="1308" height="818" loading="lazy" />
                </span>
              </Link>
              <p className="tag">{item.category}</p>
              <h3>{item.name}</h3>
              <p>
                <Accent text={item.head} />
              </p>
              <Link to={`/work/${item.slug}`} className="under-link" aria-label={`See the ${item.name} project`}>
                See the project <Arrow size={15} />
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
