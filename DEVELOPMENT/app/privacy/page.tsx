import { pageMeta } from '@/lib/site';
import s from '@/styles/reading.module.css';

export const metadata = pageMeta('/privacy', 'Website privacy and information handling',
  'How Synergistic Interaction handles website enquiries, assistant messages, worked examples, readiness responses and site analytics.');

export default function PrivacyPage() {
  return (
    <article className={s.read}>
      <div className={s.kicker}>Synergistic Interaction Pty Ltd</div>
      <h1>Website privacy and <em>information handling.</em></h1>
      <p>This notice covers this website. We agree on the handling of client material separately before starting an engagement.</p>
      <h2>Worked examples and readiness check</h2>
      <p>Our examples use fictional records and prepared answers. You can explore them without sending us any work material. Your browser calculates the readiness result. The site records a completion event without sending your individual answers or score to analytics.</p>
      <p>The copy buttons place the selected guidance on your device clipboard. Your device settings may allow other apps or devices to access it.</p>
      <h2>Enquiries</h2>
      <p>When you submit the form, this website and our email provider Resend process your name, email address, topic and message, plus any organisation or phone number you include. We receive your enquiry by email and use it to respond and discuss the work. A reference number lets us match your confirmation with the email and check the delivery status.</p>
      <h2>Public AI assistant</h2>
      <p>The assistant sends messages and recent conversation context to Anthropic to generate replies. When a worked example is visible, the assistant can refer to its fictional material. Your answer selection and form entries are excluded. Replies can be inaccurate. The conversation remains in the website interface during the page session, including when you close the assistant panel. Providers may retain information under their service terms.</p>
      <p>Keep client records, passwords, sensitive personal details and confidential material out of the assistant and enquiry form. Contact Josh to agree on suitable arrangements before sharing business records.</p>
      <h2>Site operation and measurement</h2>
      <p>Vercel provides hosting, web analytics and performance monitoring. We measure visits, example selections, draft checks, review reveals, readiness completions and enquiry starts and acceptances. The site excludes form text and assistant messages from these analytics events. We use IP addresses to limit repeated form and assistant requests.</p>
      <p>Providers may process technical and usage data for operation, security and diagnostics, including outside Australia. Read the privacy notices for <a href="https://vercel.com/legal/privacy-policy">Vercel</a>, <a href="https://www.anthropic.com/privacy">Anthropic</a> and <a href="https://resend.com/legal/privacy-policy">Resend</a>.</p>
      <h2>Questions and requests</h2>
      <p>For privacy questions or to request access, correction or deletion where applicable, email <a href="mailto:jt@synergisticinteraction.com.au">jt@synergisticinteraction.com.au</a>.</p>
    </article>
  );
}
