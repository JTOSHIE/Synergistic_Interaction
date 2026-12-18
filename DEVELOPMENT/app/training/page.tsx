import Link from 'next/link';
import type { Metadata } from 'next';
import Reveal from '@/components/motion/Reveal';

export const metadata: Metadata = { title: 'Workforce AI training and adoption', description: 'Practical AI workshops, individual coaching and structured workforce adoption for Australian businesses.', alternates: {canonical:'/training'} };

const modules = [
  ['AI foundations','Understand capabilities, limitations, privacy and appropriate use.'],
  ['Role-specific workshops','Practise everyday tasks using approved examples relevant to each team.'],
  ['Workspaces and instructions','Configure reusable projects, templates and business-specific guidance.'],
  ['Quality and verification','Check facts against original sources, review outputs and retain human approval.'],
  ['Workflow development','Turn successful exercises into repeatable business processes.'],
  ['Ongoing adoption','Support internal champions, gather feedback and measure improvements.'],
];
const formats = [
  ['Individual coaching','Hands-on sessions for managers, professionals and business owners who want to develop practical skills.'],
  ['Team workshops','Collaborative sessions built around approved examples, everyday tasks and your team’s existing tools.'],
  ['Structured adoption programmes','A phased engagement combining training, workflow implementation, internal champions and follow-up support.'],
];
const examples = [
  ['Administration and operations','Draft correspondence, prepare meeting summaries, develop procedures and organise information.'],
  ['Sales and commercial teams','Prepare proposals, research opportunities and structure product or supplier information.'],
  ['Management and professional teams','Develop reports, compare documents, research questions and establish reusable review processes.'],
];
const deliverables = ['Agreed learning objectives and practical exercises','Reusable instructions, templates or workflow guides as scoped','Clear guidance on approved tools, information handling and human review','An agreed next-step plan for adoption and improvement'];

export default function TrainingPage() {
  return (
    <main>
      <section className="relative pt-28 pb-16 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-si-gradient" aria-hidden="true" />
        <div className="relative max-w-3xl mx-auto text-center">
          <p className="text-si-teal text-xs font-semibold uppercase tracking-widest mb-6">Workforce enablement</p>
          <h1 className="text-4xl sm:text-5xl font-bold text-si-white mb-6 leading-tight">Develop your people. Put AI to work.</h1>
          <p className="text-lg text-si-white-muted leading-relaxed mb-8">Practical, hands-on AI training tailored to your organisation, from individual coaching to team workshops and structured adoption programmes.</p>
          <Link href="/contact" className="inline-flex px-6 py-3.5 bg-si-teal text-si-bg font-semibold rounded-xl hover:bg-si-teal-light">Discuss workforce training</Link>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-3xl font-bold text-si-white mb-4">What your people learn</h2>
          <p className="text-si-white-muted mb-8 max-w-3xl">We build capability through real tasks, not generic demonstrations. Each engagement is shaped around your staff, approved tools and business priorities.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">{modules.map(([title,body])=><Reveal key={title} className="h-full"><article className="h-full p-7 rounded-2xl border border-white/10 bg-white/5"><h3 className="text-xl font-bold text-si-white mb-3">{title}</h3><p className="text-si-white-muted leading-relaxed">{body}</p></article></Reveal>)}</div>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto"><h2 className="text-3xl font-bold text-si-white mb-8">Choose the right engagement</h2>
          <div className="grid sm:grid-cols-3 gap-5">{formats.map(([title,body])=><article key={title} className="p-6 rounded-2xl border border-si-teal/20 bg-si-teal/5"><h3 className="text-lg font-semibold text-si-white mb-3">{title}</h3><p className="text-si-white-muted leading-relaxed">{body}</p></article>)}</div>
        </div>
      </section>
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5"><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-bold text-si-white mb-8">Examples across your business</h2><div className="space-y-5">{examples.map(([title,body])=><article key={title}><h3 className="text-lg text-si-white font-semibold mb-2">{title}</h3><p className="text-si-white-muted leading-relaxed">{body}</p></article>)}</div></div></section>
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5"><div className="max-w-4xl mx-auto"><h2 className="text-3xl font-bold text-si-white mb-4">What we agree to deliver</h2><p className="text-si-white-muted mb-6">The scope is agreed before work starts. Depending on the engagement, it can include:</p><ul className="space-y-3 list-disc pl-5 text-si-white-muted">{deliverables.map(d=><li key={d}>{d}</li>)}</ul><p className="text-si-white-muted mt-6">Your people retain judgement and accountability. Training uses approved examples and does not require confidential information to be shared with a public AI service.</p></div></section>
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5 text-center"><div className="max-w-2xl mx-auto"><h2 className="text-3xl font-bold text-si-white mb-4">Start with your people and your work</h2><p className="text-si-white-muted mb-8">Tell us what your team does today and what you would like to improve.</p><Link href="/contact" className="inline-flex px-6 py-3.5 bg-si-teal text-si-bg font-semibold rounded-xl hover:bg-si-teal-light">Discuss training options</Link><Link href="/approach" className="block mt-5 text-si-teal">Explore our implementation approach &rarr;</Link></div></section>
    </main>
  );
}
