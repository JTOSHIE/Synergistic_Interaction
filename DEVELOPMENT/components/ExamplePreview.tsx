'use client';

import Link from 'next/link';
import { useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, CircleCheck, CircleHelp } from 'lucide-react';
import { track } from '@vercel/analytics';
import { tasks } from '@/lib/examples';
import s from '@/styles/home.module.css';

export default function ExamplePreview() {
  const [index, setIndex] = useState(0);
  const [checked, setChecked] = useState(false);
  const task = tasks[index] ?? tasks[0];
  function move(step: number) {
    const next = (index + step + tasks.length) % tasks.length;
    setChecked(false);
    setIndex(next);
    track('home_example', { task: tasks[next]!.id });
  }
  return (
    <section data-si-example={task.id} className={s.preview} aria-label="Fictional business examples">
      <svg className={s.lines} viewBox="0 0 560 550" preserveAspectRatio="none" aria-hidden="true" fill="none" stroke="currentColor">
        {Array.from({length:31},(_,i) => (
          <path key={i} d={`M${-120 + 5*i} -10 C 18 ${226-i*6} 145 ${-100+i*14} 290 ${120+i*5} S 510 ${335-i*4} 594 ${110+i*5}`}/>
        ))}
        {Array.from({length:23}, (_,i) => (
          <path key={i} d={`M-40 ${312+i*6} C 149 ${589-i*1.4} 391 ${205+i*13} 619 ${430+i*6}`}/>
        ))}
      </svg>
      <div className={s.previewLabel}><span>Worked example</span><span>Fictional</span></div>
      <div aria-live="polite" aria-atomic="true" className={s.stage}>
        <div className={s.paperStack}>
        {tasks.map((sample,i) => <div className={s.paper} key={sample.id} aria-hidden={index!==i}>
          <div className={s.source}><span>{sample.context}</span><span>0{i+1} / 06</span></div>
          <h2>{sample.title}</h2>
          <p><mark>{sample.highlight}</mark> {sample.note}</p>
        </div>)}
        </div>
        <div className={s.stem} aria-hidden="true"><span/></div>
        <div className={s.summary} data-inbox={task.id === 'inbox'} key={'out'+task.id}>
          {task.id === 'inbox' ? <>
            <div className={s.summaryHead}>
              <span>{checked ? 'Monday is unconfirmed' : 'Unchecked AI draft'}</span>
              <button type="button" className={s.flip} onClick={() => {
                if (!checked) track('home_draft_checked');
                setChecked(!checked);
              }}>{checked ? 'See draft' : 'Check draft'} <ArrowRight size={14} aria-hidden="true"/></button>
            </div>
            {!checked && <p className={s.draft}>“Thanks for the approval. We’ll send the scope on Friday and start work on Monday.”</p>}
          </> : <div className={s.summaryHead}>What you can act on</div>}
          {(checked || task.id !== 'inbox') && task.facts.map(([field,value],i) => (
            <div key={field} className={s.fact}>
              {i ? <CircleHelp size={16} aria-hidden="true"/> : <CircleCheck size={16} aria-hidden="true"/>}
              <span>{field}</span><strong>{value}</strong>
            </div>
          ))}
        </div>
      </div>
      <div className={s.previewBottom}>
        <Link href={'/examples?task='+task.id}>Try this example <ArrowUpRight size={17} aria-hidden="true"/></Link>
        <div>
          <button type="button" aria-label="Previous example" onClick={()=>move(-1)}><ArrowLeft size={19}/></button>
          <button type="button" aria-label="Next example" onClick={()=>move(1)}><ArrowRight size={19}/></button>
        </div>
      </div>
    </section>
  );
}
