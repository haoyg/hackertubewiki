import Link from 'next/link';
import type {Video} from '../lib/topic-core';

/**
 * The pieces the topic pages share between the two editions.
 *
 * Only the wording differs, so the labels are passed in and the markup is
 * written once. The numbers come straight from the official rows, so the
 * table is the evidence for every claim made above it.
 */

export type VideoTableLabels = {
  video: string;
  channel: string;
  year: string;
  score: string;
  mentions: string;
  contentType: Record<string, string>;
  level: Record<string, string>;
};

export type QuoteLabels = {
  dash: string;
  source: string;
  separator: string;
  about: string;
  year: (year: string) => string;
};

export function Breadcrumb({
  items,
  ariaLabel,
}: {
  items: [string, string][];
  ariaLabel: string;
}) {
  return (
    <nav aria-label={ariaLabel} className="breadcrumb">
      {items.map(([label, href], i) => (
        <span key={href}>
          {i > 0 && <span>/</span>}
          {href ? <Link href={href}>{label}</Link> : <span>{label}</span>}
        </span>
      ))}
    </nav>
  );
}

export function VideoTable({
  videos,
  caption,
  labels,
  videoHref,
}: {
  videos: Video[];
  caption: string;
  labels: VideoTableLabels;
  /** The page of this video inside the wiki, when it has one. */
  videoHref?: (video: Video) => string | undefined;
}) {
  return (
    <div className="tableScroll">
      <table className="videoTable">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">{labels.video}</th>
            <th scope="col">{labels.channel}</th>
            <th scope="col">{labels.year}</th>
            <th scope="col">{labels.score}</th>
            <th scope="col">{labels.mentions}</th>
          </tr>
        </thead>
        <tbody>
          {videos.map(video => {
            const page = videoHref?.(video);
            return (
              <tr key={video.vid}>
                <th scope="row">
                  {page ? (
                    <>
                      <Link href={page}>{video.title}</Link>{' '}
                      <a className="fine" href={video.url} rel="nofollow noopener" target="_blank">
                        YouTube
                      </a>
                    </>
                  ) : (
                    <a href={video.url} rel="nofollow noopener" target="_blank">{video.title}</a>
                  )}
                  {video.level && <span className="tag">{labels.level[video.level] ?? video.level}</span>}
                  {video.contentType && (
                    <span className="tag">{labels.contentType[video.contentType] ?? video.contentType}</span>
                  )}
                </th>
                <td>{video.channel}</td>
                <td>{video.year ?? '—'}</td>
                <td className="num">{video.score}</td>
                <td className="num">{video.mentions}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Real Hacker News comments, quoted verbatim with a link back to the thread. */
export function QuoteList({videos, labels}: {videos: Video[]; labels: QuoteLabels}) {
  const quotes = videos.filter(v => v.quote?.text).slice(0, 6);
  if (quotes.length === 0) return null;
  return (
    <ul className="quoteList">
      {quotes.map(video => (
        <li key={video.vid}>
          <blockquote>“{video.quote!.text}”</blockquote>
          <p className="fine">
            {labels.dash} {labels.source}
            {video.quote!.url && (
              <>
                {' '}
                <a href={video.quote!.url} rel="nofollow noopener" target="_blank">
                  {video.quote!.commentId}
                </a>
              </>
            )}
            {labels.separator}
            {labels.about} <a href={video.url} rel="nofollow noopener" target="_blank">{video.title}</a>
            {video.quote!.year ? labels.year(video.quote!.year) : ''}
          </p>
        </li>
      ))}
    </ul>
  );
}
