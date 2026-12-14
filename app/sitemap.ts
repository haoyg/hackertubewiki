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
  ['about', 'zh/about'],
  ['editorial-policy', 'zh/editorial-policy'],
  ['privacy', 'zh/privacy'],
  ['contact', 'zh/contact'],
]);

const reverseMap = new Map([...twinMap].map(([english, chinese]) => [chinese, english]));

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map(route => {
    const chinesePath = reverseMap.get(route.path);
    const englishPath = twinMap.get(route.path);
    if (!chinesePath && !englishPath) {
      return {
        url: routeUrl(route.path),
        lastModified: route.lastModified,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
      };
    }
    const isChinese = Boolean(chinesePath);
    return {
      url: routeUrl(route.path),
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
      alternates: {
        languages: {
          en: routeUrl(isChinese ? chinesePath! : route.path),
          'zh-Hans': routeUrl(isChinese ? route.path : englishPath!),
          'x-default': routeUrl(route.path),
        },
      },
    };
  });
}
