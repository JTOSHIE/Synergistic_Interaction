import type { Task } from '@/lib/examples';

export interface Article {
  slug: string;
  category: string;
  title: string;
  description: string;
  task: Task['id'];
  blocks: { type: 'p' | 'h2'; text: string }[];
}

export const articles: Article[] = [
  {
    slug: 'human-in-the-loop',
    category: 'Method',
    title: 'How to check an AI draft before a customer sees it',
    description: 'A client approves an $18,500 budget. A draft reply books your team for Monday. What happened between those two sentences?',
    task: 'inbox',
    blocks: [
      {type:'p', text:'Imagine opening a client email on Thursday morning. The budget has been approved. The client wants the final scope by Friday and asks you to wait for a purchase order before starting.'},
      {type:'p', text:'The AI draft thanks the client and promises a Monday start. It sounds helpful. Your operations manager is about to move another job to make room. That is the point to stop and check the wording.'},
      {type:'h2', text:'What did the client actually approve?'},
      {type:'p', text:'Put the original beside the draft. The $18,500 relates to the budget. Friday relates to the scope. The purchase order is a condition for starting work. Monday appears only in the draft.'},
      {type:'h2', text:'Give the team something useful to do'},
      {type:'p', text:'Ask the project lead to confirm that the scope can go out by Friday. Nominate someone to follow up the purchase order. Keep the proposed start out of the confirmed work schedule.'},
      {type:'p', text:'A short client reply can keep things moving. “Thanks for confirming the budget. We’ll send the final scope by Friday. When do you expect to issue the purchase order? Once it arrives, we can agree on a start date.”'},
      {type:'h2', text:'Keep one example for the next person'},
      {type:'p', text:'Use this fictional email as a check whenever you change the tool or the instructions. Ask a colleague to point to the wording behind every commitment in the reply. If the source is silent, leave that point open and ask a question.'},
    ],
  },
  {
    slug: 'right-ai-not-the-best-ai',
    category: 'Tools',
    title: 'Which AI tool fits the work you already do?',
    description: 'Compare two tools on the same task, including the time it takes to verify the result and put it back into your normal system.',
    task: 'quote',
    blocks: [
      {type:'p', text:'Suppose your estimators spend part of each afternoon turning site notes into quotes. One tool produces a polished document immediately. Another gives you a plain list of items, exclusions and questions. Which one saves more work?'},
      {type:'h2', text:'Set the conditions before you start'},
      {type:'p', text:'Choose a fictional job with a missing measurement, a product choice and an exclusion. Write down the details a good draft must preserve. Give each tool the same source, instruction and target format.'},
      {type:'p', text:'Check that the business can approve the tool, its data settings and any access it needs. Confirm what your existing licences cover and which people would need additional access.'},
      {type:'h2', text:'Time the entire job'},
      {type:'p', text:'Start when the estimator opens the notes. Stop when they have checked the scope and entered it in the quoting system. Record corrections, missed exclusions, extra copying and interruptions. Compare that with doing the same work the usual way.'},
      {type:'h2', text:'Include a second person'},
      {type:'p', text:'Ask another estimator to repeat the trial with a different fictional job. If they need the first person beside them, improve the instruction before buying more licences.'},
      {type:'p', text:'A tool earns its place when the team can keep the detail accurate, operate within agreed rules and justify the combined cost of licences and review time.'},
    ],
  },
  {
    slug: 'fix-ai-fatigue',
    category: 'Adoption',
    title: 'When the team is tired of trying new AI tools',
    description: 'Take one repeated frustration, run a short trial and decide together whether the change is worth keeping.',
    task: 'meeting',
    blocks: [
      {type:'p', text:'A manager finishes a weekly meeting, rewrites the notes, looks for missing owners and spends the afternoon chasing people. Adding another place to store those notes could easily create more work.'},
      {type:'h2', text:'Ask where the task starts to drag'},
      {type:'p', text:'Sit beside the person who does the follow-up. Watch what they copy, what they have to look up and where they stop to ask someone a question. In this example the delay starts when a discussion sounds like a decision.'},
      {type:'h2', text:'Try a smaller change'},
      {type:'p', text:'Use fictional notes and ask for two lists. The first contains agreed actions with the owner and due date. The second contains anything missing an owner or a date. Ask the meeting chair to resolve the gaps.'},
      {type:'p', text:'Next time, keep a few minutes at the end of the meeting to read back the actual decisions. That simple change may solve much of the problem before anyone opens an AI tool.'},
      {type:'h2', text:'Give the team a decision'},
      {type:'p', text:'Compare preparation time, corrections and follow-up messages across the next few meetings. Ask the person doing the work which step helped. Keep that step, remove the extra copying and agree on one place for the final list.'},
    ],
  },
  {
    slug: 'ai-governance-small-business',
    category: 'Governance',
    title: 'Four questions for a small business using AI',
    description: 'Use a supplier price change to decide what can go into a tool, who checks the work and who can approve a change.',
    task: 'pricing',
    blocks: [
      {type:'p', text:'A supplier changes a carton from 12 units to 10. Someone on the buying team wants AI to find every affected item. Agreeing on four answers makes it easier for that person to know where to start and when to stop.'},
      {type:'h2', text:'What information can we use?'},
      {type:'p', text:'Start with a made-up price list. Before using a real file, confirm the approved workspace, access settings, supplier restrictions and handling requirements. Exclude fields that the comparison does not need.'},
      {type:'h2', text:'What may the tool do?'},
      {type:'p', text:'Ask for a table of changed product codes, pack sizes and prices with the original row alongside each result. The tool can propose a change. Updating the product system stays with authorised staff.'},
      {type:'h2', text:'Who checks the result?'},
      {type:'p', text:'Have a buyer verify the code, unit, effective date and carton price in the original. Recalculate the unit cost in the pricing workbook. A missing price goes on the supplier query list.'},
      {type:'h2', text:'Who approves and records the change?'},
      {type:'p', text:'Name the approver and the system where the checked list and decision belong. Record how to report an incorrect update and who can reverse it. Review the process when the supplier format, tool or permissions change.'},
    ],
  },
];

export function getArticle(slug: string) {
  return articles.find(article => article.slug === slug);
}
