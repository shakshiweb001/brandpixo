import { useParams } from 'react-router-dom';
import Cta from '../components/Cta';
import Faq from '../components/Faq';
import BuildHero from '../service/BuildHero';
import Checks from '../service/Checks';
import { GoodToKnow, Included } from '../service/Details';
import Editor from '../service/Editor';
import Fit from '../service/Fit';
import Looks from '../service/Looks';
import Onward, { Reading } from '../service/Onward';
import Showcase from '../service/Showcase';
import Track from '../service/Track';
import ZoomHero from '../service/ZoomHero';
import { servicePages } from '../data/servicePages';
import { servicesData } from '../data/servicesData';
import { accentLast } from '../lib/text';
import NotFoundPage from './NotFoundPage';

// "Let’s make | your store | easy to use." The last part keeps changing.
const website = ['your website', ['load fast.', 'win trust.', 'get found.', 'bring leads.']];
const closing = {
  shopify: ['your store', ['easy to use.', 'load fast.', 'win trust.', 'stand out.']],
  'landing-page': ['your next page', ['load fast.', 'win trust.', 'bring leads.']],
  'brand-identity': ['your brand', ['easy to remember.', 'stand out.', 'look right.']],
  'graphic-design': ['your designs', ['stand out.', 'look right.', 'print sharp.']],
  'ui-ux': ['your product', ['easy to use.', 'feel clear.', 'look right.']],
  'social-media': ['your feed', ['worth following.', 'stand out.', 'win trust.']],
  'performance-marketing': ['your ads', ['bring leads.', 'easy to track.', 'stand out.']],
};

export default function ServiceDetailPage() {
  const id = useParams().serviceId?.toLowerCase();
  const service = servicesData[id];
  const page = servicePages[id];
  if (!service || !page) return <NotFoundPage />;
  const Hero = page.zoom ? ZoomHero : BuildHero;
  const [subject, turns] = closing[id] || website;
  return (
    <div key={id} className="svc">
      <Hero id={id} service={service} page={page} />
      <Fit service={service} page={page} />
      <Looks id={id} look={page.look} />
      <Checks kind={page.checks} benefits={service.benefits} />
      {page.editor && <Editor kind={page.editor} />}
      {page.showcase && <Showcase />}
      <Included service={service} icons={page.icons} />
      <GoodToKnow service={service} art={page.notes} />
      <Track title={accentLast(service.processHeading)} steps={service.process} />
      <Faq light items={service.faqs} title="Fair *questions.*" />
      <Reading id={id} />
      <Onward id={id} />
      <Cta title={`Let’s make|${subject}`} turns={turns} />
    </div>
  );
}
