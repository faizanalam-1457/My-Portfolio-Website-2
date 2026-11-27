export const resumes = [
  {
    id: 'ai-ml',
    title: 'AI/ML Engineer',
    file: '/resumes/ai-ml.pdf',
    focus: ['Generative AI', 'LLMs and RAG', 'Machine learning', 'Computer vision'],
    summary:
      'AI/ML engineer with end-to-end projects in claim verification, document-grounded assistants and real-time computer vision.',
  },
  {
    id: 'data-analyst',
    title: 'Data Analyst',
    file: '/resumes/data-analyst.pdf',
    focus: ['SQL', 'Python', 'Power BI', 'Business intelligence'],
    summary:
      'Data analyst focused on turning raw datasets into decision-ready reporting with SQL, Python and Power BI.',
  },
  {
    id: 'data-analyst-mern',
    title: 'Data Analyst & MERN Stack Developer',
    file: '/resumes/data-analyst-mern.pdf',
    focus: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    summary:
      'MERN stack developer and analyst with experience building responsive interfaces, authenticated REST workflows and business intelligence reports.',
  },
] as const;
export type ResumeId = (typeof resumes)[number]['id'];
export const recruiterRoles = [
  { id: 'ai-ml', name: 'AI/ML Engineer', domain: 'ai-ml' },
  { id: 'generative-ai', name: 'Generative AI Developer', domain: 'ai-ml' },
  { id: 'data-analyst', name: 'Data Analyst', domain: 'data-analytics' },
  { id: 'business-intelligence', name: 'Business Intelligence Developer', domain: 'data-analytics' },
  { id: 'mern', name: 'MERN Stack Developer', domain: 'full-stack' },
  { id: 'full-stack', name: 'Full-Stack Developer', domain: 'full-stack' },
  { id: 'python', name: 'Python Developer', domain: 'computer-vision' },
  { id: 'software-engineering', name: 'General Software Engineer', domain: 'software-engineering' },
] as const;
export function getResume(id: ResumeId) {
  return resumes.find((resume) => resume.id === id) ?? resumes[0];
}
