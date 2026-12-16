import {articles, faq, homeUpdated} from './content';
import {staticPages} from './pages';
import {articles as zhArticles, faq as zhFaq, zhUpdated} from './zh/content';
import {zhStaticPages} from './zh/pages';
import {derived, topicPages} from './zh/topics';
import {topicPages as enTopicPages} from './en/topics';
import {featuredVideos} from './video-pages';
import {channelRows} from './channels';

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
const englishRoutes: Route[] = [
  {path: '', lastModified: homeUpdated, priority: 1, changeFrequency: 'weekly'},
  ...Object.entries(articles).map(([slug, article]) => ({
    path: slug,
    lastModified: article.updated,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  })),
  {path: 'faq', lastModified: faq.updated, priority: 0.8, changeFrequency: 'monthly'},
  {path: 'topics', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  {path: 'dataset', lastModified: derived.generated, priority: 0.7, changeFrequency: 'monthly'},
  {path: 'rankings', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  {path: 'videos', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  {path: 'channels', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  ...channelRows.map(row => ({
    path: `channels/${row.slug}`,
    lastModified: derived.generated,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
  ...featuredVideos.map(video => ({
    path: `videos/${video.vid}`,
    lastModified: derived.generated,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
  ...['most-recommended', 'most-discussed', 'top-channels', 'by-year', 'recent'].map(kind => ({
    path: `rankings/${kind}`,
    lastModified: derived.generated,
    priority: 0.6,
    changeFrequency: 'weekly' as const,
  })),
  ...enTopicPages.map(page => {
    // The bigger the category, the more of the archive it carries; the smaller
    // ones sit lower in the sitemap.
    const size = page.kind === 'area' ? page.area.videoCount : page.category!.videoCount;
    return {
      path: `topics/${page.slug}`,
      lastModified: derived.generated,
      priority: page.kind === 'area' ? 0.65 : size >= 100 ? 0.6 : size >= 30 ? 0.55 : 0.5,
      changeFrequency: 'monthly' as const,
    };
  }),
  ...Object.entries(staticPages).map(([slug, page]) => ({
    path: slug,
    lastModified: page.updated,
    priority: 0.3,
    changeFrequency: 'yearly' as const,
  })),
];

/**
 * The Chinese site is the primary one. Its topic and leaderboard pages are
 * generated from the official open dataset, so their last-modified date is
 * the date that dataset was generated.
 */
const chineseRoutes: Route[] = [
  {path: 'zh', lastModified: zhUpdated, priority: 1, changeFrequency: 'weekly'},
  ...Object.entries(zhArticles).map(([slug, article]) => ({
    path: `zh/${slug}`,
    lastModified: article.updated,
    priority: 0.8,
    changeFrequency: 'monthly' as const,
  })),
  {path: 'zh/faq', lastModified: zhFaq.updated, priority: 0.8, changeFrequency: 'monthly'},
  {path: 'zh/topics', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  ...topicPages.map(page => {
    // The bigger the category, the more of the archive it carries; the smaller
    // ones sit lower in the sitemap.
    const size = page.kind === 'area' ? page.area.videoCount : page.category!.videoCount;
    return {
      path: `zh/topics/${page.slug}`,
      lastModified: derived.generated,
      priority: page.kind === 'area' ? 0.65 : size >= 100 ? 0.6 : size >= 30 ? 0.55 : 0.5,
      changeFrequency: 'monthly' as const,
    };
  }),
  {path: 'zh/rankings', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  ...['most-recommended', 'most-discussed', 'top-channels', 'by-year', 'recent'].map(kind => ({
    path: `zh/rankings/${kind}`,
    lastModified: derived.generated,
    priority: 0.6,
    changeFrequency: 'weekly' as const,
  })),
  {path: 'zh/dataset', lastModified: derived.generated, priority: 0.7, changeFrequency: 'monthly'},
  {path: 'zh/videos', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  {path: 'zh/channels', lastModified: derived.generated, priority: 0.7, changeFrequency: 'weekly'},
  ...channelRows.map(row => ({
    path: `zh/channels/${row.slug}`,
    lastModified: derived.generated,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
  ...featuredVideos.map(video => ({
    path: `zh/videos/${video.vid}`,
    lastModified: derived.generated,
    priority: 0.6,
    changeFrequency: 'monthly' as const,
  })),
  ...Object.entries(zhStaticPages).map(([slug, page]) => ({
    path: `zh/${slug}`,
    lastModified: page.updated,
    priority: 0.3,
    changeFrequency: 'yearly' as const,
  })),
];

export const routes: Route[] = [...englishRoutes, ...chineseRoutes];

export const routeUrl = (path: string) => `https://hackertube.wiki/${path ? path + '/' : ''}`;
