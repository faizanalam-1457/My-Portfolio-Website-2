'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ChevronDown, Command, Menu, Moon, Search, Sparkles, Sun, X } from 'lucide-react';
import { profile, achievements, experience, skills } from '../lib/content';
import { domains } from '../lib/domains';
import { projects, projectsFor } from '../lib/projects';
import { resumes } from '../lib/resumes';
import { repositories, repositoryInfo } from '../lib/repositories';
import { experiments } from '../lib/experiments';
import { articles } from '../lib/articles';
import type { MotionLevel } from '../lib/motion-config';

const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Domains', '/domains'],
  ['Projects', '/projects'],
  ['Experience', '/experience'],
  ['Skills', '/skills'],
  ['Labs', '/lab'],
  ['Contact', '/contact'],
] as const;
const labLinks = [
  ['AI Lab', '/lab', 'Model behavior and retrieval experiments'],
  ['Analytics Studio', '/analytics-studio', 'Interactive business intelligence dashboards'],
  ['Computer Vision Playground', '/lab/computer-vision', 'Facial and hand-landmark simulations'],
  ['Developer Terminal', '/terminal', 'Keyboard-friendly portfolio explorer'],
] as const;
const technology = Array.from(
  new Set([...Object.values(skills).flat(), ...domains.flatMap((domain) => domain.skills)]),
);
const destinations: readonly (readonly [string, string])[] = [
  ['Ask Faizan AI', 'assistant'],
  ...nav,
  ['Recruiter mode', '/recruiter'],
  ['Research notes', '/blog'],
  ['Résumé center', '/resume'],
  ['Download résumé', profile.resume],
  ['GitHub', profile.github],
  ['LinkedIn', profile.linkedin],
  ['LeetCode', profile.leetcode],
  ...labLinks.map(([name, href]) => [name, href] as const),
  ...domains.map((domain) => [domain.name, `/domains/${domain.id}`] as const),
  ...projects.map((project) => [project.name, `/projects/${project.slug}`] as const),
  ...resumes.map((resume) => [`Download ${resume.title} résumé`, resume.file] as const),
  ...technology.map((skill) => [skill, `/skills?q=${encodeURIComponent(skill)}`] as const),
  ...experiments.map(([name, id]) => [name, `/lab?experiment=${id}`] as const),
  ...Object.keys(repositories).flatMap((name) => [
    [`GitHub: ${name}`, repositoryInfo(name)!.url] as const,
    [`Fork ${name}`, repositoryInfo(name)!.fork] as const,
  ]),
  ...experience.map((item) => [item.company, '/experience'] as const),
  ...achievements.map(([name]) => [name, '/#achievements'] as const),
  ...articles.map((article) => [article.title, `/blog/${article.slug}`] as const),
  ['Switch theme', 'theme'],
];

function rankResult(label: string, query: string) {
  const normalize = (value: string) => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase();
  const name = normalize(label);
  const needle = normalize(query.trim());
  if (name.startsWith(needle)) return 3;
  if (name.includes(needle)) return 2;
  let position = 0;
  for (const character of needle.replace(/\s/g, '')) {
    position = name.indexOf(character, position) + 1;
    if (!position) return 0;
  }
  return 1;
}

export function AskButton({ className = 'button secondary' }: { className?: string }) {
  return (
    <button className={className} onClick={() => window.dispatchEvent(new Event('open-assistant'))}>
      <Sparkles size={15} /> Ask Faizan AI
    </button>
  );
}

export function CopyButton({ text, children }: { text: string; children: ReactNode }) {
  const [status, setStatus] = useState('');
  return (
    <span className="copy-wrap">
      <button
        className="button secondary"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            setStatus('Copied');
          } catch {
            setStatus('Copy unavailable');
          }
        }}
      >
        {children}
      </button>
      <span role="status">{status}</span>
    </span>
  );
}

export function PrintButton({ children, url }: { children: ReactNode; url?: string }) {
  return (
    <button
      className="button secondary"
      onClick={() => {
        if (!url) {
          window.print();
          return;
        }
        const preview = document.querySelector<HTMLIFrameElement>('#resume-document');
        try {
          if (preview?.contentWindow) {
            preview.contentWindow.focus();
            preview.contentWindow.print();
            return;
          }
        } catch {}
        window.open(url, '_blank', 'noopener,noreferrer');
      }}
    >
      {children}
    </button>
  );
}

function applyTheme(theme: string) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem('theme', theme);
}

export function SiteControls() {
  const path = usePathname();
  const router = useRouter();
  const [mobile, setMobile] = useState(false);
  const [query, setQuery] = useState('');
  const [index, setIndex] = useState(0);
  const [choice, setChoice] = useState('system');
  const [section, setSection] = useState('');
  const [motionLevel, setMotionLevel] = useState<MotionLevel>('balanced');
  const [menu, setMenu] = useState<'Domains' | 'Labs' | null>(null);
  const navRoot = useRef<HTMLElement>(null);
  const [recent, setRecent] = useState<string[]>([]);
  const dialog = useRef<HTMLDialogElement>(null);
  const commandInput = useRef<HTMLInputElement>(null);
  const line = useRef<HTMLDivElement>(null);
  const results = query.trim()
    ? destinations
        .map((entry) => ({ entry, score: rankResult(entry[0], query) }))
        .filter((result) => result.score > 0)
        .sort((a, b) => b.score - a.score)
        .slice(0, 14)
        .map((result) => result.entry)
    : [
        ...recent.flatMap((href) => destinations.filter((entry) => entry[1] === href)),
        ...destinations.filter((entry) => !recent.includes(entry[1])),
      ].slice(0, 12);
  useEffect(() => {
    const theme = localStorage.getItem('theme') || 'system';
    const stored = localStorage.getItem('motion');
    const motion: MotionLevel =
      stored === 'full' ? 'full' : stored === 'minimal' || stored === 'off' ? 'minimal' : 'balanced';
    const frame = requestAnimationFrame(() => {
      setChoice(theme);
      setMotionLevel(motion);
      try {
        const saved = JSON.parse(localStorage.getItem('recent-commands') ?? '[]');
        if (Array.isArray(saved))
          setRecent(saved.filter((item) => typeof item === 'string').slice(0, 4));
      } catch {}
    });
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.motion = motion;
    window.dispatchEvent(new Event('portfolio-motion'));
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    function update() {
      const total = document.documentElement.scrollHeight - innerHeight;
      if (line.current) line.current.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
      if (path !== '/') return;
      const ids = [
        'home',
        'domains',
        'projects',
        'labs',
        'about',
        'experience',
        'skills',
        'achievements',
        'contact',
      ];
      const active = ids
        .map((id) => document.getElementById(id))
        .filter((el) => el && el.getBoundingClientRect().top < 150)
        .at(-1);
      setSection(active?.id || 'home');
    }
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [path]);
  useEffect(() => {
    function closeOutside(event: PointerEvent) {
      if (!navRoot.current?.contains(event.target as Node)) {
        setMenu(null);
        setMobile(false);
      }
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenu(null);
        setMobile(false);
      }
    }
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('keydown', closeOnEscape);
    return () => {
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('keydown', closeOnEscape);
    };
  }, []);
  const closeNavigation = () => {
    setMenu(null);
    setMobile(false);
  };
  const setMotion = (level: MotionLevel) => {
    setMotionLevel(level);
    document.documentElement.dataset.motion = level;
    localStorage.setItem('motion', level);
    window.dispatchEvent(new Event('portfolio-motion'));
  };
  const openPalette = () => {
    closeNavigation();
    setQuery('');
    setIndex(0);
    dialog.current?.showModal();
    commandInput.current?.focus();
  };
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (dialog.current?.open) {
          dialog.current.close();
          return;
        }
        setQuery('');
        setIndex(0);
        dialog.current?.showModal();
        commandInput.current?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);
  function visit(href: string) {
    dialog.current?.close();
    closeNavigation();
    const nextRecent = [href, ...recent.filter((item) => item !== href)].slice(0, 4);
    setRecent(nextRecent);
    try {
      localStorage.setItem('recent-commands', JSON.stringify(nextRecent));
    } catch {}
    if (href === 'theme') {
      toggleTheme();
      return;
    }
    if (href === 'assistant') {
      window.dispatchEvent(new Event('open-assistant'));
      return;
    }
    if (href === profile.resume || resumes.some((resume) => resume.file === href)) {
      const a = document.createElement('a');
      a.href = href;
      a.download = href.split('/').pop() || 'Faizan-Alam-Resume.pdf';
      a.click();
      return;
    }
    if (href.startsWith('https://')) {
      window.open(href, '_blank', 'noopener,noreferrer');
      return;
    }
    router.push(href);
  }
  function toggleTheme() {
    const current = getComputedStyle(document.documentElement).colorScheme;
    const next = current === 'dark' ? 'light' : 'dark';
    setChoice(next);
    applyTheme(next);
  }
  return (
    <>
      <header className="site-header no-print">
        <nav className="nav-shell" ref={navRoot} aria-label="Main navigation">
          <Link href="/" className="brand" aria-label="Faizan Alam home" onClick={closeNavigation}>
            <Image src="/icon.svg" alt="" width={36} height={36} unoptimized />
            <span className="brand-name">Faizan Alam</span>
          </Link>
          <div id="nav-links" className={`nav-links ${mobile ? 'is-open' : ''}`}>
            {nav.map(([name, href]) => {
              const id = name.toLowerCase();
              const active =
                path === '/'
                  ? (section || 'home') === id
                  : path === href ||
                    path.startsWith(href + '/') ||
                    (name === 'Labs' && ['/analytics-studio', '/terminal'].includes(path));
              if (name === 'Domains' || name === 'Labs') {
                const options =
                  name === 'Domains'
                    ? domains.map(
                        (domain) => [domain.name, `/domains/${domain.id}`, domain.summary] as const,
                      )
                    : labLinks;
                return (
                  <div className="nav-group" key={name}>
                    <button
                      className="nav-menu-button"
                      data-active={active}
                      aria-expanded={menu === name}
                      aria-controls={`nav-${id}-menu`}
                      onClick={() => setMenu(menu === name ? null : name)}
                    >
                      {name}
                      <ChevronDown size={13} />
                    </button>
                    {menu === name && (
                      <div className="nav-mega" id={`nav-${id}-menu`}>
                        {name === 'Domains' && (
                          <Link className="mega-overview" href={href} onClick={closeNavigation}>
                            All career domains <ArrowUpRight size={14} />
                          </Link>
                        )}
                        <div className="mega-options">
                          {options.map(([label, to, description]) => (
                            <Link href={to} key={to} onClick={closeNavigation}>
                              <strong>{label}</strong>
                              <small>{description}</small>
                            </Link>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'location' : undefined}
                  onClick={closeNavigation}
                >
                  {name}
                </Link>
              );
            })}
            <Link className="mobile-only" href="/recruiter" onClick={closeNavigation}>
              Recruiter mode
            </Link>
          </div>
          <div className="nav-tools">
            <button
              className="icon-button"
              aria-label="Open command palette"
              title="Search (⌘ K / Ctrl K)"
              onClick={openPalette}
            >
              <Command size={17} />
            </button>
            <button className="icon-button" aria-label="Toggle color theme" onClick={toggleTheme}>
              {choice === 'light' ? <Moon size={18} /> : <Sun size={18} />}
            </button>
            <Link
              className="icon-button recruiter-shortcut"
              href="/recruiter"
              title="Recruiter mode"
              aria-label="Recruiter mode"
            >
              <ArrowUpRight size={17} />
            </Link>
            <Link className="button nav-resume" href="/resume" onClick={closeNavigation}>
              Résumé <ArrowUpRight size={14} />
            </Link>
            <button
              className="icon-button menu-toggle"
              aria-controls="nav-links"
              aria-expanded={mobile}
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              onClick={() => {
                setMenu(null);
                setMobile(!mobile);
              }}
            >
              {mobile ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
        <div className="progress-line" ref={line} />
      </header>
      <dialog
        className="palette"
        ref={dialog}
        aria-labelledby="palette-title"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <div className="palette-inner">
          <div className="palette-top">
            <Search size={18} />
            <label className="sr-only" htmlFor="command-input" id="palette-title">
              Search portfolio
            </label>
            <input
              id="command-input"
              ref={commandInput}
              placeholder="Search projects, skills, or pages…"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setIndex(0);
              }}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault();
                  setIndex((i) => Math.min(i + 1, Math.max(0, results.length - 1)));
                }
                if (e.key === 'ArrowUp') {
                  e.preventDefault();
                  setIndex((i) => Math.max(i - 1, 0));
                }
                if (e.key === 'Enter' && results[index]) {
                  e.preventDefault();
                  visit(results[index][1]);
                }
              }}
            />
            <button
              className="icon-button"
              aria-label="Close search"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
          <div className="palette-results">
            {!query.trim() && recent.length > 0 && (
              <p className="recent-caption">Recent commands first</p>
            )}
            {results.map(([label, href], i) => (
              <button
                className={index === i ? 'selected' : ''}
                key={label + href}
                onMouseEnter={() => setIndex(i)}
                onClick={() => visit(href)}
              >
                {label}
                <ArrowUpRight size={15} />
              </button>
            ))}
            {!results.length && <p>No matches found.</p>}
          </div>
          <div className="palette-foot">
            <button
              className="chip"
              onClick={() => {
                setChoice('system');
                applyTheme('system');
              }}
            >
              Use system theme
            </button>
            <label className="motion-select">
              Motion
              <select
                aria-label="Motion preference"
                value={motionLevel}
                onChange={(e) => setMotion(e.target.value as MotionLevel)}
              >
                <option value="full">Full motion</option>
                <option value="balanced">Balanced motion</option>
                <option value="minimal">Minimal motion</option>
              </select>
            </label>
          </div>
        </div>
      </dialog>
    </>
  );
}

const names = (domain?: Parameters<typeof projectsFor>[0]) =>
  (domain ? projectsFor(domain) : projects).map((project) => project.name).join(' · ');
const commands: Record<string, string> = {
  whoami: `${profile.name} · ${profile.role} · ${profile.location}`,
  about: profile.summary,
  domains: domains.map((domain) => domain.name).join(' · '),
  ai: '/domains/ai-ml',
  analytics: '/analytics-studio',
  mern: '/domains/full-stack',
  skills: technology.join(' · '),
  projects: names(),
  'projects --ai': names('ai-ml'),
  'projects --data': names('data-analytics'),
  'projects --web': names('full-stack'),
  experience: 'Zidio Development · Oasis Infobyte',
  education: 'B.Tech CSE (AI & ML) · Allenhouse Institute of Technology, AKTU',
  certifications: 'IBM AI Fundamentals · Tata Group GenAI Powered Data Analytics Job Simulation',
  achievements: '200+ DSA problems (résumé-reported) · 50-Day DSA Challenge',
  github: profile.github,
  leetcode: profile.leetcode,
  linkedin: profile.linkedin,
  resume: '/resume',
  'resume --ai': '/resume?role=ai-ml',
  'resume --data': '/resume?role=data-analyst',
  'resume --mern': '/resume?role=data-analyst-mern',
  fork: 'Open a case study and use Fork repository when a public repository is verified.',
  contact: profile.email,
};
const commandList = ['help', ...Object.keys(commands), 'theme', 'clear'];

export function Terminal({ expanded = false }: { expanded?: boolean }) {
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  const [skin, setSkin] = useState('engineering');
  return (
    <details className="terminal panel" open={expanded || undefined} data-skin={skin}>
      <summary>Developer terminal</summary>
      <div className="terminal-log" role="log" aria-label="Terminal output">
        <div>
          Enter <b>help</b> to see available commands.
        </div>
        {log.map((line, i) => (
          <div key={i} className={line.startsWith('> ') ? 'syntax-command' : undefined}>
            {/^https:\/\//.test(line) ? (
              <a href={line}>{line}</a>
            ) : /^\/[a-z]/.test(line) ? (
              <Link href={line}>{line}</Link>
            ) : (
              line
            )}
          </div>
        ))}
      </div>
      {log.length > 0 && <CopyButton text={log.join('\n')}>Copy terminal output</CopyButton>}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const cmd = value.trim().toLowerCase();
          if (!cmd) return;
          setHistory((h) => [...h, cmd]);
          setPosition(history.length + 1);
          setValue('');
          if (cmd === 'clear') {
            setLog([]);
            return;
          }
          if (cmd === 'ai' || cmd === 'analytics' || cmd === 'mern') setSkin(cmd);
          if (cmd === 'theme')
            applyTheme(
              getComputedStyle(document.documentElement).colorScheme === 'light' ? 'dark' : 'light',
            );
          const message =
            cmd === 'theme'
              ? 'Theme updated.'
              : cmd === 'help'
                ? commandList.join(' · ')
                : Object.hasOwn(commands, cmd)
                  ? commands[cmd]
                  : 'Unknown command. Enter help.';
          setLog((l) => [...l, `> ${cmd}`, message].slice(-40));
        }}
      >
        <label htmlFor="terminal-command">
          ❯ <span className="sr-only">Terminal command</span>
        </label>
        <input
          id="terminal-command"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete="off"
          list="terminal-commands"
          maxLength={80}
          spellCheck={false}
          onKeyDown={(e) => {
            if (e.key === 'Tab' && value) {
              const match = commandList.find((s) => s.startsWith(value) && s !== value);
              if (match) {
                e.preventDefault();
                setValue(match);
              }
            }
            if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
              e.preventDefault();
              const next = Math.max(
                0,
                Math.min(history.length, position + (e.key === 'ArrowUp' ? -1 : 1)),
              );
              setPosition(next);
              setValue(history[next] || '');
            }
          }}
        />
        <datalist id="terminal-commands">
          {commandList.map((cmd) => (
            <option key={cmd} value={cmd} />
          ))}
        </datalist>
        <button className="chip">Run</button>
      </form>
    </details>
  );
}
