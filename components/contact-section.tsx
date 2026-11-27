import { ContactForm } from './contact';
import { ContactLinks, Heading } from './sections';
import type { ContactInput } from '../lib/contact-schema';
import { profile } from '../lib/content';
export function ContactSection({ inquiry }: { inquiry?: ContactInput['inquiry'] } = {}) {
  return (
    <section className="section wrap contact-section" id="contact">
      <div className="contact-grid">
        <div>
          <Heading
            label="Get in touch"
            title="Let’s build something extraordinary."
            description="Whether it’s intelligent AI systems, actionable data insights or scalable software applications, I’m interested in collaborating on meaningful technology projects."
          />
          <a className="email-link" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <ContactLinks />
        </div>
        <ContactForm initialInquiry={inquiry} key={inquiry} />
      </div>
    </section>
  );
}
