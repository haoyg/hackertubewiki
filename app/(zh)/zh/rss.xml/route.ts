import {articles, faq, zhUpdated} from '../../../../lib/zh/content';
import {siteUrl, siteName} from '../../../../lib/site';

export const dynamic = 'force-static';

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function GET() {
  const items = [
    ...Object.entries(articles).map(([slug, article]) => ({
      title: article.title,
      link: `${siteUrl}/zh/${slug}/`,
      description: article.answer,
      pubDate: new Date(article.updated + 'T09:00:00Z').toUTCString(),
    })),
    {
      title: faq.title,
      link: `${siteUrl}/zh/faq/`,
      description: faq.answer,
      pubDate: new Date(faq.updated + 'T09:00:00Z').toUTCString(),
    },
  ];

  const body = items
    .map(
      item =>
        `<item><title>${escapeXml(item.title)}</title><link>${item.link}</link><guid isPermaLink="true">${item.link}</guid>` +
        `<description>${escapeXml(item.description)}</description><pubDate>${item.pubDate}</pubDate></item>`,
    )
    .join('');

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>` +
    `<title>${escapeXml(siteName)} 中文站</title>` +
    `<link>${siteUrl}/zh/</link>` +
    `<description>HackerTube 的独立中文指南与数据榜单。</description>` +
    `<language>zh-CN</language>` +
    `<lastBuildDate>${new Date(zhUpdated + 'T09:00:00Z').toUTCString()}</lastBuildDate>` +
    `<atom:link href="${siteUrl}/zh/rss.xml" rel="self" type="application/rss+xml"/>` +
    body +
    `</channel></rss>`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
}
