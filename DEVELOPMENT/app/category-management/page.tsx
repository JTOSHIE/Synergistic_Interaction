import JsonLd from '@/components/JsonLd';
import { Close, Go, Intro, Sampler, Steps } from '@/components/Practice';
import { BASE_URL, pageMeta } from '@/lib/site';
import s from '@/styles/practices.module.css';

const description = 'Category management consulting for retailers and suppliers. Plan ranges, pricing and shelf space, prepare negotiations and test changes in store.';

export const metadata = pageMeta('/category-management', 'Category management for retailers and suppliers', description);

export default function CategoryManagement() {
  return (
    <div className={s.page}>
      <JsonLd data={{
        '@context': 'https://schema.org', '@type': 'Service',
        name: 'Category management', serviceType: 'Category management consulting',
        url: BASE_URL + '/category-management', areaServed: 'Australia', description,
        provider: { '@type': 'Organization', name: 'Synergistic Interaction Pty Ltd', url: BASE_URL },
      }}/>
      <Intro scene="category" tag="Category management" title="What earns a place" accent="on the shelf?"
        action={{ href: '/contact?topic=category', label: 'Discuss a range review' }}>
        We help retailers and suppliers decide which products to carry, how to price them and where they fit. The work runs from the first sales report to a layout your store team can put into practice.
      </Intro>

      <Sampler title="Explore a range review" options={[
        {
          name: 'Retailer',
          title: 'Does this range need another line?',
          body: 'Map products by customer need and price tier. Look for duplicated choices, gaps in the range and items that sell slowly because they are often out of stock.',
          check: 'Compare margin dollars and units per store per week. Separate regular trading from promotional periods before making a call.',
          action: { href: '/examples?task=pricing', label: 'Explore a pricing example' },
        },
        {
          name: 'Supplier',
          title: 'What would a new product add?',
          body: 'Build a buyer presentation around the gap in the existing range, the shelf space needed and the expected effect on neighbouring products.',
          check: 'Test the commercial terms against freight, rebates and promotional funding. Show which sales may simply shift from another line.',
          action: { href: '/contact?topic=category', label: 'Prepare for a buyer meeting' },
        },
        {
          name: 'Store team',
          title: 'Will the plan fit the fixture?',
          body: 'Translate the proposed range into a planogram, a visual guide showing each product’s position and the number of packs facing shoppers.',
          check: 'Measure the bay and packs, check shelf heights and run a replenishment test. Photograph exceptions and update the instructions before rollout.',
          action: { href: '/contact?topic=category', label: 'Plan an in-store trial' },
        },
      ]}/>

      <section className={s.split}>
        <div>
          <span className={s.tag}>From analysis to rollout</span>
          <h2>What we deliver</h2>
          <p>Choose a single piece of work or bring us in for the full review. Josh draws on more than 25 years in category management and retail technology.</p>
          <p>Where useful, AI can flag changes in supplier files and draft a summary. We verify the figures against your data before making a recommendation. Your buyer decides what goes on the shelf.</p>
          <Go href="/about" label="Meet Josh"/>
        </div>
        <Steps items={[
          ['01', 'A range recommendation', 'A line-by-line view of what to retain, trial or remove, with the assumptions, gaps and commercial case for each change.'],
          ['02', 'A negotiation brief', 'A comparison of prices, margins, supplier terms and trading scenarios, with open questions for the buyer or account manager.'],
          ['03', 'A store trial pack', 'A dimensioned shelf layout, stock requirements, changeover instructions and a checklist for the person running the trial.'],
          ['04', 'A performance review', 'Weekly or monthly comparisons of sell-through, availability and margin against an agreed baseline, with a recommendation to adjust, expand or stop.'],
        ]}/>
      </section>
      <Close title="Start with a single category" href="/contact?topic=category" label="Talk to Josh">
        Tell us the kind of product, your role in the review and the decision date. We can agree on the scope before you share commercial data.
      </Close>
    </div>
  );
}
