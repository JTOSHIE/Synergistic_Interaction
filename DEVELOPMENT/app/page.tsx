// Target path in repo: app/page.tsx
// Synergistic Interaction, Home (AI-led repositioning)
// Server component. Uses the existing design tokens: si-bg, si-teal, si-teal-light, si-white, si-white-muted, si-gradient.
// Interactivity is isolated in the small client components under components/motion.

import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Brain,
  FileText,
  FolderSearch,
  ShieldCheck,
  ClipboardList,
  Wrench,
  LifeBuoy,
} from 'lucide-react';
import Reveal from '@/components/motion/Reveal';
import CountUp from '@/components/motion/CountUp';
import HeroNetwork from '@/components/motion/HeroNetwork';
import FlowDiagram from '@/components/motion/FlowDiagram';

export const metadata: Metadata = {
  title: { absolute: 'Synergistic Interaction: AI Enablement and Business Transformation' },
  description:
    'Practical AI adoption, workforce training, tailored workflows and business improvement for Australian organisations.',
  alternates: { canonical: '/' },
};

const cardClass =
  'h-full p-6 rounded-2xl border border-white/10 bg-white/5 transition duration-300 hover:border-si-teal/40 hover:shadow-[0_14px_40px_-18px_rgba(0,201,167,0.45)] motion-safe:hover:-translate-y-1';

const pains = [
  {
    title: 'Licences nobody uses',
    body: 'You are paying for Copilot or a similar tool, and real adoption never happened.',
  },
  {
    title: 'Tools that do not talk to each other',
    body: 'A patchwork of apps that takes more work to manage than it saves.',
  },
  {
    title: 'Staff left guessing',
    body: 'Your people want to use AI well, but they have had no guidance and worry about getting it wrong.',
  },
];

const capabilities = [
  { title: 'AI readiness and strategy', body: 'Prioritise practical opportunities and choose a roadmap suited to your business, budget and risk profile.', Icon: ClipboardList },
  { title: 'Staff training and AI adoption', body: 'Hands-on coaching and role-specific workshops to help your people use AI confidently and responsibly.', Icon: Brain },
  { title: 'Workflow improvement and automation', body: 'Identify repetitive tasks and establish practical, repeatable workflows with appropriate human oversight.', Icon: Wrench },
  {
    title: 'Bespoke AI knowledge systems',
    body: 'Capture your house style, language and rules in reusable instructions, with regular review.',
    Icon: Brain,
  },
  {
    title: 'Document production at scale',
    body: 'Reports, proposals, board papers and templates produced to your standard, with the quality checks built in.',
    Icon: FileText,
  },
  {
    title: 'Review and investigation at scale',
    body: 'Large volumes of email, documents and records read, indexed and made searchable.',
    Icon: FolderSearch,
  },
  {
    title: 'Research, analysis and verification',
    body: 'Research supported by original sources and human verification.',
    Icon: ShieldCheck,
  },
];

const steps = [
  {
    number: '01',
    title: 'Assess',
    body: 'Understand your people, processes and priorities. Start with a workshop, an assessment or a specific challenge.',
    Icon: ClipboardList,
  },
  {
    number: '02',
    title: 'Integrate and train',
    body: 'We set up the right tools and workflows for your business and budget, and train your people to use them with confidence.',
    Icon: Wrench,
  },
  {
    number: '03',
    title: 'Support',
    body: 'Measure the results, refine workflows and support your team as its capability develops.',
    Icon: LifeBuoy,
  },
];

const industries = [
  'Retail, wholesale and category management',
  'Accounting and bookkeeping',
  'Builders and trades',
  'Manufacturing and supply chain',
  'Government and not-for-profit',
  'Medical and allied health',
  'Law firms and practices',
];

const outcomes = [
  { title: 'Capability', body: 'Aim for useful, consistent outputs with appropriate review.' },
  { title: 'Consistency', body: 'Shared templates and instructions help teams work to agreed standards.' },
  { title: 'Speed', body: 'Reduce repetitive work and improve turnaround where suitable.' },
  { title: 'Resilience', body: 'Knowledge captured in the system, not stuck in one person.' },
  { title: 'Cost discipline', body: 'Your experts spend their time where it actually counts.' },
];

const stats = [
  { value: 25, plus: false, label: 'Years of category management' },
  { value: 3500, plus: true, label: 'Stores reached by our first platform' },
  { value: 330, plus: true, label: 'Stores in the national network' },
];

export default function HomePage() {
  return (
    <main>
      {/* Hero */}
      <section className="relative pt-28 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 bg-si-gradient" aria-hidden="true" />
        <div
          className="absolute inset-0 opacity-20"
          style={{
            background:
              'radial-gradient(ellipse at 60% 30%, rgba(0,201,167,0.15) 0%, transparent 60%)',
          }}
          aria-hidden="true"
        />
        <HeroNetwork className="absolute inset-0 h-full w-full pointer-events-none opacity-70" />
        <div className="relative max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-si-teal/10 border border-si-teal/20 text-si-teal text-xs font-medium mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-si-teal" />
            AI enablement and business transformation
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-si-white mb-6 leading-tight">
            Making AI work{' '}
            <span className="text-si-teal">for your business.</span>
          </h1>
          <p className="text-lg sm:text-xl text-si-white-muted mb-10 leading-relaxed max-w-2xl mx-auto">
            Develop your people. Improve your processes. Put AI to work. We help Australian businesses adopt AI through practical workforce training, tailored workflows and responsible implementation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/capabilities"
              className="inline-flex items-center justify-center px-6 py-3.5 bg-si-teal text-si-bg font-semibold rounded-xl hover:bg-si-teal-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal focus-visible:ring-offset-2 focus-visible:ring-offset-si-bg"
            >
              Explore our capabilities
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-6 py-3.5 border border-white/20 text-si-white rounded-xl hover:border-si-teal hover:text-si-teal transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal"
            >
              Discuss your business
            </Link>
          </div>
        </div>
      </section>

      {/* Two practices */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <h2 className="text-2xl sm:text-3xl font-bold text-si-white mb-3">
              Two practices, one discipline
            </h2>
            <p className="text-si-white-muted leading-relaxed mb-10">
              Everything we do runs on the same build, review, approve
              discipline. Your people retain the expertise and judgement. AI supports their work.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            <Reveal>
              <Link
                href="/capabilities"
                className="block h-full p-7 sm:p-8 rounded-2xl border border-si-teal/30 bg-si-teal/5 hover:border-si-teal/60 transition-colors"
              >
                <span className="text-si-teal text-xs font-semibold tracking-widest uppercase">
                  Core practice
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-si-white mt-2 mb-3">
                  AI enablement and business improvement
                </h3>
                <p className="text-si-white-muted leading-relaxed mb-4">
                  Readiness assessments, the right tools and workflows, staff
                  training and bespoke AI systems, with a human always in the
                  loop. For established Australian businesses and practices.
                </p>
                <span className="inline-flex items-center gap-1 text-si-teal text-sm font-medium">
                  See the capabilities <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            </Reveal>
            <Reveal delay={80}>
              <Link
                href="/category-management"
                className="block h-full p-7 sm:p-8 rounded-2xl border border-white/10 bg-white/5 hover:border-white/25 transition-colors"
              >
                <span className="text-si-teal text-xs font-semibold tracking-widest uppercase">
                  Specialist practice
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-si-white mt-2 mb-3">
                  Category management
                </h3>
                <p className="text-si-white-muted leading-relaxed mb-4">
                  Category strategy, range architecture, planogram and space
                  planning, pricing and margin design, and negotiation support
                  for retailers and suppliers. Twenty-five years across four
                  countries.
                </p>
                <span className="inline-flex items-center gap-1 text-si-teal text-sm font-medium">
                  Explore the practice <span aria-hidden="true">&rarr;</span>
                </span>
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* The problem */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-si-white mb-5 max-w-2xl">
              You do not need more AI. You need it working.
            </h2>
            <p className="text-si-white-muted leading-relaxed max-w-2xl mb-12">
              Chances are you already have AI in the building. A licence nobody
              uses. A few staff quietly pasting work into a chatbot. Tools that
              promised a lot and delivered a mess. The problem is rarely the
              technology. It is that nothing has been set up around how your
              business actually runs, and no one has shown your people how to use it
              well. The risk is not missing out. It is using AI badly, paying for
              tools that sit idle, and falling behind the businesses that got it
              right.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-5">
            {pains.map((p, i) => (
              <Reveal key={p.title} className="h-full" delay={i * 80}>
                <div className={cardClass}>
                  <h3 className="text-si-white font-semibold mb-2">{p.title}</h3>
                  <p className="text-si-white-muted text-sm leading-relaxed">{p.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* What we build */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-si-white mb-3">What we build</h2>
            <p className="text-si-white-muted leading-relaxed max-w-2xl mb-12">
              Bespoke AI built around the work you actually do, not generic tools bolted on.
            </p>
          </Reveal>
          <div className="grid sm:grid-cols-2 gap-5">
            {capabilities.map((c, i) => (
              <Reveal key={c.title} className="h-full" delay={i * 80}>
                <div className={cardClass}>
                  <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-si-teal/10 border border-si-teal/20 text-si-teal">
                    <c.Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="text-si-white font-semibold mb-2">{c.title}</h3>
                  <p className="text-si-white-muted text-sm leading-relaxed">{c.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-8">
            <Link
              href="/capabilities"
              className="text-si-teal hover:text-si-teal-light font-medium transition-colors"
            >
              Explore our capabilities &rarr;
            </Link>
            <Link href="/training" className="block mt-4 text-si-teal font-medium">Explore workforce AI training &rarr;</Link>
          </div>
        </div>
      </section>

      {/* How we work */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-si-white mb-12">How we work</h2>
          </Reveal>
          <div className="grid sm:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <Reveal key={s.number} delay={i * 80}>
                <div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-si-teal/10 border border-si-teal/20 text-si-teal">
                      <s.Icon className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                    </div>
                    <span className="text-si-teal text-sm font-semibold tracking-widest">
                      {s.number}
                    </span>
                  </div>
                  <h3 className="text-si-white font-semibold text-lg mb-2">{s.title}</h3>
                  <p className="text-si-white-muted text-sm leading-relaxed">{s.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <div className="mt-10">
            <Link
              href="/approach"
              className="text-si-teal hover:text-si-teal-light font-medium transition-colors"
            >
              See our approach &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Readiness self-check band */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-4xl mx-auto">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5 p-7 sm:p-8 rounded-2xl border border-si-teal/20 bg-si-teal/5">
              <div>
                <h2 className="text-xl sm:text-2xl font-bold text-si-white mb-1">
                  Not sure where you stand?
                </h2>
                <p className="text-si-white-muted text-sm leading-relaxed">
                  Take the two minute AI Readiness self-check.
                </p>
              </div>
              <Link
                href="/readiness"
                className="inline-flex items-center justify-center px-6 py-3.5 bg-si-teal text-si-bg font-semibold rounded-xl hover:bg-si-teal-light transition-colors shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal focus-visible:ring-offset-2 focus-visible:ring-offset-si-bg"
              >
                Start the self-check
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Human in the loop */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-3xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-si-white mb-5">
              AI does the work. Your people stay in charge.
            </h2>
            <p className="text-si-white-muted leading-relaxed">
              Every output that matters is built by AI and then reviewed and
              approved by the person accountable for it. AI carries the volume, your
              expert keeps the judgement, and only approved work goes out the door.
              Human oversight helps manage risk and supports accountable use.
            </p>
          </Reveal>
        </div>
        <div className="max-w-3xl mx-auto mt-10">
          <Reveal>
            <FlowDiagram variant="compact" />
          </Reveal>
        </div>
      </section>

      {/* Industries */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-si-white mb-3">
              Applications across industries
            </h2>
            <p className="text-si-white-muted leading-relaxed max-w-2xl mb-10">
              The same discipline, shaped to your sector.
            </p>
          </Reveal>
          <Reveal>
            <div className="flex flex-wrap gap-3">
              {industries.map((name) => (
                <span
                  key={name}
                  className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-si-white-muted text-sm"
                >
                  {name}
                </span>
              ))}
            </div>
          </Reveal>
          <div className="mt-10">
            <Link
              href="/industries"
              className="text-si-teal hover:text-si-teal-light font-medium transition-colors"
            >
              See your industry &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-5xl mx-auto">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-si-white mb-5 max-w-2xl">
              Experience that earns its keep
            </h2>
            <p className="text-si-white-muted leading-relaxed max-w-2xl mb-12">
              This is not a new venture chasing a trend. Behind Synergistic
              Interaction is 25 years of category management and retail technology
              change: building one of the first web-based category management
              platforms in the world, deployed across more than 3,500 stores in the
              USA and independently validated by Cornell University, then running
              category management for a national hardware network of more than 330
              stores across Australia and New Zealand, spanning more than 2,000
              products and 20 global suppliers. AI is simply the current chapter.
            </p>
          </Reveal>
          <Reveal>
            <div className="grid grid-cols-3 gap-4 sm:gap-6 mb-12">
              {stats.map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-si-teal tabular-nums">
                    <CountUp value={stat.value} plus={stat.plus} />
                  </div>
                  <p className="text-si-white-muted text-xs sm:text-sm mt-2 leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-5 gap-5">
            {outcomes.map((o, i) => (
              <Reveal key={o.title} className="h-full" delay={i * 60}>
                <div className="h-full p-5 rounded-2xl border border-white/10 bg-white/5 transition duration-300 hover:border-si-teal/40 hover:shadow-[0_14px_40px_-18px_rgba(0,201,167,0.45)] motion-safe:hover:-translate-y-1">
                  <h3 className="text-si-white font-semibold text-sm mb-2">{o.title}</h3>
                  <p className="text-si-white-muted text-xs leading-relaxed">{o.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 px-4 sm:px-6 lg:px-8 border-t border-white/5">
        <div className="max-w-2xl mx-auto text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-si-white mb-5">
              Start with a clear, honest look at where you are.
            </h2>
            <p className="text-si-white-muted leading-relaxed mb-10">
              Start with a conversation about your business, whether you need staff training, a tailored workflow or a broader implementation programme.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center px-7 py-4 bg-si-teal text-si-bg font-semibold rounded-xl hover:bg-si-teal-light transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-si-teal focus-visible:ring-offset-2 focus-visible:ring-offset-si-bg"
            >
              Discuss your AI opportunities
            </Link>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
