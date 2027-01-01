import Link from 'next/link';

export default function Brand() {
  return (
    <Link href="/" className="si-brand" title="Synergistic Interaction home">
      <svg width="46" height="46" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="22.6" stroke="currentColor" strokeWidth="1.4"/>
        <g stroke="currentColor" strokeWidth="1.63" strokeLinejoin="round">
          <path d="M24 8 10 32h28L24 8Zm0 0v16L10 32m14-8 14 8"/>
          <path d="M24 8 19 27 38 32 24 8" opacity=".4"/>
        </g>
        {[ [24,8],[10,32],[38,32],[24,24] ].map(([x,y],i)=>
          <circle key={i} cx={x} cy={y} r={i===3?4:2.45} fill="currentColor"/>)}
      </svg>
      <span>Synergistic <span>Interaction</span></span>
    </Link>
  );
}
