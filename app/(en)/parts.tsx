import {Breadcrumb, QuoteList as SharedQuoteList, VideoTable as SharedVideoTable} from '../parts';
import type {QuoteLabels, VideoTableLabels} from '../parts';
import type {Video} from '../../lib/en/topics';
import {contentTypeLabel, levelLabel} from '../../lib/en/topics';

export function EnBreadcrumb({items}: {items: [string, string][]}) {
  return <Breadcrumb items={items} ariaLabel="Breadcrumb" />;
}

const videoTableLabels: VideoTableLabels = {
  video: 'Video',
  channel: 'Channel',
  year: 'Year',
  score: 'Score',
  mentions: 'HN comments',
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
  dash: '—',
  source: 'Hacker News comment',
  separator: ',',
  about: 'on',
  year: year => `(${year})`,
};

export function QuoteList({videos}: {videos: Video[]}) {
  return <SharedQuoteList videos={videos} labels={quoteLabels} />;
}
