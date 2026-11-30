import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { profile } from '../lib/content';
import { featuredSlugs, projects } from '../lib/projects';
import { ProjectArt } from './project-card';

export function PortraitHero() {
  return (
    <section className="wrap portrait-hero" id="home" aria-labelledby="portrait-title">
      <div className="portrait-intro">
        <p className="portrait-eyebrow">Kanpur, India</p>
        <h1 id="portrait-title">Faizan Alam</h1>
        <p className="portrait-role">AI engineer, data analyst and full-stack developer</p>
        <p className="portrait-summary">
          I build AI tools that check claims against source documents, dashboards that make data easier
          to explore, and full-stack web applications.
        </p>
        <div className="portrait-actions">
          <a href="#projects" className="portrait-primary">
            Selected work <ArrowDown size={17} />
          </a>
          <Link href="/resume" className="portrait-secondary">
            Résumé <ArrowUpRight size={17} />
          </Link>
        </div>
      </div>
      <div className="portrait-frame">
        <Image
          src={profile.portrait}
          width={1000}
          height={1000}
          sizes="(max-width: 720px) 90vw, 43vw"
          alt="Faizan Alam in a dark suit and tie"
          preload
        />
      </div>
    </section>
  );
}

export function EditorialWork() {
  const featured = featuredSlugs.flatMap(
    (slug) => projects.find((project) => project.slug === slug) ?? [],
  );
  return (
    <section className="wrap section editorial-work" id="projects" aria-labelledby="selected-work">
      <div className="editorial-heading">
        <div>
          <h2 id="selected-work">Selected work</h2>
        </div>
        <Link href="/projects" className="portrait-secondary">
          All case studies <ArrowUpRight size={17} />
        </Link>
      </div>
      <div className="editorial-projects">
        {featured.map((project) => (
          <article key={project.slug} className="editorial-project">
            <div className="editorial-project-copy">
              <p className="portrait-eyebrow">{project.type}</p>
              <h3>{project.name}</h3>
              <p>{project.summary}</p>
              <Link href={`/projects/${project.slug}`} className="portrait-secondary">
                Read case study <ArrowUpRight size={16} />
              </Link>
            </div>
            <ProjectArt project={project} />
          </article>
        ))}
      </div>
    </section>
  );
}
