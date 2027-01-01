import { Close, Go, Intro, Steps } from '@/components/Practice';
import { pageMeta } from '@/lib/site';
import s from '@/styles/practices.module.css';

export const metadata = pageMeta(
  '/about', 'About Joshua Thompson and Synergistic Interaction',
  'Meet Joshua Thompson, Principal and Director of Synergistic Interaction. Learn how his background in retail technology shapes the way he helps businesses use AI.',
);

export default function About() {
  return (
    <div className={s.page}>
      <Intro scene="about" tag="About Synergistic Interaction" title="Meet" accent="Joshua Thompson."
        action={{ href: '/contact?topic=general', label: 'Talk to Josh' }}>
        Josh founded Synergistic Interaction and leads the business as Principal and Director. He works directly with business owners and their teams on AI training, practical changes to everyday work and retail category management.
      </Intro>

      <section className={s.split}>
        <div>
          <span className={s.tag}>Background</span>
          <h2>It started on the shop floor</h2>
          <p>A shelf layout can look perfect on a screen and fail in a store because a carton is too tall. That is why Josh tests each idea with the person who has to use it.</p>
          <Go href="/category-management" label="The retail practice"/>
        </div>
        <Steps items={[
          ['1997 to 2006', 'Web tools for retail teams', 'Josh helped develop and roll out a web-based category management system across more than 3,500 US stores, connecting the people planning ranges with the staff implementing them.'],
          ['2007 to 2019', 'National category management', 'Back in Australia, he helped build a category management business supporting a hardware network of more than 330 stores across Australia and New Zealand. The work spanned product ranges, shelf layouts, supplier negotiations and store execution.'],
          ['Today', 'Working directly with businesses', 'Josh brings more than 25 years of experience across Australia, New Zealand, the US and the UK to his AI projects for small and medium businesses. He works alongside staff to test a task, teach the method and leave the team able to maintain it.'],
        ]}/>
      </section>

      <section className={s.split}>
        <div>
          <span className={s.tag}>Working together</span>
          <h2>How Josh gets involved</h2>
        </div>
        <div className={s.story}>
          <h3>Coaching or a defined project</h3>
          <p>Bring one recurring task to a private session, organise a team workshop or agree on a fixed project with a clear handover.</p>
          <Go href="/training" label="See a one-hour session"/>
          <h3>Ongoing advice or part-time leadership</h3>
          <p>For a longer change, Josh can support an internal lead or work alongside your team on an agreed schedule. Together you set priorities, review progress and decide when the team can take over.</p>
          <Go href="/contact?topic=advisory" label="Discuss advisory support"/>
        </div>
      </section>
      <Close title="Start with a conversation" href="/contact?topic=general" label="Get in touch">
        Describe the work in your own words. Josh can help you decide where a small change is worth trying.
      </Close>
    </div>
  );
}
