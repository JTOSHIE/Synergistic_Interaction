import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import s from '@/styles/practices.module.css';

type Illustration = 'training' | 'approach' | 'capabilities' | 'industries' | 'category' | 'about';

function lines(count: number, draw: (i: number) => ReactNode) {
  return Array.from({ length: count }, (_, i) => draw(i));
}

// Each page has its own small, resolution-independent engraving. Everything
// renders on the server, including the shapes in the circular clock dial.
function Engraving({ scene }: { scene: Illustration }) {
  return (
    <div className={s.plate} aria-hidden="true">
      <svg viewBox="0 0 460 340" fill="none" stroke="currentColor" strokeWidth="1" focusable="false">
        <path d="M22 27h10m-5-5v10m401-5h10m-5-5v10M22 313h10m-5-5v10m401-5h10m-5-5v10" opacity=".6"/>
        <g className={s.drawing}>
          {scene === 'training' && (
            <>
              {lines(60, i => <path key={i} d={i % 5 ? 'M230 42v6' : 'M230 42v17'}
                strokeWidth={i % 5 ? 1 : 2.2} transform={`rotate(${i * 6} 230 170)`}/>)}
              {lines(16, i => <circle key={i} cx={230 + i * 2.45} cy={170 + i * 2.45} r={102 - i * 5.5} opacity=".56"/>)}
              <path d="M167 134L230 170L307 95" stroke="#075e59" strokeWidth="10"/>
              <path d="M167 134L230 170L307 95" stroke="#fff" strokeWidth="4" strokeLinecap="round"/>
              <circle cx="230" cy="170" r="6" fill="currentColor"/>
            </>
          )}
          {scene === 'approach' && (
            <>
              {lines(23, i => <path key={i}
                d={`M-5 ${82 + i * 8}C120 ${-60 + i * 15} 232 ${356 - i * 10} 275 ${227 - i * 4}S394 ${60 + i * 12} 475 ${114 + i * 6}`}
                opacity={i % 4 ? .56 : 1}/>)}
              {[[66,139],[188,184],[306,159],[409,174]].map(([x,y]) => (
                <g key={x} transform={`translate(${x} ${y})`}>
                  <circle r="16" fill="#075E59"/><circle r="5" fill="currentColor"/>
                </g>
              ))}
            </>
          )}
          {scene === 'capabilities' && (
            <>
              {lines(3, k => (
                <g key={k} transform={`translate(230 ${239 - k * 69})`}>
                  <path d="M-161 0 0-66 161 0 0 66Z" fill="#075E59" strokeWidth="1.6"/>
                  {lines(15, i => <path key={i} d="M-161 0 0-66 161 0 0 66Z"
                    transform={`translate(${(15 - i) * (k - 1) * 4} 0) scale(${(i + 1) / 16})`} opacity=".68"/>)}
                </g>
              ))}
              <path d="M69 101v138m322-138v138M230 167v138" strokeDasharray="2,5"/>
            </>
          )}
          {scene === 'industries' && (
            <>
              {lines(37, i => <ellipse cx="230" cy="170" rx="156" ry="58"
                key={i} transform={`rotate(${i * 4.9} 230 170)`} opacity=".65"/>)}
              <circle cx="230" cy="170" r="39"/>
              <circle cx="230" cy="170" r="5" fill="currentColor"/>
            </>
          )}
          {scene === 'category' && (
            <g transform="translate(72,59) skewY(-6)">
              <path d="M0 -1H316V254H0Z" strokeWidth="1.6"/>
              {[[6,4,3],[3,3,4,4],[5,5,5]].map((groups, row) => (
                <g key={row} transform={`translate(0 ${84 + row * 84})`}>
                  <path d="M0 0H316v-6H0Z" fill="currentColor"/>
                  {groups.map((count, group) => {
                    const width = 308 / groups.length;
                    const w = (width - 6) / count;
                    const h = 40 + ((group * 11 + row * 15) % 26);
                    return lines(count, i => (
                      <g key={`${group}-${i}`} transform={`translate(${8 + group * width + i * w},${-9 - h})`}>
                        <rect width={w-3} height={h} rx="2" fill="currentColor" fillOpacity={(row+group)%3 === 0 ? .45 : .05}/>
                        <path d={`M3 10H${w-6}M3 14H${w-6}`} opacity=".85"/>
                      </g>
                    ));
                  })}
                </g>
              ))}
            </g>
          )}
          {scene === 'about' && (
            <>
              {lines(22, i => <ellipse cx="230" cy="170" rx={137 + i * 4.3} ry={100 + i * 2.3}
                key={i} transform={`rotate(${i * 2 - 27} 230 170)`} opacity=".58"/>)}
              <text x="230" y="181" textAnchor="middle" stroke="none" fill="#fff"
                fontFamily="var(--editorial), serif" fontStyle="italic" fontSize="108">25+</text>
              <text x="230" y="218" textAnchor="middle" stroke="none" fill="currentColor"
                fontSize="12" fontWeight="600" letterSpacing="3">YEARS OF EXPERIENCE</text>
            </>
          )}
        </g>
      </svg>
    </div>
  );
}

type Action = { href: string; label: string };

export function Go({ href, label, primary = false }: Action & { primary?: boolean }) {
  return (
    <Link className={primary ? s.button : s.link} href={href}>
      {label}<ArrowRight size={18} aria-hidden="true"/>
    </Link>
  );
}

type IntroProps = {
  scene: Illustration;
  tag: string;
  title: string;
  accent: string;
  children: ReactNode;
  action: Action;
};

export function Intro({ scene, tag, title, accent, children, action }: IntroProps) {
  return (
    <header className={s.intro}>
      <div>
        <span className={s.tag}>{tag}</span>
        <h1>{title} <em>{accent}</em></h1>
        <p>{children}</p>
        <Go primary {...action}/>
      </div>
      <Engraving scene={scene}/>
    </header>
  );
}

export function Close({ title, href, label, children }: Action & { title: string; children: ReactNode }) {
  return (
    <section className={s.closing}>
      <div>
        <h2>{title}</h2>
        <p>{children}</p>
      </div>
      <Go primary href={href} label={label}/>
    </section>
  );
}

export function More({ title, summary, children, open = false }: {
  title: string; summary?: string; children: ReactNode; open?: boolean;
}) {
  return (
    <details open={open} className={s.more}>
      <summary>
        <span>{title}{summary && <small>{summary}</small>}</span>
        <Plus size={22} strokeWidth={1.5} aria-hidden="true"/>
      </summary>
      <div>{children}</div>
    </details>
  );
}

export function Steps({ items }: { items: [string, string, string][] }) {
  return (
    <ol className={s.steps}>
      {items.map(([marker, title, text]) => (
        <li key={title}>
          <span>{marker}</span>
          <div><h3>{title}</h3><p>{text}</p></div>
        </li>
      ))}
    </ol>
  );
}

type Option = { name: string; title: string; body: string; check: string; action: Action };

// A native radio group keeps keyboard navigation and switching available
// before hydration. CSS only exposes the example for the selected option.
export function Sampler({ title, options }: { title: string; options: [Option, Option, Option] }) {
  return (
    <section className={s.sampler}>
      <h2>{title}</h2>
      <fieldset>
        <legend className="sr-only">{title}</legend>
        {options.map((item, i) => (
          <label key={item.name}>
            <input type="radio" name="example" value={item.name} defaultChecked={!i} />
            <span>{item.name}</span>
          </label>
        ))}
        <div aria-live="polite" aria-atomic="true" className={s.panels}>
          {options.map(item => (
            <div key={item.name}>
              <div><h3>{item.title}</h3><p>{item.body}</p></div>
              <div>
                <span className={s.tag}>What to check</span>
                <p>{item.check}</p>
                <Go {...item.action}/>
              </div>
            </div>
          ))}
        </div>
      </fieldset>
    </section>
  );
}
