'use client';
import { useRef, type ComponentProps } from 'react';
import { useState } from 'react';
export function CodeBlock(props: ComponentProps<'pre'>) {
  const pre = useRef<HTMLPreElement>(null);
  const [status, setStatus] = useState('Copy code');
  return (
    <div className="code-block">
      <button
        className="chip"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(pre.current?.textContent ?? '');
            setStatus('Copied');
          } catch {
            setStatus('Copy unavailable');
          }
        }}
      >
        {status}
      </button>
      <pre tabIndex={0} {...props} ref={pre} />
    </div>
  );
}
