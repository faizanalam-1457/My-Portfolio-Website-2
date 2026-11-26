import { ContactForm } from './contact';
import { ContactLinks, Heading } from './sections';
import { profile } from '../lib/content';
export function ContactSection() {
  return (
    <section className="section wrap contact-section" id="contact">
      <div className="contact-grid">
        <div>
          <Heading
            label="Get in touch"
            title="Let’s build something intelligent."
            description="I’m interested in opportunities involving AI engineering, Generative AI, machine learning, research-oriented development and innovative software solutions."
          />
          <a className="email-link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ContactLinks />
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
