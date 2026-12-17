import Link from 'next/link';
import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Workforce AI training and adoption' };
const modules = [
['AI foundations','Understand capabilities, limitations, privacy and appropriate use.'],
['Role-specific workshops','Practise everyday tasks using approved examples relevant to each team.'],
['Workspaces and instructions','Configure reusable projects, templates and business-specific guidance.'],
['Quality and verification','Check facts against original sources, review outputs and retain human approval.'],
['Workflow development','Turn successful exercises into repeatable business processes.'],
['Ongoing adoption','Support internal champions, gather feedback and measure improvements.']
];
export default function TrainingPage(){return <main className="pt-28 pb-20 px-4 sm:px-6 lg:px-8"><section className="max-w-4xl mx-auto"><p className="text-si-teal font-semibold mb-4">Workforce enablement</p><h1 className="text-4xl sm:text-5xl font-bold text-si-white mb-6">Develop your people. Put AI to work.</h1><p className="text-lg text-si-white-muted mb-12">Practical, hands-on AI training tailored to your organisation, from individual coaching to team workshops and structured adoption programmes.</p><div className="grid sm:grid-cols-2 gap-5">{modules.map(([title,body])=><article key={title} className="p-7 rounded-2xl border border-white/10 bg-white/5"><h2 className="text-xl font-bold text-si-white mb-3">{title}</h2><p className="text-si-white-muted leading-relaxed">{body}</p></article>)}</div><section className="mt-12"><h2 className="text-2xl font-bold text-si-white mb-4">Training built around your business</h2><p className="text-si-white-muted mb-6">We agree the audience, approved platforms, learning objectives and practical exercises before delivery. Workshops can be delivered individually or as part of a wider implementation programme.</p><Link href="/contact" className="inline-flex px-6 py-3 bg-si-teal text-si-bg font-semibold rounded-xl">Discuss workforce training</Link></section></section></main>}
