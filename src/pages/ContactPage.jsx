import { Link } from 'react-router-dom';
import Cta from '../components/Cta';
import EnquiryForm from '../components/EnquiryForm';
import { Arrow } from '../components/Icons';
import Title, { Eyebrow, Reveal } from '../components/Title';
import { photos } from '../data/photos';
import { contact, places } from '../data/site';

export default function ContactPage() {
  return (
    <>
      <section className="hello" data-tone="light" data-quiet>
        <div className="hello-in">
          <div>
            <Eyebrow>Contact</Eyebrow>
            <Title as="h1" text="Get a free|*website quote.*" />
            <Reveal as="p" className="lead" delay={0.15}>
              Share what you are planning and what is not working today. We reply within one business day with a clear
              next step, without pressure.
            </Reveal>
            <Reveal as="figure" className="shot" y={40} delay={0.2}>
              <img
                src="/photos/writing.webp"
                alt={photos.wordpress.alt}
                width="1320"
                height="908"
                fetchPriority="high"
              />
              <figcaption>A few lines are enough</figcaption>
            </Reveal>
            <p className="hello-lines">
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                {contact.phone}
              </a>
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>
          </div>
          <Reveal className="hello-card" y={50} delay={0.1}>
            <header>
              <h2>Start a project</h2>
              <span>Reply in one business day</span>
            </header>
            <EnquiryForm full source="Contact page enquiry" />
          </Reveal>
        </div>
      </section>
      <section className="spots" data-tone="dark">
        <div className="hello-in">
          {places.map(({ name, tag, text }) => (
            <Reveal key={name}>
              <p className="spots-tag">{tag}</p>
              <h2>{name}</h2>
              <p>{text}</p>
            </Reveal>
          ))}
          <Link to="/about" className="under-link">
            Meet the studio <Arrow size={15} />
          </Link>
        </div>
      </section>
      <Cta
        eyebrow="Not sure yet?"
        title="Let’s talk about|your idea"
        turns={['with no pressure.', 'in plain words.', 'step by step.']}
        text="Ask a quick question first. We are happy to help you work out what you need, and what you do not."
      />
    </>
  );
}
