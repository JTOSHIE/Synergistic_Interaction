'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { track } from '@vercel/analytics';
import { ArrowRight, Check, Copy, LockKeyhole, RotateCcw } from 'lucide-react';
import styles from './Readiness.module.css';

type Score = 1 | 2 | 3;
type Answer = { label: string; score: Score };
type Question = { title: string; options: Answer[] };

const questions: Question[] = [
  {
    title: 'How does your team use AI today?',
    options: [
      { label: 'We haven’t started yet', score: 1 },
      { label: 'A few people try it on their own', score: 2 },
      { label: 'We have tools, but use varies across the team', score: 2 },
      { label: 'AI is part of our regular work', score: 3 },
    ],
  },
  {
    title: 'Have you picked the tasks where AI could help?',
    options: [
      { label: 'We’re still looking for ideas', score: 1 },
      { label: 'We have a few tasks in mind', score: 2 },
      { label: 'We’ve agreed on priorities and how to measure success', score: 3 },
    ],
  },
  {
    title: 'Who checks AI-generated work before it’s used?',
    options: [
      { label: 'We haven’t used it for work yet', score: 1 },
      { label: 'Nobody is responsible for checking it', score: 1 },
      { label: 'It depends on who does the task', score: 2 },
      { label: 'A person always checks important work', score: 3 },
    ],
  },
  {
    title: 'Do people know which tools to use and how to use them?',
    options: [
      { label: 'We haven’t given any guidance', score: 1 },
      { label: 'A few people have worked it out themselves', score: 2 },
      { label: 'Most people know what to use for their role', score: 3 },
    ],
  },
  {
    title: 'Are there rules for using business or customer information with AI?',
    options: [
      { label: 'We haven’t set any rules', score: 1 },
      { label: 'We’ve talked about it informally', score: 2 },
      { label: 'Everyone has clear instructions', score: 3 },
    ],
  },
  {
    title: 'What would you most like to do next?',
    options: [
      { label: 'Find a good first task', score: 1 },
      { label: 'Help more of the team use our tools well', score: 2 },
      { label: 'Extend what’s working to other teams or tasks', score: 3 },
    ],
  },
];

function blankAnswers(): (number | null)[] {
  return questions.map(() => null);
}

// Preserve the six-question score bands. Data handling and human review
// take priority even if the other answers would suggest expanding use.
function makePlan(answers: (number | null)[]) {
  const scores = questions.map((question, index) => question.options[answers[index]!]!.score);
  const total = scores.reduce<number>((sum, score) => sum + score, 0);
  const needsReview = scores[2] !== 3;
  const needsDataRules = scores[4] !== 3;
  const needsControls = needsReview || needsDataRules;

  const stage = total <= 9
    ? {
        heading: 'Early days',
        summary: 'A small trial will help you see where AI is worth the effort. Start with a familiar task and a fictional example.',
      }
    : total <= 14
      ? {
          heading: 'Build a consistent approach',
          summary: 'A shared way of doing one common task will give people a useful example to follow and make the results easier to compare.',
        }
      : needsControls
        ? {
            heading: 'Strengthen your controls before scaling',
            summary: 'Your team has a base to build on. Take a moment to agree how people handle information and check the work before extending AI to more tasks.',
          }
        : {
            heading: 'Ready to scale',
            summary: 'You have some useful habits in place. Test a proven approach with one more team and check whether it works as well for them.',
          };

  const steps: string[] = [];
  if (needsDataRules) {
    steps.push('Write down which tools your team can use and what information must stay out of them. Use fictional examples until those rules are clear.');
  }
  if (needsReview) {
    steps.push('Choose who will check the work. Ask them to compare names, dates, figures and commitments with the original source before anyone relies on it.');
  }
  if (scores[1] !== 3 || scores[5] === 1 || scores[0] === 1) {
    steps.push('Pick one routine task, such as drafting a reply to a delivery enquiry. Time how long it takes today, including the final check.');
  }
  if (scores[3] !== 3 || scores[5] === 2 || scores[0] === 2) {
    steps.push('Run a short practice session using the same sample task. Save the best instructions and a checked example where everyone can find them.');
  }
  steps.push(
    'Ask a colleague to repeat the task using the agreed instructions. Record any details they needed to clarify or correct.',
    'Compare the total time and corrections with your current process. Include review time and the cost of any additional tools.',
    'Decide what to keep, change or stop. Give one person responsibility for updating the instructions as the work changes.',
  );
  return { ...stage, steps: steps.slice(0, 3) };
}

function Result({ answers, onReset }: { answers: (number | null)[]; onReset: () => void }) {
  const { heading, summary, steps } = makePlan(answers);
  const [copied, setCopied] = useState<'idle' | 'done' | 'error'>('idle');
  const title = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    title.current?.focus({ preventScroll: true });
    title.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
  }, []);

  async function copyPlan() {
    const list = steps.map((step, index) => (index + 1) + '. ' + step).join('\n');
    try {
      await navigator.clipboard.writeText([heading, summary, list].join('\n\n'));
      setCopied('done');
    } catch {
      setCopied('error');
    }
  }

  return (
    <section aria-labelledby="readiness-result" className={styles.result}>
      <p className={styles.eyebrow}>Your result</p>
      <h2 id="readiness-result" ref={title} tabIndex={-1}>{heading}</h2>
      <p className={styles.summary}>{summary}</p>
      <h3>Three steps to try</h3>
      <ol className={styles.steps}>
        {steps.map((step) => <li key={step}>{step}</li>)}
      </ol>
      <button type="button" onClick={copyPlan} className={styles.secondary}
        aria-label={copied === 'done' ? 'Plan copied' : 'Copy my plan'}>
        {copied === 'done' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
        <span aria-live="polite">{copied === 'done' ? 'Plan copied' : 'Copy my plan'}</span>
      </button>
      {copied === 'error' && <p role="alert" className={styles.note}>Please select the steps above and copy them manually.</p>}
      <p className={styles.note}>
        This is a starting point only. A formal security, privacy or compliance review requires separate assessment.
        The enquiry form won’t include your answers or result.
      </p>
      <div className={styles.actions}>
        <Link href="/contact?topic=readiness" className={styles.primary}>
          Discuss your next steps <ArrowRight size={18} aria-hidden="true" />
        </Link>
        <button type="button" onClick={onReset} className={styles.secondary}>
          <RotateCcw size={17} aria-hidden="true" /> Start again
        </button>
      </div>
    </section>
  );
}

export default function ReadinessCheck() {
  const [answers, setAnswers] = useState(blankAnswers);
  const [complete, setComplete] = useState(false);
  const firstQuestion = useRef<HTMLLegendElement>(null);
  const resetting = useRef(false);
  const answered = answers.filter((choice) => choice !== null).length;
  const ready = answered === questions.length;

  useEffect(() => {
    if (resetting.current && !complete) {
      resetting.current = false;
      firstQuestion.current?.focus({ preventScroll: true });
      firstQuestion.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
  }, [complete]);

  function reset() {
    resetting.current = true;
    setAnswers(blankAnswers());
    setComplete(false);
  }

  function finish(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    setComplete(true);
    track('readiness_complete');
  }

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={styles.eyebrow}>AI readiness check</p>
          <h1 className={styles.title}>Is your team <em>ready for AI?</em></h1>
          <p className={styles.lead}>
            Take two minutes to answer six questions. You’ll get three practical
            steps to try with your team.
          </p>
          <div className={styles.progress}>
            <p role="status">{complete ? 'Check complete' : answered + ' of ' + questions.length + ' answered'}</p>
            <div aria-hidden="true">
              {questions.map(({ title }, index) => (
                <span key={title} data-done={index < answered} />
              ))}
            </div>
          </div>
          <p className={styles.privacy}>
            <LockKeyhole size={17} aria-hidden="true" />
            <span>
              Your answers and result stay in this browser. We count completed
              checks without collecting your responses. <Link href="/privacy" target="_blank" rel="noopener">Privacy notice<span className="sr-only"> (opens in a new tab)</span></Link>
            </span>
          </p>
        </div>

        <div className={styles.panel}>
          {complete ? <Result answers={answers} onReset={reset} /> : (
            <form onSubmit={finish} method="post">
              {questions.map((question, index) => (
                <fieldset className={styles.group} key={question.title}>
                  <legend
                    id={'readiness-q' + (index + 1)}
                    ref={index === 0 ? firstQuestion : null}
                    tabIndex={-1}
                  >
                    <span className={styles.number}>0{index + 1}</span>
                    <span>{question.title}</span>
                  </legend>
                  <div className={styles.answers}>
                    {question.options.map(({ label }, choice) => (
                      <label key={label} data-selected={answers[index] === choice}>
                        <input
                          type="radio"
                          name={'q' + (index + 1)}
                          value={choice}
                          required
                          checked={answers[index] === choice}
                          onChange={() => setAnswers((previous) =>
                            previous.map((answer, i) => i === index ? choice : answer)
                          )}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                </fieldset>
              ))}
              <div className={styles.submit}>
                <button type="submit" disabled={!ready} className={styles.primary}>
                  See my result <ArrowRight size={18} aria-hidden="true" />
                </button>
                {!ready && <p>{questions.length - answered} {answered === questions.length - 1 ? 'question' : 'questions'} left</p>}
              </div>
              <noscript>Please enable JavaScript to complete the self-check.</noscript>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
