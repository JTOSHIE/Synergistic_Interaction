'use client';

import { Suspense, useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { track } from '@vercel/analytics';
import { ArrowRight, Check, ChevronDown, LockKeyhole } from 'lucide-react';
import styles from './Contact.module.css';

type Status = 'idle' | 'sending' | 'sent' | 'error';

const topics = [
  { key: 'general', label: 'General enquiry' },
  { key: 'coaching', label: 'One-on-one AI coaching' },
  { key: 'workshops', label: 'Team workshops' },
  { key: 'workflows', label: 'Workflow design' },
  { key: 'advisory', label: 'Business advisory' },
  { key: 'category', label: 'Category management' },
  { key: 'readiness', label: 'AI readiness' },
] as const;

// Both URL values and submitted values are restricted to these public topics.
function getTopic(key: FormDataEntryValue | null) {
  return topics.find((topic) => topic.key === key) ?? topics[0];
}

function topicPrefix(label: string) {
  return label + '\n\n';
}

// Keep enough space for any topic so changing it never truncates a written message.
const maxMessageLength = 4000 - Math.max(...topics.map(({ label }) => topicPrefix(label).length));

function TopicSelect({ initial = 'general' }: { initial?: string }) {
  return (
    <div className={styles.selector}>
      <select id="cf-topic" name="topic" defaultValue={initial} key={initial}>
        {topics.map(({ key, label }) => <option key={key} value={key}>{label}</option>)}
      </select>
      <ChevronDown size={18} aria-hidden="true" />
    </div>
  );
}

function TopicFromURL() {
  const values = useSearchParams().getAll('topic');
  return <TopicSelect initial={getTopic(values.length === 1 ? values[0]! : null).key} />;
}

export default function ContactForm() {
  const [status, setStatus] = useState<Status>('idle');
  const [reference, setReference] = useState('');
  const [feedback, setFeedback] = useState('');
  const [length, setLength] = useState(0);
  const started = useRef(false);
  const confirmation = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (status === 'sent') {
      confirmation.current?.focus({ preventScroll: true });
      confirmation.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
    }
  }, [status]);

  function markStarted() {
    if (started.current) return;
    started.current = true;
    track('enquiry_started');
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'sending') return;

    const data = new FormData(event.currentTarget);
    const topic = getTopic(data.get('topic'));
    const name = String(data.get('name') ?? '').trim();
    const message = String(data.get('message') ?? '').trim();
    // The API strips angle brackets. A prefix alone must never count as a message.
    const missingName = !name.replace(/[<>]/g, '').trim();
    if (missingName || !message.replace(/[<>]/g, '').trim()) {
      setStatus('error');
      setFeedback(missingName ? 'Please add your name.' : 'Please add a short message.');
      event.currentTarget.querySelector<HTMLElement>(missingName ? '#cf-name' : '#cf-message')?.focus();
      return;
    }

    markStarted();
    setStatus('sending');
    setFeedback('');
    const fallback = 'We couldn’t confirm delivery. Please email Josh directly.';
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email: data.get('email'),
          organisation: data.get('organisation'),
          phone: data.get('phone'),
          message: topicPrefix(topic.label) + message.slice(0, maxMessageLength),
          website: data.get('website'),
        }),
      });
      const result = (await response.json()) as { ok?: boolean; message?: string; reference?: string };
      if (!response.ok || !result.ok) {
        setStatus('error');
        setFeedback(result.message || fallback);
        return;
      }
      setReference(result.reference ?? '');
    } catch {
      setStatus('error');
      setFeedback(fallback);
      return;
    }
    setStatus('sent');
    track('enquiry_accepted');
  }

  if (status === 'sent') {
    return (
      <div className={styles.success} role="status">
        <Check aria-hidden="true" size={32} />
        <h2 id="cf-success" ref={confirmation} tabIndex={-1}>Thanks for getting in touch.</h2>
        <p>Your enquiry has been submitted. We’ll reply within one business day.</p>
        {reference && <p>Your reference is <strong>{reference}</strong>.</p>}
        <Link href="/">Back to home <ArrowRight size={17} aria-hidden="true" /></Link>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={handleSubmit} onChange={markStarted} className={styles.form}>
      <h2>Send an enquiry</h2>
      <fieldset disabled={status === 'sending'} className={styles.fields}>
        <div className={styles.row}>
          <div>
            <label htmlFor="cf-name">Name</label>
            <input id="cf-name" name="name" maxLength={120} type="text" required autoComplete="name" />
          </div>
          <div>
            <label htmlFor="cf-email">Email</label>
            <input
              id="cf-email" name="email" type="email" required maxLength={200}
              autoComplete="email" pattern=".+@.+[.].+" title="Use an email address such as name@example.com.au"
            />
          </div>
        </div>

        <div className={styles.row}>
          <div>
            <label htmlFor="cf-organisation">Organisation <span>(optional)</span></label>
            <input id="cf-organisation" name="organisation" type="text" maxLength={200} autoComplete="organization" />
          </div>
          <div>
            <label htmlFor="cf-phone">Phone <span>(optional)</span></label>
            <input id="cf-phone" name="phone" type="tel" maxLength={60} autoComplete="tel" />
          </div>
        </div>

        <div>
          <label htmlFor="cf-topic">What would you like to discuss?</label>
          <Suspense fallback={<TopicSelect />}>
            <TopicFromURL />
          </Suspense>
        </div>

        <div>
          <label htmlFor="cf-message">Message</label>
          <textarea
            id="cf-message" name="message" maxLength={maxMessageLength} required rows={4}
            aria-describedby="cf-privacy cf-count"
            onChange={(event) => setLength(event.currentTarget.value.length)}
            placeholder="A sentence or two about the task you have in mind"
          />
          <span id="cf-count" className={styles.counter}>
            {length > maxMessageLength - 200 && (maxMessageLength - length) + ' characters remaining'}
          </span>
        </div>

        <div hidden aria-hidden="true">
          <label htmlFor="cf-website">Website</label>
          <input id="cf-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
        </div>

        <p id="cf-privacy" className={styles.privacy}>
          <LockKeyhole aria-hidden="true" size={16} />
          <span>
            Please leave out confidential or sensitive information. We’ll use your details to respond
            to your enquiry. <Link href="/privacy" target="_blank" rel="noopener">Privacy notice<span className="sr-only"> (opens in a new tab)</span></Link>
          </span>
        </p>
        {status === 'error' && (
          <div className={styles.error} role="alert">
            {feedback}{' '}
            <a href="mailto:jt@synergisticinteraction.com.au">Email Josh</a>
          </div>
        )}
        <button type="submit" className={styles.send} disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Send message'}
          <ArrowRight aria-hidden="true" size={18} />
        </button>
      </fieldset>
      <noscript>Please call or email Josh directly if JavaScript is disabled.</noscript>
    </form>
  );
}
