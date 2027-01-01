'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { useRef, useState } from 'react';
import { track } from '@vercel/analytics';
import { ArrowRight, Check, Copy, Eye, RefreshCcw } from 'lucide-react';
import { taskFor, tasks, type Task } from '@/lib/examples';
import s from '@/styles/examples.module.css';

export default function Examples() {
  const params = useSearchParams();
  const task = taskFor(params.get('task'));
  return <Exercise task={task}/>;
}

export function Exercise({ task }: { task: Task }) {
  return (
    <>
      <nav aria-label="Choose a task" className={s.choices}>
        {tasks.map((option, i) => (
          <Link key={option.id} href={'/examples?task='+option.id} scroll={false}
            aria-current={task.id === option.id ? 'page' : undefined}
            onClick={() => track('example_selected', {task: option.id})}>
            <span>0{i+1}</span>{option.name}
          </Link>
        ))}
      </nav>
      <section key={task.id} data-si-example={task.id} aria-label={task.label} className={s.exercise}>
        <h2 aria-live="polite">{task.question}</h2>
        <div className={s.pieces}>
          <div><p className={s.kicker}>Original / {task.context}</p>
            <p>{task.highlight} {task.note}</p>
          </div>
          <div><p className={s.kicker}>Sample AI draft / Unchecked</p><p>{task.draft}</p></div>
        </div>
        <Review task={task}/>
      </section>
      <aside className={s.cta}>
        <div><h2>Try it with Josh</h2>
          <p>Choose an everyday task and practise it together in a one-on-one session.</p></div>
        <Link className="si-action" href="/contact?topic=coaching">Ask about coaching <ArrowRight size={19} aria-hidden="true"/></Link>
      </aside>
    </>
  );
}

// Answers stay on the device. There is no form submission or score tracking.
const decisions = {
  inbox: [['Lock in a Monday start', 'Send the scope and wait for the order'], 1],
  quote: [['Quote desks and installation', 'Include cabling now'], 0],
  meeting: [['Allocate both tasks to Alex', 'Ask who will review the budget'], 1],
  pricing: [['Set the new cost to $9.60', 'Wait for the new carton price'], 1],
  schedule: [['Ask for a new time', 'Book 11 am straight away'], 0],
  review: [['Keep two pending approval', 'Plan for three reviews'], 0],
} as const;

function Review({ task }: { task: Task }) {
  const [shown, setShown] = useState(false);
  const [choice, setChoice] = useState<number>();
  const [options, correct] = decisions[task.id];
  const [copied, setCopied] = useState<'ready'|'success'|'manual'>('ready');
  const text = useRef<HTMLParagraphElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(task.instruction);
      setCopied('success');
    } catch {
      if (text.current) {
        const range = document.createRange();
        range.selectNodeContents(text.current);
        const selection = window.getSelection();
        selection?.removeAllRanges();
        selection?.addRange(range);
      }
      setCopied('manual');
    }
  }

  return (
    <>
      <fieldset className={s.decision}>
        <legend>What would you do?</legend>
        <div>{options.map((label,i) => <label key={label}>
          <input type="radio" name="decision" value={i} checked={choice===i} onChange={()=>setChoice(i)}/>
          {label}
        </label>)}</div>
        <p role="status">{choice === undefined ? '' :
          choice === correct ? 'That matches the original. Reveal the review to see how to put it into words.' :
          'The draft assumes something the original leaves open. Try the other option or read the review.'}</p>
      </fieldset>
      <button type="button" aria-expanded={shown} aria-controls="review" className="si-action"
        onClick={()=>{
          if (!shown) track('example_reviewed', {task: task.id});
          setCopied('ready');
          setShown(!shown);
        }}>
        {shown ? 'Hide the review' : 'Reveal the review'}
        {shown ? <RefreshCcw size={18} aria-hidden="true"/> : <Eye size={19} aria-hidden="true"/>}
      </button>
      <div id="review" hidden={!shown}>
        <div className={s.review}>
          <h3>What to check</h3><p>{task.check}</p>
          <h3>Revised draft</h3><p>{task.correction}</p>
          <h3>Before acting</h3><p>{task.action}</p>
        </div>
        <div className={s.prompt}>
          <h3>Take this instruction with you</h3>
          <p ref={text}>{task.instruction}</p>
          <button onClick={copy} type="button">
            {copied === 'success' ? <Check size={17} aria-hidden="true"/> : <Copy size={17} aria-hidden="true"/>}
            <span aria-live="polite">{copied === 'success' ? 'Instruction copied' : 'Copy instruction'}</span>
          </button>
          {copied === 'manual' && <p role="status">Use your device’s copy command on the selected text.</p>}
          <small>Practise with fictional information or material your business has approved for the tool.</small>
        </div>
      </div>
    </>
  );
}
