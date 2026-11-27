import { ContactSection } from '../../components/contact-section';
import type { ContactInput } from '../../lib/contact-schema';
import { pageMeta } from '../../lib/page-meta';
export const metadata = pageMeta(
  'Contact',
  'Contact Faizan Alam about AI engineering, data analytics, MERN development and collaboration.',
  '/contact',
);
const domainInquiries: Record<string, ContactInput['inquiry']> = {
  'ai-ml': 'AI/ML Opportunity',
  'data-analytics': 'Data Analyst Opportunity',
  'full-stack': 'Full-Stack Development Opportunity',
  'computer-vision': 'AI/ML Opportunity',
  'cyber-security': 'Technical Discussion',
  'software-engineering': 'Full-Time Opportunity',
};
export default async function Contact({ searchParams }: { searchParams: Promise<{ domain?: string }> }) {
  const { domain } = await searchParams;
  const inquiry =
    typeof domain === 'string' && Object.hasOwn(domainInquiries, domain)
      ? domainInquiries[domain]
      : undefined;
  return (
    <div className="contact-route">
      <h1 className="sr-only">Contact Faizan Alam</h1>
      <ContactSection inquiry={inquiry} />
    </div>
  );
}
