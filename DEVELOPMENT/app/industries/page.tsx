import { Close, Go, Intro, More } from '@/components/Practice';
import { pageMeta } from '@/lib/site';
import s from '@/styles/practices.module.css';

export const metadata = pageMeta(
  '/industries', 'AI examples by industry',
  'Find a practical first AI exercise for retail, trades, professional services, manufacturing, community organisations and more. See who checks the work.',
);

const examples = [
  {
    sector: 'Retail and wholesale', task: 'Prepare for a supplier price change',
    body: 'Compare two sample price lists by product code. Separate changed prices from new lines, discontinued items and differences in pack size.',
    review: 'The buyer checks unit conversions, dates and trading terms before updating the product system.',
    action: { href: '/category-management', label: 'Explore category management' },
  },
  {
    sector: 'Builders and trades', task: 'Draft a quote from site notes',
    body: 'Turn sample measurements, product choices and customer requests into a scope of work. Collect missing dimensions and unconfirmed materials in a separate list.',
    review: 'The estimator verifies quantities, labour, exclusions and price before the customer sees a quote.',
    action: { href: '/examples?task=quote', label: 'Explore quoting' },
  },
  {
    sector: 'Accounting and bookkeeping', task: 'Prepare a month-end request',
    body: 'Compare a fictional document register with a checklist of expected items. Draft a short request that names only the outstanding records and periods.',
    review: 'The account manager checks the latest receipts and client file before approving the message.',
    action: { href: '/examples?task=inbox', label: 'Explore inbox management' },
  },
  {
    sector: 'Manufacturing and logistics', task: 'Prepare a shift handover',
    body: 'Group sample shift notes by work order. Flag delayed deliveries, unresolved maintenance items and changes to planned production.',
    review: 'The supervisor confirms each issue against the production record and keeps operational decisions with the responsible staff.',
    action: { href: '/examples?task=meeting', label: 'Explore action lists' },
  },
  {
    sector: 'Professional and legal services', task: 'Compare versions of a document',
    body: 'Use fictional terms to identify edited wording, dates and obligations. Ask for a source reference beside each proposed change and a separate list of uncertainties.',
    review: 'The responsible professional checks both originals and decides the significance of each change before any advice is given.',
    action: { href: '/examples?task=review', label: 'Explore document review' },
  },
  {
    sector: 'Health and allied health', task: 'Update reception information',
    body: 'Use public opening hours and practice information to draft a plain English reception guide for new staff. Keep patient details and clinical advice outside the exercise.',
    review: 'The practice manager checks contact details, opening times and the escalation process against approved material.',
    action: { href: '/training', label: 'Explore role-based training' },
  },
  {
    sector: 'Government and community organisations', task: 'Organise a grant application',
    body: 'Turn published funding criteria into a checklist of evidence, attachments, due dates and responsible staff. Mark any requirement that needs clarification.',
    review: 'The project lead checks the latest guidelines and confirms every submission requirement with the authorised signatory.',
    action: { href: '/examples?task=schedule', label: 'Explore scheduling' },
  },
];

export default function Industries() {
  return (
    <div className={s.page}>
      <Intro scene="industries" tag="Industries" title="What does AI look like" accent="in your business?"
        action={{ href: '#sectors', label: 'Find a starting task' }}>
        A buyer checks a pack size. An estimator checks a measurement. The details that matter in your industry shape the way we set up and teach each task.
      </Intro>

      <section className={s.split} id="sectors">
        <div>
          <span className={s.tag}>Sample exercises</span>
          <h2>Choose an industry</h2>
          <p>See a first exercise for each industry and who would check the result. You can try these ideas with fictional records before using any business information.</p>
          <Go href="/examples" label="Try interactive examples"/>
        </div>
        <div>
          {examples.map(({ sector, task, body, review, action }, i) => (
            <More key={sector} title={sector} summary={task} open={!i}>
              <p>{body}</p>
              <p><strong>Review</strong> {review}</p>
              <Go {...action}/>
            </More>
          ))}
        </div>
      </section>
      <Close title="Work in a different field?" href="/contact?topic=general" label="Describe your work">
        Tell us about one task that takes longer than it should. We can design an exercise around the way your team works.
      </Close>
    </div>
  );
}
