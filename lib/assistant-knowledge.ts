import { education, experience, profile, projects, skills } from './content';
export const suggestions = [
  'Explain the VeriAI project.',
  'What experience does Faizan have with RAG?',
  'What internships has Faizan completed?',
  'Where can I download his résumé?',
];
const knowledge = [
  ...projects.map((p) => ({
    title: p.name,
    href: `/projects/${p.slug}`,
    text: `${p.summary} ${p.implementation}${p.slug === 'drowsiness-detection' ? ' This describes the résumé prototype. The linked public notebook documents a YOLOv5 implementation.' : ''}`,
    keywords: [p.name, p.type, ...p.categories, ...p.tags],
  })),
  {
    title: 'Technical skills',
    href: '/#skills',
    text: `Faizan works with ${Object.values(skills)
      .map((group) => group.slice(0, 4).join(', '))
      .join('; ')}.`,
    keywords: ['skills', 'tech', 'technologies', 'strongest', 'languages', 'toolkit'],
  },
  {
    title: 'Experience',
    href: '/experience',
    text: experience.map((x) => `${x.role} at ${x.company} (${x.date}). ${x.details[0]}`).join(' '),
    keywords: ['experience', 'internships', 'internship', 'zidio', 'oasis', 'employment'],
  },
  {
    title: 'Education',
    href: '/about#education',
    text: education.map((x) => `${x.name}, ${x.place} (${x.date}). ${x.details}`).join(' '),
    keywords: [
      'education',
      'educational',
      'degree',
      'student',
      'college',
      'school',
      'sgpa',
      'background',
    ],
  },
  {
    title: 'Download résumé PDF',
    href: '/resume',
    text: 'Faizan’s résumé is available in the résumé center, with PDF download and a printable HTML profile.',
    keywords: ['resume', 'cv', 'download', 'pdf', 'résumé'],
  },
  {
    title: 'Contact',
    href: '/contact',
    text: `Contact Faizan at ${profile.email} or use the form on the contact page. He is based in ${profile.location}.`,
    keywords: ['email', 'contact', 'reach', 'location', 'availability', 'phone', 'hire', 'collaborate'],
  },
  {
    title: 'Professional profile',
    href: '/about',
    text: profile.summary,
    keywords: ['who is faizan', 'about', 'overview', 'profile', 'summary'],
  },
  {
    title: 'Selected projects',
    href: '/projects',
    text: `Faizan’s featured projects are ${projects.map((p) => p.name).join(', ')}.`,
    keywords: ['projects', 'portfolio', 'build', 'work'],
  },
  {
    title: 'Certifications & milestones',
    href: '/#achievements',
    text: 'Faizan earned the IBM AI Fundamentals Certificate through IBM SkillsBuild in 2024, completed the Tata Group GenAI Powered Data Analytics Job Simulation and a 50-Day DSA Challenge, solved 200+ DSA questions, and coordinated hackathon teams of 4–6.',
    keywords: [
      'certification',
      'certifications',
      'certificate',
      'achievements',
      'hackathon',
      'dsa',
      'challenges',
      'ibm',
      'tata',
    ],
  },
];
const normalize = (s: string) => s.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
export function retrieve(question: string) {
  const clean = normalize(question);
  const words = new Set(clean.match(/[a-z0-9]+/g));
  return knowledge
    .map((entry) => ({
      entry,
      score: entry.keywords.reduce((score, keyword) => {
        const key = normalize(keyword);
        return score + (key.includes(' ') ? (clean.includes(key) ? 3 : 0) : words.has(key) ? 1 : 0);
      }, 0),
    }))
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ entry }) => entry);
}
export const unknownAnswer =
  'I don’t have verified information to answer that. You can reach Faizan through the contact page.';
