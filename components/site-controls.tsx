'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Command, Menu, Moon, Search, Sparkles, Sun, X } from 'lucide-react';
import { profile, projects, skills } from '../lib/content';

const nav = [
  ['Home', '/'],
  ['About', '/about'],
  ['Experience', '/experience'],
  ['Projects', '/projects'],
  ['Skills', '/#skills'],
  ['AI Lab', '/lab'],
  ['Achievements', '/#achievements'],
  ['Contact', '/contact'],
] as const;
const destinations = [
  ['Ask Faizan AI', 'assistant'],
  ...nav,
  ['Recruiter mode', '/recruiter'],
  ['Research notes', '/blog'],
  ['Résumé center', '/resume'],
  ['Download résumé', profile.resume],
  ['GitHub', profile.github],
  ['LinkedIn', profile.linkedin],
  ...projects.map((p) => [p.name, `/projects/${p.slug}`] as const),
  ...Object.values(skills)
    .flat()
    .filter((value, index, array) => array.indexOf(value) === index)
    .map((s) => [s, `/about?skill=${encodeURIComponent(s)}#skills`] as const),
  ['Switch theme', 'theme'],
] as const;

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
        const preview = document.querySelector<HTMLIFrameElement>('#resume-preview');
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
  const [lowMotion, setLowMotion] = useState(false);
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
    const motion = localStorage.getItem('motion') === 'off';
    const frame = requestAnimationFrame(() => {
      setChoice(theme);
      setLowMotion(motion);
      try {
        const saved = JSON.parse(localStorage.getItem('recent-commands') ?? '[]');
        if (Array.isArray(saved))
          setRecent(saved.filter((item) => typeof item === 'string').slice(0, 4));
      } catch {}
    });
    document.documentElement.dataset.theme = theme;
    document.documentElement.dataset.motion = motion ? 'off' : 'on';
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    function update() {
      const total = document.documentElement.scrollHeight - innerHeight;
      if (line.current) line.current.style.transform = `scaleX(${total > 0 ? scrollY / total : 0})`;
      if (path !== '/') return;
      const ids = ['home', 'projects', 'about', 'experience', 'skills', 'achievements', 'contact'];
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
  const openPalette = () => {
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
    setMobile(false);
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
    if (href === profile.resume) {
      const a = document.createElement('a');
      a.href = href;
      a.download = 'Faizan-Alam-Resume.pdf';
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
        <nav className="nav-shell" aria-label="Main navigation">
          <Link
            href="/"
            className="brand"
            aria-label="Faizan Alam home"
            onClick={() => setMobile(false)}
          >
            <Image src="/icon.svg" alt="" width={36} height={36} unoptimized />
            <span className="brand-name">Faizan Alam</span>
          </Link>
          <div id="nav-links" className={`nav-links ${mobile ? 'is-open' : ''}`}>
            {nav.map(([name, href]) => {
              const id = name.toLowerCase();
              const active =
                path === '/'
                  ? (section || 'home') === id
                  : path === href || (href === '/projects' && path.startsWith('/projects/'));
              return (
                <Link
                  key={href}
                  href={href}
                  aria-current={active ? 'location' : undefined}
                  onClick={() => setMobile(false)}
                >
                  {name}
                </Link>
              );
            })}
            <Link className="mobile-only" href="/recruiter" onClick={() => setMobile(false)}>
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
            <Link className="button nav-resume" href="/resume">
              Résumé <ArrowUpRight size={14} />
            </Link>
            <button
              className="icon-button menu-toggle"
              aria-controls="nav-links"
              aria-expanded={mobile}
              aria-label={mobile ? 'Close menu' : 'Open menu'}
              onClick={() => setMobile(!mobile)}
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
            <button
              className="chip"
              aria-pressed={lowMotion}
              onClick={() => {
                const next = !lowMotion;
                setLowMotion(next);
                document.documentElement.dataset.motion = next ? 'off' : 'on';
                localStorage.setItem('motion', next ? 'off' : 'on');
              }}
            >
              Reduce motion
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}

const commands: Record<string, string> = {
  whoami: `${profile.name} · ${profile.role} · ${profile.location}`,
  about: profile.summary,
  skills: Object.keys(skills).join(' · '),
  projects: 'VeriAI · HR Policy RAG Assistant · Drowsiness Detection System',
  experience: 'Zidio Development · Oasis Infobyte',
  education: 'B.Tech CSE (AI & ML) · Allenhouse Institute of Technology, AKTU',
  achievements: 'IBM AI Fundamentals · 200+ DSA questions · 50-Day DSA Challenge',
  github: profile.github,
  linkedin: profile.linkedin,
  resume: '/resume',
  contact: profile.email,
};
const commandList = ['help', ...Object.keys(commands), 'theme', 'clear'];

export function Terminal() {
  const [value, setValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [position, setPosition] = useState(0);
  const [log, setLog] = useState<string[]>([]);
  return (
    <details className="terminal panel">
      <summary>Developer terminal</summary>
      <div className="terminal-log" role="log" aria-label="Terminal output">
        <div>
          Enter <b>help</b> to see available commands.
        </div>
        {log.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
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
        <button className="chip">Run</button>
      </form>
    </details>
  );
}
