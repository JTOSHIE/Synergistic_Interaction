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
    description: 'A supplier has confirmed part of an order. See how one extra sentence can turn that into a promise your team cannot keep.',
    task: 'inbox',
    blocks: [
      {type:'p', text:'Imagine a customer waiting on 20 chairs. Your supplier can send 12 on Thursday and expects to know more about the other eight tomorrow. The AI draft sounds reassuring. All 20 chairs will arrive on Thursday.'},
      {type:'p', text:'An experienced team member might catch that in seconds. Someone covering the inbox for the first time needs a repeatable way to spot it.'},
      {type:'h2', text:'Read for commitments first'},
      {type:'p', text:'Underline every quantity, date and promise in the reply. Find the words in the original that support each one. The supplier has given you a delivery date for 12 chairs and an update date for eight. Those dates mean different things.'},
      {type:'p', text:'A second pass for spelling and tone can wait. First remove the promise the business cannot support.'},
      {type:'h2', text:'Give the reviewer a specific job'},
      {type:'p', text:'Ask the person handling the order to check the current allocation and the latest supplier message. If those records disagree, pause the reply and call the supplier. If they agree, the person responsible can choose the wording and send it.'},
      {type:'h2', text:'Save the test with the instruction'},
      {type:'p', text:'Keep this fictional split delivery as a training example. When you change the instruction or the tool, run it again. A useful draft keeps the two quantities separate and leaves the unconfirmed date open.'},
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
