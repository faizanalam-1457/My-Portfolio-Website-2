import { education, experience, profile } from './content';
import { projects, projectsFor } from './projects';
import { domains, getDomain, type DomainId } from './domains';
import { resumes, getResume } from './resumes';
import { assistantModes, type AssistantMode } from './assistant-modes';
import { repositoryInfo } from './repositories';

type Entry = {
  title: string;
  href: string;
  text: string;
  keywords: readonly string[];
  domains?: readonly DomainId[];
  specific?: string;
};
const knowledge: Entry[] = [
  ...projects.map((project) => ({
    title: project.name,
    href: `/projects/${project.slug}`,
    text: `${project.summary} ${project.implementation} ${project.evidence}`,
    keywords: [project.name, project.type, ...project.categories, ...project.tags],
    domains: project.domains,
    specific: project.name,
  })),
  ...domains.map((domain) => ({
    title: domain.name,
    href: `/domains/${domain.id}`,
    text: `${domain.focus} Relevant technologies include ${domain.skills.slice(0, 8).join(', ')}. ${
      projectsFor(domain.id).length
        ? `Relevant projects include ${projectsFor(domain.id)
            .slice(0, 4)
            .map((project) => project.name)
            .join(', ')}.`
        : ''
    }`,
    keywords: [domain.name, domain.short, ...domain.skills],
    domains: [domain.id],
  })),
  {
    title: 'Technical skills',
    href: '/skills',
    text: 'Faizan’s portfolio covers AI and machine learning, SQL and business intelligence, MERN web development, computer vision, software engineering, and academic Cyber Security.',
    keywords: ['skills', 'technologies', 'strongest', 'strengths', 'languages', 'toolkit'],
  },
  {
    title: 'Experience',
    href: '/experience',
    text: experience.map((x) => `${x.role} at ${x.company} (${x.date}). ${x.details[0]}`).join(' '),
    keywords: ['internships', 'internship', 'zidio', 'oasis', 'employment', 'work experience'],
  },
  {
    title: 'Education',
    href: '/about#education',
    text: education.map((x) => `${x.name}, ${x.place} (${x.date}). ${x.details}`).join(' '),
    keywords: ['education', 'educational', 'degree', 'college', 'school', 'sgpa', 'class xii'],
  },
  {
    title: 'Download résumé PDFs',
    href: '/resume',
    text: `The résumé center includes ${resumes.map((resume) => resume.title).join(', ')} variants. Choose the PDF that matches the hiring role.`,
    keywords: ['resume', 'cv', 'download', 'pdf', 'résumé'],
  },
  {
    title: 'Contact',
    href: '/contact',
    text: `Contact Faizan at ${profile.email} or use the contact page. He is based in ${profile.location}.`,
    keywords: ['email', 'contact', 'reach', 'location', 'availability', 'phone', 'hire', 'collaborate'],
  },
  {
    title: 'Professional profile',
    href: '/about',
    text: profile.summary,
    keywords: ['who is faizan', 'about faizan', 'overview', 'profile', 'summary'],
  },
  {
    title: 'Project library',
    href: '/projects',
    text: 'The project library organizes work by domain, technology and verified year. Each project page includes an architecture section and a demonstration.',
    keywords: ['projects', 'portfolio', 'build', 'work'],
  },
  {
    title: 'Fork a verified repository',
    href: '/projects',
    text: 'Open a project’s case study and select Fork repository. It opens GitHub’s fork interface for a verified public repository. Repository details include the clone command and the verified setup notes. Check the license before reuse.',
    keywords: ['fork', 'clone', 'clone repository', 'github repository', 'installation'],
  },
  {
    title: 'Credentials and activities',
    href: '/#achievements',
    text: 'Faizan earned the IBM AI Fundamentals Certificate (IBM SkillsBuild, 2024) and completed a Tata Group GenAI Powered Data Analytics Job Simulation. The Data Analyst résumé reports 200+ DSA problems, a 50-Day DSA Challenge and hackathon coordination for teams of 4–6.',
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
const normalized = (value: string) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
const resumeKeywords = /\b(resume|cv|download|pdf)\b/;
const dataKeywords = /\b(data analyst|data analytics|business intelligence|power bi|sql)\b/;
const webKeywords = /\b(mern|full.stack|node|express|mongodb)\b/;
const aiKeywords = /\b(ai\/ml|ai engineer|machine learning|generative ai|rag)\b/;
export function retrieve(question: string, mode: AssistantMode = 'general') {
  const clean = normalized(question);
  const words = new Set(clean.match(/[a-z0-9]+/g));
  const preference = assistantModes.find((item) => item.id === mode)?.domain;
  const explicit = webKeywords.test(clean)
    ? 'full-stack'
    : dataKeywords.test(clean)
      ? 'data-analytics'
      : aiKeywords.test(clean)
        ? 'ai-ml'
        : null;
  const focus = explicit ?? preference;
  const domain = focus ? getDomain(focus) : undefined;
  if (resumeKeywords.test(clean) && domain) {
    const resume = getResume(domain.resume);
    return [
      {
        title: `${resume.title} résumé`,
        href: `/resume?role=${resume.id}`,
        text: `For ${domain.name.toLowerCase()} roles, use the ${resume.title} résumé. It emphasizes ${resume.focus.join(', ')}.`,
        keywords: [],
      },
    ];
  }
  const project = projects.find((item) => clean.includes(normalized(item.name)));
  if (project && /\b(fork|clone|repository)\b/.test(clean)) {
    const repo = repositoryInfo(project.repository);
    return [
      {
        title: project.name,
        href: `/projects/${project.slug}#case-repository`,
        text: repo
          ? 'This project has a verified public repository. Open the case study’s Fork this project section for the GitHub fork interface, clone command and README. Check the license before reuse.'
          : 'A public repository for this project is pending verification. The case study explains the available project evidence.',
        keywords: [],
      },
    ];
  }
  if (domain && /\b(projects|work|portfolio|experience|skills|technologies)\b/.test(clean) && !project) {
    const selected = projectsFor(domain.id).slice(0, 4);
    const intro = {
      title: domain.name,
      href: `/domains/${domain.id}`,
      text: `${domain.focus} ${selected.length ? `Relevant work: ${selected.map((item) => item.name).join(', ')}.` : ''}`,
      keywords: [],
    };
    return [
      intro,
      ...knowledge
        .filter((entry) => selected.some((item) => `/projects/${item.slug}` === entry.href))
        .slice(0, 2),
    ];
  }
  return knowledge
    .map((entry) => {
      const match = Array.from(new Set(entry.keywords)).reduce((score, keyword) => {
        const term = normalized(keyword);
        return score + (term.includes(' ') ? (clean.includes(term) ? 3 : 0) : words.has(term) ? 1 : 0);
      }, 0);
      return {
        entry,
        score:
          match > 0
            ? match +
              (focus && entry.domains?.includes(focus) ? 0.6 : 0) +
              (entry.specific && clean.includes(normalized(entry.specific)) ? 7 : 0)
            : 0,
      };
    })
    .filter((result) => result.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3)
    .map(({ entry }) => entry);
}
export const unknownAnswer =
  'I don’t have verified information to answer that. You can reach Faizan through the contact page.';
