import Button from '../components/Button';
import Flaps from '../components/Flaps';
import { Arrow } from '../components/Icons';
import Pixo from '../components/Pixo';
import Title from '../components/Title';

export default function NotFoundPage() {
  return (
    <section className="lost" data-tone="dark" data-quiet>
      <Flaps text="404" className="is-huge is-hot" />
      <Title as="h1" text="This stop does *not exist.*" />
      <p>The page may have moved, or the address has a small typo. These links will get you back on track.</p>
      <div>
        <Button to="/" size="hero">
          Go to the home page <Arrow size={16} />
        </Button>
        <Button to="/services" variant="outline" size="hero">
          See our services
        </Button>
      </div>
      <Pixo />
    </section>
  );
}
