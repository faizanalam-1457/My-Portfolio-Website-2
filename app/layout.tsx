import { Analytics } from '@vercel/analytics/next';
import type { Metadata } from 'next';
import Link from 'next/link';
import '@fontsource-variable/inter/wght.css';
import '@fontsource-variable/space-grotesk/wght.css';
import '@fontsource/jetbrains-mono/400.css';
import './globals.css';
import './cinematic.css';
import { profile } from '../lib/content';
import { SiteControls } from '../components/site-controls';
import { Assistant } from '../components/assistant';

const description =
  'Explore Faizan Alam’s multidisciplinary portfolio featuring Generative AI, machine learning, SQL, Power BI, business intelligence, MERN Stack development and computer vision projects.';
export const metadata: Metadata = {
  metadataBase: new URL(profile.site),
  title: {
    default: 'Faizan Alam | AI Engineer, Data Analyst & Full-Stack Developer',
    template: '%s | Faizan Alam',
  },
  description,
  openGraph: {
    title: 'Faizan Alam | AI Engineer, Data Analyst & Full-Stack Developer',
    description,
    siteName: 'Faizan Alam',
    type: 'website',
    images: ['/og.png'],
  },
  twitter: { card: 'summary_large_image', images: ['/og.png'] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const person = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    url: profile.site,
    sameAs: [profile.github, profile.linkedin, profile.leetcode],
    email: profile.email,
    alumniOf: { '@type': 'EducationalOrganization', name: 'Allenhouse Institute of Technology' },
  };
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <script
          dangerouslySetInnerHTML={{
            __html: `try{var t=localStorage.getItem('theme');if(t)document.documentElement.dataset.theme=t;var m=localStorage.getItem('motion');if(m)document.documentElement.dataset.motion=m==='off'?'minimal':m}catch{}`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(person).replace(/</g, '\\u003c') }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteControls />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <footer className="site-footer no-print">
          <div className="wrap">
            <div className="footer-main">
              <Link className="brand" href="/">
                <span className="monogram">FA</span>
                <span>
                  {profile.name}
                  <small>{profile.role}</small>
                </span>
              </Link>
              <div className="footer-links">
                <a href={profile.github}>GitHub</a>
                <a href={profile.linkedin}>LinkedIn</a>
                <a href={profile.leetcode}>LeetCode</a>
                <a href={`mailto:${profile.email}`}>Email</a>
                <Link href="/resume">Résumé</Link>
                <Link href="/recruiter">Recruiter mode</Link>
                <Link href="/blog">Research notes</Link>
                <Link href="/privacy">Privacy</Link>
                <a href="#main">Back to top ↑</a>
              </div>
            </div>
            <div className="footer-end">
              <span>
                © {new Date().getFullYear()} {profile.name}
              </span>
              <span>Designed with purpose. Engineered with intelligence.</span>
            </div>
          </div>
        </footer>
        <Assistant />
        {process.env.VERCEL_ANALYTICS_ENABLED === '1' && <Analytics />}
      </body>
    </html>
  );
}
