import {siteUrl, siteName} from '../../../../../lib/site';
import {derived} from '../../../../../lib/zh/topics';
import {featuredVideos, zhVideoPath} from '../../../../../lib/video-pages';
import {buildFeed, feedResponse} from '../../../../../lib/rss';

export const dynamic = 'force-static';

export function GET() {
  const pubDate = new Date(derived.generated + 'T09:00:00Z').toUTCString();
  const xml = buildFeed({
    title: `${siteName} — 精选视频页`,
    link: `${siteUrl}/zh/videos/rss.xml`,
    description:
      '得分最高的视频，每个一页：讲的是什么、为什么被推荐、推荐分是多少，以及 HN 评论里说了什么。',
    language: 'zh-CN',
    items: featuredVideos.map(video => ({
      title: video.title,
      link: `${siteUrl}${zhVideoPath(video.vid)}`,
      description: `${video.why ?? '在 Hacker News 上被推荐过。'} 推荐分 ${video.score}，在 ${video.recMonths} 个不同月份被推荐过，${video.mentions} 条标注评论。频道：${video.channel}${video.year ? `，${video.year}` : ''}。`,
      pubDate,
    })),
  });
  return feedResponse(xml);
}
