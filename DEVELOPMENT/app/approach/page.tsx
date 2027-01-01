import JsonLd from '@/components/JsonLd';
import { Close, Go, Intro, More, Steps } from '@/components/Practice';
import { pageMeta } from '@/lib/site';
import s from '@/styles/practices.module.css';

export const metadata = pageMeta(
  '/approach', 'How we introduce AI at work',
  'Learn how we select a task, test an AI workflow, protect information and measure results with the people who do the work.',
);

const questions: [string, string][] = [
  ['How do you choose a tool?', 'We start with the software and licences you already have. We can compare ChatGPT, Claude, Microsoft Copilot or Google Gemini on the same sample task. We look at output quality, cost, permissions and the time it takes your team to check the result.'],
  ['What information do you need?', 'A description of the task is enough for the first conversation. We can use fictional material during testing. Before using business data we agree on the authorised sources, who can access them, provider settings, retention and any restrictions your organisation needs to apply.'],
  ['Do we need to connect our email or calendar?', 'No. You can practise with a short example. If a connection would help, we review the available permissions with your administrator and agree which actions need approval. Your usual systems remain the official record.'],
  ['What happens if the result is wrong?', 'The reviewer holds the draft and checks it against the original. We record the error, change the instructions or process and run the example again. Where the risk or review effort is too high, we recommend keeping that step manual.'],
  ['How do you price the work?', 'We agree on the scope, deliverables and fees before starting. We separate any software costs from our work so you can weigh up an individual session, a team workshop or a longer implementation.'],
];

export default function Approach() {
  return (
    <div className={s.page}>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'FAQPage',
        mainEntity: questions.map(([name, text]) => ({
          '@type': 'Question', name, acceptedAnswer: { '@type': 'Answer', text },
        })),
      }}/>
      <Intro scene="approach" tag="Our approach" title="Follow one task" accent="from start to finish."
        action={{ href: '/readiness', label: 'Check your AI readiness' }}>
        We sit with the person doing the work, follow it through to approval and test one change. Then we check whether it saved time once review and corrections are included.
      </Intro>

      <section className={s.split}>
        <div>
          <span className={s.tag}>A worked example</span>
          <h2>From site notes to a customer quote</h2>
          <p>A trades business wants to send quotes sooner. The estimator spends most of the morning chasing missing details. Here is how we would test a better process.</p>
          <Go href="/examples?task=quote" label="Try the quote example"/>
        </div>
        <Steps items={[
          ['01', 'Find the delay', 'Trace an enquiry from first call to issued quote. Record preparation time, review time and how often the estimator needs to call back.'],
          ['02', 'Agree on the boundaries', 'Choose an approved example. AI can organise the scope and flag missing dimensions. The estimator sets prices and approves the terms.'],
          ['03', 'Test a difficult case', 'Use a sample with conflicting measurements. Check that the draft shows the conflict and asks for clarification before anyone prices the job.'],
          ['04', 'Hand it to the team', 'Give the office team a template and the estimator a checklist. Have each person run the process without our help.'],
          ['05', 'Compare the results', 'Review turnaround, corrections and repeat calls against the original process. Expand the trial only if the change is worth keeping.'],
        ]}/>
      </section>

      <section className={s.split}>
        <div>
          <span className={s.tag}>Practical questions</span>
          <h2>Before we begin</h2>
        </div>
        <div>
          {questions.map(([title, answer], i) => (
            <More key={title} title={title} open={!i}><p>{answer}</p></More>
          ))}
        </div>
      </section>

      <Close title="Where does your work slow down?" href="/contact?topic=workflows" label="Discuss a workflow">
        A task name, the system you use and a description of the delay are enough to start.
      </Close>
    </div>
  );
}
