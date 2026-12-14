import {articles, faq, updated} from './content';
import {staticPages} from './pages';

export type Route = {
  path: string;
  lastModified: string;
  priority: number;
  changeFrequency: 'daily' | 'weekly' | 'monthly' | 'yearly';
};

/**
 * Single source of truth for every public route. The sitemap, the RSS feed and
 * the navigation all read from this list, so a new page cannot be added to one
 * place and forgotten in another.
 */
export const routes: Route[] = [
  {path: '', lastModified: updated, priority: 1, changeFrequency: 'weekly'},
  ...Object.entries(articles).map(([slug, article]) => ({
    path: slug,
    lastModified: article.updated,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  })),
  {path: 'faq', lastModified: faq.updated, priority: 0.8, changeFrequency: 'monthly'},
  ...Object.entries(staticPages).map(([slug, page]) => ({
    path: slug,
    lastModified: page.updated,
    priority: 0.3,
    changeFrequency: 'yearly' as const,
  })),
];

export const routeUrl = (path: string) => `https://hackertube.wiki/${path ? path + '/' : ''}`;
