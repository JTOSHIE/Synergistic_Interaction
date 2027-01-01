import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { pageMeta } from '@/lib/site';
import { articles } from './articles';
import s from '@/styles/reading.module.css';

export const metadata = pageMeta('/insights', 'Small business AI insights',
  'Practical reading on choosing an AI tool, checking the work and helping your team agree on how to use it.');

export default function InsightsPage() {
  return (
    <div className={'si-wrap '+s.index}>
      <p className={s.kicker}>Insights / Business and technology</p>
      <h1>Putting AI <em>to work.</em></h1>
      {articles.map(a => <Link href={'/insights/'+a.slug} key={a.slug} className={s.article}>
        <span className={s.kicker}>{a.category}</span>
        <div><h2>{a.title}</h2><p>{a.description}</p></div>
        <ArrowUpRight size={25} aria-hidden="true"/>
      </Link>)}
    </div>
  );
}
