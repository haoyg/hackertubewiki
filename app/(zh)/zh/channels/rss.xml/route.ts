import {siteUrl, siteName} from '../../../../../lib/site';
import {derived} from '../../../../../lib/zh/topics';
import {channelRows, zhChannelPath} from '../../../../../lib/channels';
import {buildFeed, feedResponse} from '../../../../../lib/rss';

export const dynamic = 'force-static';

export function GET() {
  const pubDate = new Date(derived.generated + 'T09:00:00Z').toUTCString();
  const xml = buildFeed({
    title: `${siteName} — 频道页`,
    link: `${siteUrl}/zh/channels/rss.xml`,
    description:
      '数据集中视频最多的频道，每个一页：这个频道是什么、哪些视频被 Hacker News 推荐、推荐分与 HN 评论。',
    language: 'zh-CN',
    items: channelRows.map(row => ({
      title: row.channel,
      link: `${siteUrl}${zhChannelPath(row.slug)}`,
      description: `${row.note.zh} 数据集中收录 ${row.videos.length} 场视频，其中 ${row.recommended} 场被 Hacker News 推荐过，${row.mentions} 条标注评论。`,
      pubDate,
    })),
  });
  return feedResponse(xml);
}
