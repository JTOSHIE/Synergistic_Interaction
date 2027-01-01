import { Close, Go, Intro, More, Sampler, Steps } from '@/components/Practice';
import { pageMeta } from '@/lib/site';
import s from '@/styles/practices.module.css';

export const metadata = pageMeta(
  '/training',
  'Practical AI training and one-to-one coaching',
  'Explore one-hour AI coaching and short team workshops for Australian small and medium businesses. See sample exercises for owners, administration and sales.',
);

export default function Training() {
  return (
    <div className={s.page}>
      <Intro scene="training" tag="AI training" title="One hour on" accent="your own work."
        action={{ href: '/contact?topic=coaching', label: 'Discuss a coaching session' }}>
        Sit down with Josh to work through a task you do every week. Leave with an example you can repeat, a set of instructions and a simple way to check the result.
      </Intro>

      <Sampler title="Choose a role to see an exercise" options={[
        {
          name: 'Owner',
          title: 'Turn a full diary into a morning brief',
          body: 'Take a sample diary and three requests. Build a morning brief that separates fixed appointments from decisions and work you can delegate.',
          check: 'Compare the plan with the original invitations. Keep tentative times separate and decide which commitments can move.',
          action: { href: '/examples?task=schedule', label: 'Try the scheduling example' },
        },
        {
          name: 'Admin',
          title: 'Sort a shared inbox into actions',
          body: 'Work through a sample email thread. Identify the latest request, assign a possible owner and draft a short reply in the team’s usual tone.',
          check: 'Find the latest message from the customer. Look for changed instructions, missed attachments and any dates you cannot promise.',
          action: { href: '/examples?task=inbox', label: 'Try the inbox example' },
        },
        {
          name: 'Sales',
          title: 'Turn an enquiry into a draft quote',
          body: 'Use a sample brief and an approved price list to draft the scope, assumptions and questions for the customer.',
          check: 'Verify quantities, unit prices and exclusions. Leave missing costs blank for the estimator to confirm before the quote goes out.',
          action: { href: '/examples?task=quote', label: 'Try the quoting example' },
        },
      ]}/>

      <section className={s.split}>
        <div>
          <span className={s.tag}>One-to-one coaching</span>
          <h2>Inside the first hour</h2>
          <p>Before we meet, tell us your role, the tools you use, one repetitive task and who checks it. We can practise with a fictional example. Leave customer and staff details out of your enquiry.</p>
          <Go href="/approach" label="How we handle information"/>
        </div>
        <Steps items={[
          ['10 min', 'Choose the task', 'Describe a good result, the source material and what needs your judgement.'],
          ['15 min', 'Set up a workspace', 'Use your approved tool to organise an example, a reusable instruction and the format you want back.'],
          ['20 min', 'Run it yourself', 'Try a second example with a missing detail. Adjust the instructions until the draft flags the gap.'],
          ['15 min', 'Check and save', 'Verify the result against the source, save a short checklist and decide where you will try it next.'],
        ]}/>
      </section>

      <section className={s.split}>
        <div>
          <span className={s.tag}>Team workshops</span>
          <h2>Build the next session around your team</h2>
          <p>Book a focused session of three or four hours. Leave time between visits for staff to use the material and bring back questions.</p>
        </div>
        <div>
          <More title="Projects and shared instructions" open>
            <p>Set up a sample project in an approved tool such as ChatGPT or Claude. Agree on source files, naming, access and writing style. Each participant tests the instructions on a different brief.</p>
            <strong>Takeaway</strong> A project template and setup checklist.
          </More>
          <More title="Email, calendars and meetings">
            <p>Compare manual examples with an approved connection where available. Check account permissions, draft a meeting brief and turn notes into an action register.</p>
            <strong>Takeaway</strong> A repeatable weekly planning routine with review points before anything gets sent or booked.
          </More>
          <More title="Document review and handover">
            <p>Compare two versions of a document. Trace changes to their source, record unresolved items and practise passing the result to a colleague for review.</p>
            <strong>Takeaway</strong> A reusable comparison table and sign-off process.
          </More>
        </div>
      </section>

      <Close title="Who should go first?" href="/contact?topic=workshops" label="Plan team training">
        Tell us which roles share a task. We can combine private sessions with a workshop for the people who handle the handover.
      </Close>
    </div>
  );
}
