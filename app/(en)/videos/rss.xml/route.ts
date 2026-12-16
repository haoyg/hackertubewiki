import {siteUrl, siteName} from '../../../../lib/site';
import {derived} from '../../../../lib/en/topics';
import {featuredVideos, videoPath} from '../../../../lib/video-pages';
import {buildFeed, feedResponse} from '../../../../lib/rss';

export const dynamic = 'force-static';

export function GET() {
  const pubDate = new Date(derived.generated + 'T09:00:00Z').toUTCString();
  const xml = buildFeed({
    title: `${siteName} — video pages`,
    link: `${siteUrl}/videos/rss.xml`,
    description:
      'One page per video for the talks Hacker News recommends most: what the talk is, why it is recommended, its score and the comments people left.',
    language: 'en',
    items: featuredVideos.map(video => ({
      title: video.title,
      link: `${siteUrl}${videoPath(video.vid)}`,
      description: `${video.why ?? 'Recommended on Hacker News.'} Score ${video.score}, recommended in ${video.recMonths} separate months, ${video.mentions} labeled comments. Channel: ${video.channel}${video.year ? `, ${video.year}` : ''}.`,
      pubDate,
    })),
  });
  return feedResponse(xml);
}
