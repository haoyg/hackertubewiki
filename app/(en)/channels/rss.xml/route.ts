import {siteUrl, siteName} from '../../../../lib/site';
import {derived} from '../../../../lib/en/topics';
import {channelPath, channelRows} from '../../../../lib/channels';
import {buildFeed, feedResponse} from '../../../../lib/rss';

export const dynamic = 'force-static';

export function GET() {
  const pubDate = new Date(derived.generated + 'T09:00:00Z').toUTCString();
  const xml = buildFeed({
    title: `${siteName} — channel pages`,
    link: `${siteUrl}/channels/rss.xml`,
    description:
      'One page per channel for the publishers with the most videos in the dataset: what the channel is, which of its talks Hacker News recommends and how they score.',
    language: 'en',
    items: channelRows.map(row => ({
      title: row.channel,
      link: `${siteUrl}${channelPath(row.slug)}`,
      description: `${row.note.en} ${row.videos.length} videos in the dataset, ${row.recommended} of them recommended on Hacker News, ${row.mentions} labeled comments.`,
      pubDate,
    })),
  });
  return feedResponse(xml);
}
