/**
 * The RSS feeds.
 *
 * The editorial feeds carry the articles; the dataset feeds carry the pages
 * that are generated from the open dataset — one feed for the videos and one
 * for the channels. A feed is a crawl path and a syndication path at once:
 * a reader who follows one of them keeps coming back to pages that are new
 * in the dataset.
 */

export type FeedItem = {
  title: string;
  link: string;
  description: string;
  pubDate: string;
};

const escapeXml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const buildFeed = ({
  title,
  link,
  description,
  language,
  items,
}: {
  title: string;
  link: string;
  description: string;
  language: string;
  items: FeedItem[];
}) => {
  const body = items
    .map(
      item =>
        `<item><title>${escapeXml(item.title)}</title><link>${item.link}</link><guid isPermaLink="true">${item.link}</guid>` +
        `<description>${escapeXml(item.description)}</description><pubDate>${item.pubDate}</pubDate></item>`,
    )
    .join('');

  const lastBuild = items[0]?.pubDate ?? new Date(0).toUTCString();

  return (
    `<?xml version="1.0" encoding="UTF-8"?>` +
    `<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel>` +
    `<title>${escapeXml(title)}</title>` +
    `<link>${link}</link>` +
    `<description>${escapeXml(description)}</description>` +
    `<language>${language}</language>` +
    `<lastBuildDate>${lastBuild}</lastBuildDate>` +
    `<atom:link href="${link}" rel="self" type="application/rss+xml"/>` +
    body +
    `</channel></rss>`
  );
};

export const feedResponse = (xml: string) =>
  new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
