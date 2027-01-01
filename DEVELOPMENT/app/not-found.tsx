import Link from 'next/link';
import s from '@/styles/reading.module.css';

export default function NotFound() {
  return (
    <div className={s.read}>
      <div className={s.kicker}>Error 404</div>
      <h1>We couldn’t find <em>that page.</em></h1>
      <p>The link may have changed. You can try an example or return to the home page.</p>
      <div className={s.end}><Link href="/">Go home</Link><Link href="/examples">Try an example</Link></div>
    </div>
  );
}
