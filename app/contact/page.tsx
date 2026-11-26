import { ContactSection } from '../../components/contact-section';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Contact',
  'Contact Faizan Alam about AI engineering, internships and research collaboration.',
  '/contact',
);
export default function Contact() {
  return (
    <div className="contact-route">
      <h1 className="sr-only">Contact Faizan Alam</h1>
      <ContactSection />
    </div>
  );
}
