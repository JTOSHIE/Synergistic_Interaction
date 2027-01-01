import ReadinessCheck from '@/components/ReadinessCheck';
import { pageMeta } from '@/lib/site';

export const metadata = pageMeta(
  '/readiness',
  'AI readiness self-check',
  'Answer six questions about the way your team uses AI and get three practical next steps. Your answers and result stay in your browser.',
);

export default function ReadinessPage() {
  return <ReadinessCheck />;
}
