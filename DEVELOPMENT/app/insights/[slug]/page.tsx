import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import JsonLd from '@/components/JsonLd';
import { BASE_URL, pageMeta } from '@/lib/site';
import { articles, getArticle } from '../articles';
import s from '@/styles/reading.module.css';
import { taskFor } from '@/lib/examples';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map(({slug}) => ({slug}));
}

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = getArticle(slug);
  if (!item) return {};
  const meta = pageMeta('/insights/'+slug, item.title, item.description);
  return { ...meta, openGraph: { ...meta.openGraph, type: 'article' } };
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const item = getArticle(slug);
  if (!item) notFound();
  return (
    <article className={s.read}>
      <JsonLd data={{
        '@context':'https://schema.org', '@type':'Article', headline:item.title,
        description:item.description, datePublished:'2026-06-20', dateModified:'2027-01-01',
        url:BASE_URL+'/insights/'+slug, image:BASE_URL+'/opengraph-image',
        author:{'@type':'Organization',name:'Synergistic Interaction',url:BASE_URL},
      }}/>
      <div className={s.kicker}><Link href="/insights">All insights</Link> / {item.category}</div>
      <h1>{item.title}</h1>
      {item.blocks.map((b,i) => b.type === 'h2' ? <h2 key={i}>{b.text}</h2> : <p key={i}>{b.text}</p>)}
      <div className={s.end}><Link href={'/examples?task='+item.task}>Try the {taskFor(item.task).name.toLowerCase()} example</Link><Link href="/insights">More insights</Link></div>
    </article>
  );
}
