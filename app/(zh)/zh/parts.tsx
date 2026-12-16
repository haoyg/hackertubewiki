import {Breadcrumb, QuoteList as SharedQuoteList, VideoTable as SharedVideoTable} from '../../parts';
import type {QuoteLabels, VideoTableLabels} from '../../parts';
import type {Video} from '../../../lib/zh/topics';
import {contentTypeLabel, levelLabel} from '../../../lib/zh/topics';

export function ZhBreadcrumb({items}: {items: [string, string][]}) {
  return <Breadcrumb items={items} ariaLabel="面包屑导航" />;
}

const videoTableLabels: VideoTableLabels = {
  video: '视频',
  channel: '频道',
  year: '年份',
  score: '推荐分',
  mentions: 'HN 讨论',
  contentType: contentTypeLabel,
  level: levelLabel,
};

export function VideoTable({
  videos,
  caption,
  videoHref,
}: {
  videos: Video[];
  caption: string;
  videoHref?: (video: Video) => string | undefined;
}) {
  return (
    <SharedVideoTable
      videos={videos}
      caption={caption}
      labels={videoTableLabels}
      videoHref={videoHref}
    />
  );
}

const quoteLabels: QuoteLabels = {
  dash: '——',
  source: 'Hacker News 评论',
  separator: '，',
  about: '关于',
  year: year => `（${year}）`,
};

export function QuoteList({videos}: {videos: Video[]}) {
  return <SharedQuoteList videos={videos} labels={quoteLabels} />;
}
