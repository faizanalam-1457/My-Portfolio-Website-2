import { projects } from '../lib/projects';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowUpRight,
  BrainCircuit,
  Code2,
  GraduationCap,
  Layers,
  ShieldCheck,
  Workflow,
} from 'lucide-react';
import { achievements, education, experience, profile } from '../lib/content';
import { CopyButton, PrintButton } from './site-controls';
import { AchievementGallery } from './achievement-gallery';

export function Heading({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        <span />
        {label}
      </p>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

export function PageIntro({
  label,
  title,
  description,
}: {
  label: string;
  title: string;
  description: string;
}) {
  return (
    <header className="page-intro">
      <p className="eyebrow">
        <span />
        {label}
      </p>
      <h1>{title}</h1>
      <p>{description}</p>
    </header>
  );
}

const interests = [
  [BrainCircuit, 'AI Engineering', 'Building applications around language and vision models.'],
  [Workflow, 'Research & Experimentation', 'Prototyping ideas and evaluating how models behave.'],
  [Code2, 'Full-Stack Development', 'Connecting modular backends to interfaces people can use.'],
  [
    ShieldCheck,
    'Cyber Security',
    'Studying network security, threat analysis and vulnerability assessment.',
  ],
  [Layers, 'Problem Solving', 'Practicing data structures and algorithms across platforms.'],
  [
    GraduationCap,
    'Continuous Learning',
    'Deepening my understanding of AI systems through coursework and projects.',
  ],
] as const;

export function AboutSection() {
  return (
    <section className="section wrap" id="about">
      <Heading label="About me" title="From research idea to working system." />
      <div className="about-grid">
        <article className="panel about-story">
          <p>
            I am a final-year Computer Science and Engineering student specializing in Artificial
            Intelligence and Machine Learning, with an Honours specialization in Cyber Security.
          </p>
          <p>
            My work focuses on developing end-to-end AI systems, particularly Generative AI applications,
            Retrieval-Augmented Generation pipelines, LLM reliability and real-time computer vision.
          </p>
          <p>
            I enjoy transforming research ideas into functional prototypes, designing modular software
            architectures, evaluating model performance and building intuitive user experiences.
          </p>
          <p>
            My technical interests combine artificial intelligence, software engineering, data analytics
            and cybersecurity to create practical solutions for real-world challenges.
          </p>
        </article>
        <div className="panel portrait">
          {profile.portrait ? (
            <Image src={profile.portrait} alt="Faizan Alam" width={400} height={400} />
          ) : (
            <>
              <span aria-hidden>FA</span>
              <small>Portrait pending</small>
            </>
          )}
        </div>
        {interests.map(([Icon, title, copy]) => (
          <article key={title} className="panel interest">
            <Icon size={21} />
            <h3>{title}</h3>
            <p>{copy}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function ExperienceSection() {
  return (
    <section className="section wrap" id="experience">
      <Heading label="Experience" title="Internship experience" />
      <div className="timeline">
        {experience.map((item, i) => (
          <details className="panel" key={item.company} open={i === 0}>
            <summary>
              <div>
                <span className="eyebrow">{item.date}</span>
                <h3>{item.role}</h3>
                <p>
                  {item.company} · {item.place}
                </p>
              </div>
            </summary>
            <ul>
              {item.details.map((detail) => (
                <li key={detail}>{detail}</li>
              ))}
            </ul>
            <div className="tags">
              {item.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section className="section wrap" id="education">
      <Heading label="Education" title="Academic background" />
      <div className="timeline">
        {education.map((item) => (
          <article className="panel" key={item.name}>
            <p className="eyebrow">{item.date}</p>
            <h3>{item.name}</h3>
            <p>{item.place}</p>
            <p>{item.details}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

export function AchievementSection() {
  return (
    <section className="section wrap" id="achievements">
      <Heading label="Achievements" title="Credentials and milestones" />
      <AchievementGallery />
    </section>
  );
}

export function ContactLinks() {
  return (
    <div className="actions">
      <a className="button secondary" href={`mailto:${profile.email}`}>
        Email <ArrowUpRight size={15} />
      </a>
      <a className="button secondary" href={profile.linkedin}>
        LinkedIn <ArrowUpRight size={15} />
      </a>
      <a className="button secondary" href={profile.github}>
        GitHub <ArrowUpRight size={15} />
      </a>
      <a className="button secondary" href={profile.leetcode}>
        LeetCode <ArrowUpRight size={15} />
      </a>
      {profile.showPhone && profile.phone && <a href={`tel:${profile.phone}`}>{profile.phone}</a>}
    </div>
  );
}

export function RecruiterProfile() {
  return (
    <div className="recruiter">
      <section className="panel">
        <h2>Professional summary</h2>
        <p>{profile.summary}</p>
        <p>
          {profile.location} · <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </p>
        <div className="tags">
          {[
            'Python',
            'FastAPI',
            'React',
            'LangChain',
            'RAG',
            'Natural Language Inference',
            'Computer Vision',
          ].map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>
      </section>
      <div className="recruiter-grid">
        <section className="panel">
          <h2>Projects</h2>
          {projects.map((p) => (
            <article key={p.slug}>
              <h3>
                <Link href={`/projects/${p.slug}`}>
                  {p.name} <ArrowUpRight size={15} />
                </Link>
              </h3>
              <p>{p.summary}</p>
            </article>
          ))}
        </section>
        <section className="panel">
          <h2>Internships</h2>
          {experience.map((x) => (
            <article key={x.company}>
              <h3>{x.company}</h3>
              <p>
                {x.role} · {x.date}
              </p>
            </article>
          ))}
          <h2>Education</h2>
          {education.map((e) => (
            <article key={e.name}>
              <h3>{e.name}</h3>
              <p>
                {e.place} · {e.date}
              </p>
            </article>
          ))}
        </section>
        <section className="panel">
          <h2>Achievements</h2>
          <ul>
            {achievements.map(([name, meta]) => (
              <li key={name}>
                {name} · {meta}
              </li>
            ))}
          </ul>
        </section>
      </div>
      <div className="actions no-print">
        <a className="button primary" href={profile.resume} download>
          Download Résumé
        </a>
        <PrintButton>Print profile</PrintButton>
        <CopyButton text={profile.summary}>Copy summary</CopyButton>
      </div>
      <ContactLinks />
    </div>
  );
}
