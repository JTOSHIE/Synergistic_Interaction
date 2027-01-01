import type { MetadataRoute } from 'next';
import { BASE_URL } from '@/lib/site';
import { articles } from './insights/articles';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/examples', '/training', '/capabilities', '/industries',
    '/approach', '/category-management', '/about', '/contact', '/readiness',
    '/privacy', '/insights', ...articles.map(({ slug }) => '/insights/' + slug)];
  return paths.map(path => ({ url: BASE_URL + path }));
}
