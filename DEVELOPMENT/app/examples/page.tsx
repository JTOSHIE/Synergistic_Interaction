import { Suspense } from 'react';
import Examples, { Exercise } from '@/components/Examples';
import { tasks } from '@/lib/examples';
import { pageMeta } from '@/lib/site';
import s from '@/styles/examples.module.css';

export const metadata = pageMeta('/examples', 'Try six everyday AI tasks',
  'Check an AI draft against fictional business records. Try an inbox, quote, meeting, price list, booking or document exercise and copy a reusable instruction.');

export default function ExamplesPage() {
  return (
    <div className={'si-wrap '+s.page}>
      <div className={s.intro}>
        <div><p className={s.kicker}>Worked examples / Fictional records</p>
          <h1>Would you <em>approve it?</em></h1></div>
        <p>Compare the original with a sample AI draft. Choose what you’d do, check your answer and copy an instruction for next time.</p>
      </div>
      <Suspense fallback={<Exercise task={tasks[0]}/>}>
        <Examples/>
      </Suspense>
    </div>
  );
}
