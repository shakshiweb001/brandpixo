import Hero from '../home/Hero';
import Wheel from '../home/Wheel';
import Deck from '../home/Deck';
import RecentWork from '../home/RecentWork';
import Ride from '../home/Ride';
import Journal from '../home/Journal';
import Faq from '../components/Faq';
import Cta from '../components/Cta';
import { homeFaqs } from '../data/homeFaqs';

export default function HomePage() {
  return (
    <>
      {/* the first screen stays in place while the logo scene slides over it, so they share one box */}
      <div className="opening">
        <Hero />
        <Wheel />
      </div>
      <Deck />
      <RecentWork />
      <Ride />
      <Faq items={homeFaqs} title="Clear|*answers.*" intro="What businesses usually ask us before a project starts." />
      <Journal />
      <Cta />
    </>
  );
}
