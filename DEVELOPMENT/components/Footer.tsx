import Link from 'next/link';
import Brand from './Brand';

export default function Footer() {
  return (
    <footer className="si-footer">
      <div className="si-wrap">
        <div className="si-footgrid">
          <div><Brand/><p>Melbourne, Australia</p>
            <a href="mailto:jt@synergisticinteraction.com.au">jt@synergisticinteraction.com.au</a>
            <a href="tel:+61417673828">0417 673 828</a>
          </div>
          <nav aria-label="Services"><strong>Work with Josh</strong>
            <Link href="/capabilities">What we do</Link>
            <Link href="/training">AI training</Link>
            <Link href="/category-management">Category management</Link>
            <Link href="/approach">Our approach</Link>
          </nav>
          <nav aria-label="Explore"><strong>Explore</strong>
            <Link href="/examples">Worked examples</Link>
            <Link href="/readiness">AI readiness check</Link>
            <Link href="/industries">Industries</Link>
            <Link href="/insights">Insights</Link>
          </nav>
          <nav aria-label="Company"><strong>Company</strong>
            <Link href="/about">About Josh</Link>
            <Link href="/contact">Contact</Link>
            <Link href="/privacy">Privacy</Link>
            <a href="#main-content">Back to top ↑</a>
          </nav>
        </div>
        <div className="si-legal"><span>© Synergistic Interaction Pty Ltd</span><span>ABN 33 686 618 397</span></div>
      </div>
    </footer>
  );
}
