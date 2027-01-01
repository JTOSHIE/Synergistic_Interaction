import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Mail, ClipboardList, MessagesSquare, Tags, CalendarCheck, Files } from 'lucide-react';
import ExamplePreview from '@/components/ExamplePreview';
import { pageMeta } from '@/lib/site';
import { tasks } from '@/lib/examples';
import s from '@/styles/home.module.css';

export const metadata = pageMeta('/', 'Practical AI training for Australian businesses',
  'Work directly with Josh Thompson on AI training, everyday business processes and category management. Try six worked examples for small and medium businesses.');

const icons = { inbox: Mail, quote: ClipboardList, meeting: MessagesSquare, pricing: Tags, schedule: CalendarCheck, review: Files };

export default function Home() {
  return (
    <>
      <div className={'si-wrap '+s.hero}>
        <div className={s.intro}>
          <p className={s.kicker}>Melbourne <span>/</span> AI training &amp; consulting</p>
          <h1>Bring one task.<br/><span>Leave with a<br/><em>better way to do it.</em></span></h1>
          <p className={s.lead}>Josh Thompson helps small and medium businesses use AI to draft replies, check quotes and turn meeting notes into actions. Learn on your own or with your team.</p>
          <div className={s.actions}>
            <a href="#tasks" className="si-action">Find your task <ArrowRight size={20} aria-hidden="true"/></a>
            <Link href="/training" className="si-link">How training works <ArrowUpRight size={18} aria-hidden="true"/></Link>
          </div>
        </div>
        <ExamplePreview/>
      </div>
      <section className={s.directory} id="tasks">
        <div className="si-wrap">
          <p className={s.kicker}>Small &amp; medium businesses <span>/</span> Six examples</p>
          <div className={s.row}>
            <h2>What takes up <em>your week?</em></h2>
            <p>Pick a task. Check the draft against the original and take away an instruction you can reuse. No sign-in or upload needed.</p>
          </div>
          <div className={s.list}>
            {tasks.map(task => {
              const Icon = icons[task.id];
              return <Link key={task.id} href={'/examples?task='+task.id}>
                <Icon size={26} strokeWidth={1.5} aria-hidden="true"/>
                <span><small>{task.industry}</small>{task.label}</span>
                <ArrowUpRight aria-hidden="true"/>
              </Link>;
            })}
          </div>
        </div>
      </section>
      <section className={'si-wrap '+s.work}>
        <div>
          <p className={s.kicker}>Working together</p>
          <h2>Start with one person.<br/><em>Bring the team along.</em></h2>
          <p>Show Josh how the work happens today. Together you’ll try a different approach, decide who checks the result and leave with something to use next time.</p>
          <Link className="si-link" href="/about">Meet Josh <ArrowRight size={18} aria-hidden="true"/></Link>
        </div>
        <div className={s.offers}>
          <Link href="/training"><div><h3>One-on-one coaching</h3><p>Spend an hour on one task from your role.</p></div><ArrowUpRight aria-hidden="true"/></Link>
          <Link href="/capabilities"><div><h3>Workshops and workflow design</h3><p>Agree on a method the whole team can follow.</p></div><ArrowUpRight aria-hidden="true"/></Link>
          <Link href="/category-management"><div><h3>Retail and category management</h3><p>Look at your range, shelf space and supplier data.</p></div><ArrowUpRight aria-hidden="true"/></Link>
        </div>
      </section>
      <section className={s.next}>
        <div className="si-wrap">
          <div><p className={s.kicker}>A quick starting point</p><h2>Where could AI help?</h2>
          <p>Answer six questions about your business for a suggested first step.</p></div>
          <Link href="/readiness" className="si-action">Check your readiness <ArrowRight size={18} aria-hidden="true"/></Link>
        </div>
      </section>
    </>
  );
}
