// On-site AI assistant widget. Client component, mounted site-wide in the root
// layout. Calls the server route at /api/chat, which holds the Anthropic key.
// Conversation lives in React state for the session only, nothing is stored.
'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { MessageCircle, X, Send, ArrowRight } from 'lucide-react';
import { useReducedMotion } from '@/components/motion/useReducedMotion';

interface Message {
  role: 'user' | 'assistant';
  content: string;
}

const GREETING =
  'Which task takes up too much of your week? I can suggest a worked example or explain how Josh helps a team get started.';

const STARTERS = [
  'Help me pick a first task',
  'How does one-on-one coaching work?',
  'Can you help a business like mine?',
];

function TypingDots({ reduced }: { reduced: boolean }) {
  if (reduced) {
    return <span className="text-si-white-muted text-sm">Typing</span>;
  }
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      <span className="h-1.5 w-1.5 rounded-full bg-si-white-muted animate-bounce [animation-delay:-0.3s]" />
      <span className="h-1.5 w-1.5 rounded-full bg-si-white-muted animate-bounce [animation-delay:-0.15s]" />
      <span className="h-1.5 w-1.5 rounded-full bg-si-white-muted animate-bounce" />
    </span>
  );
}

export default function ChatWidget() {
  const reduced = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: GREETING }]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [waiting, setWaiting] = useState(false);

  const triggerRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const wasOpen = useRef(false);
  const endRef = useRef<HTMLDivElement>(null);

  // Move focus into the panel on open, and back to the trigger on close.
  useEffect(() => {
    if (open) {
      inputRef.current?.focus({ preventScroll: true });
    } else if (wasOpen.current) {
      triggerRef.current?.focus();
    }
    wasOpen.current = open;
  }, [open]);

  // Keep the message list scrolled to the latest content.
  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, open, waiting]);

  // Close on Escape while open.
  useEffect(() => {
    if (!open) return;
    const panel = document.getElementById('si-assistant-panel');
    function onKey(e: KeyboardEvent) {
      if (panel && e.key === 'Tab') {
        const controls = panel.querySelectorAll<HTMLElement>('a[href], button:not(:disabled), input:not(:disabled)');
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (first && last) {
          if (e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))) {
            e.preventDefault();
            last.focus();
          } else if (!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))) {
            e.preventDefault();
            first.focus();
          }
        }
      }
      if (e.key === 'Escape') setOpen(false);
    }
    const behind = document.querySelectorAll<HTMLElement>('body > header, body > main, body > footer, body > .si-skip');
    behind.forEach(el => { el.inert = true; });
    window.addEventListener('keydown', onKey);
    return () => {
      behind.forEach(el => { el.inert = false; });
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  async function send(text: string) {
    const trimmed = text.trim().slice(0, 4000);
    if (!trimmed || isStreaming) return;

    const nextMessages: Message[] = [...messages, { role: 'user', content: trimmed }];
    setMessages(nextMessages);
    setInput('');
    setIsStreaming(true);
    setWaiting(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        // Share just the identifier of the public example on screen. Never
        // include the URL, selected answer, readiness score or other form fields.
        body: JSON.stringify({
          messages: nextMessages.slice(-10),
          example: document.querySelector<HTMLElement>('[data-si-example]')?.dataset.siExample,
        }),
      });

      const contentType = res.headers.get('Content-Type') ?? '';

      if (contentType.includes('application/json')) {
        const data = (await res.json()) as { message?: string };
        setWaiting(false);
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            content:
              data.message?.trim() ||
              'Sorry, something went wrong. Please try again, or contact us via the contact page.',
          },
        ]);
        return;
      }

      // Avoid echoing gateway error pages. A successful stream may still be empty.
      if (!res.ok || !res.body || !contentType.includes('text/plain')) {
        throw new Error('Unexpected assistant response');
      }
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let started = false;
      for (;;) {
        const { done, value } = await reader.read();
        const chunk = decoder.decode(value, { stream: !done });
        if (chunk && (started || chunk.trim())) {
          if (!started) {
            setWaiting(false);
            started = true;
          }
          setMessages(prev => {
            const last = prev[prev.length - 1];
            if (last?.role === 'assistant') {
              return [...prev.slice(0, -1), { ...last, content: last.content + chunk }];
            }
            return [...prev, { role: 'assistant', content: chunk }];
          });
        }
        if (done) break;
      }
      if (!started) throw new Error('Empty assistant response');
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          content:
            'Sorry, I could not reach the assistant just now. Please try again shortly, or discuss your requirements via the contact page.',
        },
      ]);
    } finally {
      setWaiting(false);
      setIsStreaming(false);
    }
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    void send(input);
  }

  const showStarters = messages.length === 1 && !isStreaming;

  return (
    <>
      {/* Launcher */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        hidden={open}
        aria-controls={open ? 'si-assistant-panel' : undefined} data-chat-launcher="true"
        aria-label={open ? 'Close the assistant' : 'Open the assistant'}
        className={`fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-si-teal text-si-bg shadow-lg shadow-black/30 hover:bg-si-teal-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal focus-visible:ring-offset-2 focus-visible:ring-offset-si-bg ${
          reduced ? '' : 'transition-colors'
        }`}
      >
        {open ? (
          <X className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        ) : (
          <MessageCircle className="h-6 w-6" strokeWidth={2} aria-hidden="true" />
        )}
      </button>

      {open && <div aria-hidden="true" className="si-backdrop" onClick={() => setOpen(false)} />}
      {/* Panel */}
      {open && (
        <div
          id="si-assistant-panel"
          aria-modal="true"
          role="dialog"
          aria-label="Synergistic Interaction assistant"
          className={`fixed z-50 flex flex-col border border-white/10 bg-si-bg-secondary shadow-2xl shadow-black/40 inset-0 h-[100dvh] rounded-none sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[600px] sm:max-h-[calc(100dvh-3rem)] sm:w-[400px] sm:rounded-2xl ${
            reduced ? '' : 'animate-fade-in'
          }`}
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-white/10 p-4">
            <div>
              <p className="text-si-white font-semibold">Ask Synergistic Interaction</p>
              <p className="text-si-white-muted text-xs leading-relaxed mt-0.5">
                AI-generated answers. Messages go to Anthropic. Do not share confidential information.
              </p>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close the assistant"
              className="shrink-0 rounded-lg p-1.5 text-si-white-muted hover:text-si-white hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal"
            >
              <X className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </div>

          {/* Messages */}
          <div
            className="min-h-0 flex-1 overflow-y-auto p-4 space-y-3"
            role="log"
            aria-live="polite"
            aria-label="Conversation"
          >
            {messages.map((m, i) => (
              <div
                key={i}
                className={m.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
              >
                <div
                  className={`max-w-[85%] break-words whitespace-pre-wrap rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    m.role === 'user'
                      ? 'bg-si-teal text-si-bg'
                      : 'bg-white/5 border border-white/10 text-si-white'
                  }`}
                >
                  {m.role === 'assistant' ? m.content.replace(/\*\*([^*\n]+)\*\*/g, '$1') : m.content}
                </div>
              </div>
            ))}

            {waiting && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-white/10 bg-white/5 px-3.5 py-2.5">
                  <TypingDots reduced={reduced} />
                </div>
              </div>
            )}

            {showStarters && (
              <div className="flex flex-wrap gap-2 pt-1">
                {STARTERS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => void send(s)}
                    className="rounded-full border border-si-teal/30 bg-si-teal/10 px-3 py-1.5 text-xs text-si-teal hover:bg-si-teal/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={endRef} />
          </div>

          {/* Discuss your requirements */}
          <div className="px-4 pb-2 flex gap-5 flex-wrap">
            <Link href="/examples" onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 text-si-teal hover:text-si-teal-light text-sm font-medium rounded">
              Try an example <ArrowRight className="h-4 w-4" aria-hidden="true"/>
            </Link>
            <Link
              href="/contact"
              onClick={() => setOpen(false)}
              className="inline-flex items-center gap-1.5 text-si-teal hover:text-si-teal-light text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal rounded"
            >
              Talk to Josh
              <ArrowRight className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </Link>
          </div>

          <p className="px-4 pb-2 text-xs text-si-white-muted"><Link href="/privacy" onClick={() => setOpen(false)}>Privacy and information handling</Link></p>
          {/* Input */}
          <form onSubmit={onSubmit} className="flex items-center gap-2 border-t border-white/10 p-3">
            <label htmlFor="si-assistant-input" className="sr-only">
              Type your message
            </label>
            <input
              id="si-assistant-input"
              ref={inputRef}
              type="text"
              value={input}
              maxLength={4000}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your message"
              autoComplete="off"
              className="min-w-0 flex-1 rounded-xl border border-white/10 bg-white/5 px-3.5 py-2.5 text-sm text-si-white placeholder:text-si-white-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal"
            />
            <button
              type="submit"
              disabled={isStreaming || !input.trim()}
              aria-label="Send message"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-si-teal text-si-bg hover:bg-si-teal-light disabled:opacity-40 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal focus-visible:ring-offset-2 focus-visible:ring-offset-si-bg"
            >
              <Send className="h-4 w-4" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
