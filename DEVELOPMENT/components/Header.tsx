'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useRef, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Brand from './Brand';

const routes = [
  ['/capabilities', 'What we do'], ['/examples', 'Examples'],
  ['/training','Training'], ['/industries', 'Industries'], ['/about', 'About'],
] as const;

export default function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  return (
    <header className="si-header"
      onClick={event => { if ((event.target as Element).closest('a')) setOpen(false); }}
      onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          trigger.current?.focus();
        }
      }}>
      <div className="si-wrap si-bar">
        <Brand />
        <button type="button" ref={trigger} className="si-toggle" aria-expanded={open}
          aria-controls="si-nav" aria-label={open ? 'Close menu' : 'Open menu'}
          onClick={() => setOpen(!open)}>
          {open ? <X aria-hidden="true"/> : <Menu aria-hidden="true"/>}
        </button>
        <nav aria-label="Main" className="si-nav" id="si-nav" data-visible={open}>
          {routes.map(([url, label]) => (
            <Link key={url} aria-current={path === url ? 'page' : undefined} href={url}>{label}</Link>
          ))}
          <Link className="si-small-only" href="/readiness">AI readiness check</Link>
          <Link className="si-small-only" href="/category-management">Category management</Link>
        </nav>
        <Link href="/contact" className="si-action si-talk"><span className="si-full-label">Talk to Josh</span><span className="si-short-label">Contact</span> <ArrowUpRight size={18} aria-hidden="true"/></Link>
      </div>
    </header>
  );
}
