'use client';
import { useEffect, useRef, useState } from 'react';
import { ArrowUp, Copy, Sparkles, Trash2, X } from 'lucide-react';
import dynamic from 'next/dynamic';
import { assistantModes, type AssistantMode } from '../lib/assistant-modes';

type Source = { title: string; href: string };
type Message = { role: 'user' | 'assistant'; text: string; sources?: Source[] };
type Packet = { text?: string; sources?: Source[]; error?: string };
const Markdown = dynamic(() => import('react-markdown'), { loading: () => <p>Formatting reply…</p> });
const key = 'faizan-ai-history';

export function Assistant() {
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const log = useRef<HTMLDivElement>(null);
  const request = useRef<AbortController | null>(null);
  const [history, setHistory] = useState<Message[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [query, setQuery] = useState('');
  const [careerMode, setCareerMode] = useState<AssistantMode>('general');
  const suggestions = assistantModes.find((item) => item.id === careerMode)!.prompts;
  const [mode, setMode] = useState<'ai' | 'faq' | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [copy, setCopy] = useState('');
  const jump = () => {
    if (dialog.current?.open) return;
    dialog.current?.showModal();
    input.current?.focus();
    fetch('/api/assistant')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => {
        if (d) setMode(d.mode);
      })
      .catch(() => {});
  };
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const stored = JSON.parse(localStorage.getItem(key) ?? '[]') as Message[];
        if (Array.isArray(stored))
          setHistory(
            stored
              .slice(-30)
              .filter(
                (m) => m && typeof m.text === 'string' && (m.role === 'user' || m.role === 'assistant'),
              ),
          );
      } catch {}
      setLoaded(true);
    });
    window.addEventListener('open-assistant', jump);
    return () => {
      window.removeEventListener('open-assistant', jump);
      cancelAnimationFrame(frame);
      request.current?.abort();
    };
  }, []);
  useEffect(() => {
    if (loaded)
      try {
        localStorage.setItem(key, JSON.stringify(history.filter((m) => m.text).slice(-30)));
      } catch {}
    if (log.current) log.current.scrollTop = log.current.scrollHeight;
  }, [history, loaded]);

  async function ask(question: string) {
    const clean = question.trim();
    if (!clean || request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setBusy(true);
    setQuery('');
    setError('');
    setHistory((messages) => [
      ...messages.slice(-28),
      { role: 'user', text: clean },
      { role: 'assistant', text: '' },
    ]);
    const consume = (packet: Packet) => {
      if (packet.error) throw new Error(packet.error);
      setHistory((messages) => {
        const last = messages.at(-1);
        return last?.role === 'assistant'
          ? [
              ...messages.slice(0, -1),
              {
                ...last,
                text: last.text + (packet.text ?? ''),
                sources: packet.sources ?? last.sources,
              },
            ]
          : messages;
      });
    };
    try {
      const response = await fetch('/api/assistant', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ question: clean, careerMode }),
        signal: controller.signal,
      });
      if (!response.ok) {
        const payload = await response.json();
        throw new Error(payload.error ?? 'Assistant unavailable.');
      }
      if (response.headers.get('Content-Type')?.includes('application/json')) {
        const packet = await response.json();
        setMode(packet.mode);
        consume(packet);
        return;
      }
      setMode('ai');
      const reader = response.body?.getReader();
      const decoder = new TextDecoder();
      let buffer = '';
      while (reader) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split('\n');
        buffer = lines.pop() ?? '';
        for (const line of lines) if (line) consume(JSON.parse(line) as Packet);
      }
      if (buffer.trim()) consume(JSON.parse(buffer) as Packet);
    } catch (cause) {
      if (!controller.signal.aborted) {
        setError(cause instanceof Error ? cause.message : 'Assistant unavailable.');
        setHistory((h) => h.filter((m) => m.text));
      }
    } finally {
      if (request.current === controller) {
        request.current = null;
        setBusy(false);
        input.current?.focus();
      }
    }
  }
  return (
    <>
      <button className="assistant-launch no-print" onClick={jump} aria-label="Open Ask Faizan AI">
        <Sparkles size={19} />
        <span>Ask Faizan AI</span>
      </button>
      <dialog ref={dialog} className="assistant-window no-print" aria-labelledby="assistant-title">
        <header>
          <div>
            <strong id="assistant-title">
              <Sparkles size={17} /> Ask Faizan AI
            </strong>
            <small>
              {mode === 'faq'
                ? 'Local FAQ · Portfolio sources'
                : mode === 'ai'
                  ? 'Gemini · Portfolio sources'
                  : 'Portfolio assistant'}
            </small>
          </div>
          <div className="actions">
            <button
              className="icon-button"
              title="Clear conversation"
              aria-label="Clear conversation"
              onClick={() => {
                request.current?.abort();
                request.current = null;
                setBusy(false);
                setHistory([]);
                setError('');
                setCopy('');
              }}
            >
              <Trash2 size={16} />
            </button>
            <button
              className="icon-button"
              aria-label="Close assistant"
              onClick={() => dialog.current?.close()}
            >
              <X size={18} />
            </button>
          </div>
        </header>
        <label className="assistant-career">
          Career mode
          <select
            value={careerMode}
            onChange={(e) => setCareerMode(e.target.value as AssistantMode)}
            disabled={busy}
          >
            {assistantModes.map((item) => (
              <option value={item.id} key={item.id}>
                {item.label}
              </option>
            ))}
          </select>
        </label>
        <div className="assistant-log" ref={log} role="log" aria-label="Conversation">
          {history.length === 0 && (
            <div className="suggestions">
              <p>Ask about Faizan’s projects, skills, internships, or résumé.</p>
              {suggestions.map((q) => (
                <button className="chip" key={q} onClick={() => void ask(q)}>
                  {q}
                </button>
              ))}
            </div>
          )}
          {history.map((message, i) => (
            <article key={i} className={`message ${message.role}`}>
              {message.role === 'user' ? (
                <p>{message.text}</p>
              ) : (
                <>
                  {message.text ? (
                    <Markdown
                      skipHtml
                      allowedElements={[
                        'p',
                        'a',
                        'pre',
                        'code',
                        'ul',
                        'ol',
                        'li',
                        'strong',
                        'em',
                        'blockquote',
                      ]}
                      components={{ a: ({ children }) => <span>{children}</span> }}
                    >
                      {message.text}
                    </Markdown>
                  ) : (
                    <p>Looking up portfolio sources…</p>
                  )}
                  {(message.sources ?? [])
                    .filter(
                      (source) => typeof source?.href === 'string' && /^\/(?!\/)/.test(source.href),
                    )
                    .map((source) => (
                      <a className="source" key={source.href} href={source.href}>
                        {source.title} ↗
                      </a>
                    ))}
                  {message.text && (
                    <button
                      className="copy-reply icon-button"
                      aria-label="Copy response"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(message.text);
                          setCopy('Response copied.');
                        } catch {
                          setCopy('Copy unavailable.');
                        }
                      }}
                    >
                      <Copy size={14} />
                    </button>
                  )}
                </>
              )}
            </article>
          ))}
          {error && (
            <p className="error" role="alert">
              {error}
            </p>
          )}
        </div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void ask(query);
          }}
        >
          <label className="sr-only" htmlFor="assistant-input">
            Your question
          </label>
          <input
            id="assistant-input"
            ref={input}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Ask a question…"
            maxLength={500}
          />
          <button
            className="icon-button send"
            aria-label="Send question"
            disabled={busy || !query.trim()}
          >
            <ArrowUp size={19} />
          </button>
        </form>
        <p className="assistant-note" role="status">
          {copy || 'Avoid sharing private information.'}
        </p>
      </dialog>
    </>
  );
}
