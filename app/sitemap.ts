import type {MetadataRoute} from 'next';
import {routes, routeUrl} from '../lib/routes';

export const dynamic = 'force-static';

/**
 * Every page that has a translation in the other language points at it here,
 * so the sitemap carries the same pairs the pages declare in their metadata.
 */
const twinMap = new Map([
  ['', 'zh'],
  ['what-is-hackertube', 'zh/what-is-hackertube'],
  ['how-to-use-hackertube', 'zh/how-to-use-hackertube'],
  ['hackertube-claude-code', 'zh/hackertube-claude-code'],
  ['hackertube-vs-youtube', 'zh/hackertube-vs-youtube'],
  ['faq', 'zh/faq'],
  ['topics', 'zh/topics'],
  ['about', 'zh/about'],
  ['editorial-policy', 'zh/editorial-policy'],
  ['privacy', 'zh/privacy'],
  ['contact', 'zh/contact'],
]);

const reverseMap = new Map([...twinMap].map(([english, chinese]) => [chinese, english]));

/**
 * The topic pages exist in both editions and are translations of each other,
 * so their pair is declared here as well.
 */
const topicTwin = (path: string) => {
  if (path.startsWith('topics/')) return 'zh/' + path;
  if (path.startsWith('zh/topics/')) return path.replace('zh/topics/', 'topics/');
  return null;
};

/**
 * The video pages and the channel pages exist in both editions too: the two
 * are translations of each other, so the sitemap declares the pair the pages
 * declare in their metadata.
 */
const sectionTwin = (path: string) => {
  for (const section of ['videos', 'channels']) {
    if (path.startsWith(`${section}/`)) return `zh/${path}`;
    if (path.startsWith(`zh/${section}/`)) return path.replace(`zh/${section}/`, `${section}/`);
  }
  return null;
};

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(route => {
    const isChinese = route.path.startsWith('zh/');
    const twin = isChinese ? reverseMap.get(route.path) : twinMap.get(route.path);
    const topicPair = topicTwin(route.path);
    const sectionPair = sectionTwin(route.path);
    if (!twin && !topicPair && !sectionPair) {
      return {
        url: routeUrl(route.path),
        lastModified: route.lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      };
    }
    // The topic pages are translations of each other; the other pairs are
    // listed in twinMap.
    const englishPath = isChinese ? topicPair ?? sectionPair ?? twin! : route.path;
    const chinesePath = isChinese ? route.path : topicPair ?? sectionPair ?? twin!;
    return {
      url: routeUrl(route.path),
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          en: routeUrl(englishPath),
          'zh-Hans': routeUrl(chinesePath),
          'x-default': routeUrl(route.path),
        },
      },
    };
  });
}
