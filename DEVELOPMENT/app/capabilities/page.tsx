import { Close, Go, Intro, More, Sampler } from '@/components/Practice';
import { pageMeta } from '@/lib/site';
import s from '@/styles/practices.module.css';

export const metadata = pageMeta(
  '/capabilities', 'AI consulting, training and workflow design',
  'Explore AI readiness assessments, coaching, document review, knowledge systems and practical workflow improvements for small and medium businesses.',
);

export default function Capabilities() {
  return (
    <div className={s.page}>
      <Intro scene="capabilities" tag="Business services" title="Where could AI" accent="help your team?"
        action={{ href: '/readiness', label: 'Check your AI readiness' }}>
        A shared inbox, a weekly report or a slow quoting process can be a good place to begin. We help you choose the work, set up your tools and teach staff how to check the result.
      </Intro>

      <Sampler title="Choose a starting point" options={[
        {
          name: 'Planning',
          title: 'Decide where to invest first',
          body: 'We review the software you pay for, speak to the people doing the work and rank a shortlist of tasks by effort, benefit and risk.',
          check: 'Can you name a person to run the trial, an approved source to use and a way to measure the result?',
          action: { href: '/contact?topic=readiness', label: 'Discuss an assessment' },
        },
        {
          name: 'Training',
          title: 'Give staff a repeatable method',
          body: 'Individual coaching and small workshops turn an everyday task into a practical exercise. Staff prepare a draft, find a mistake and correct it against a source.',
          check: 'Can a colleague repeat the exercise on a new example and explain when to stop for help?',
          action: { href: '/training', label: 'Explore training options' },
        },
        {
          name: 'Setup',
          title: 'Build a workflow the team can own',
          body: 'We configure instructions, source materials and templates in an approved workspace, then work through handovers and exceptions with your team.',
          check: 'Who updates the source documents, resolves exceptions and approves a finished piece of work?',
          action: { href: '/approach', label: 'See our implementation process' },
        },
      ]}/>

      <section className={s.split}>
        <div>
          <span className={s.tag}>What we can build</span>
          <h2>Useful work to take away</h2>
          <p>Each project has an agreed output. Explore the examples to see how a specific business problem shapes what we deliver.</p>
          <Go href="/industries" label="Find your industry"/>
        </div>
        <div>
          <More title="Shared AI workspaces" summary="Keep the team working from the same sources." open>
            <p>A sales team answers product questions from different catalogues. We set up a reference folder, identify the current product list and add instructions for handling missing specifications. A named owner maintains the source files.</p>
            <Go href="/training" label="Learn to manage a workspace"/>
          </More>
          <More title="Reports and correspondence" summary="Give recurring documents a consistent structure.">
            <p>A manager needs a weekly update across several projects. We build a template with sections for decisions, owners, deadlines and unresolved issues. Each item links back to the meeting notes for checking.</p>
            <Go href="/examples?task=meeting" label="Explore meeting notes"/>
          </More>
          <More title="Document review and research" summary="Trace findings to the original record.">
            <p>A buyer needs to compare supplier proposals. We design a comparison table that records the quoted wording, source, date and outstanding questions. A reviewer verifies each term before negotiations.</p>
            <Go href="/examples?task=review" label="Explore document review"/>
          </More>
          <More title="Workflow design and automation" summary="Pass work between systems with a review step.">
            <p>An office team receives bookings through a shared mailbox. We map how requests could become draft entries, flag incomplete information and route exceptions to a staff member. We check available permissions before connecting systems.</p>
            <Go href="/examples?task=inbox" label="Explore the inbox example"/>
          </More>
          <More title="Retail category management" summary="Plan product ranges, shelf space and pricing.">
            <p>We support retailers and suppliers with range decisions, store trials and negotiation preparation. The work can start with a single category or a supplier review.</p>
            <Go href="/category-management" label="Explore category management"/>
          </More>
        </div>
      </section>

      <Close title="Have a particular job in mind?" href="/contact?topic=general" label="Talk to Josh">
        Tell us what the finished work needs to look like and where your team gets stuck.
      </Close>
    </div>
  );
}
