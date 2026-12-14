import Link from 'next/link';
import type {Video} from '../../../lib/zh/topics';
import {contentTypeLabel, levelLabel} from '../../../lib/zh/topics';

export function ZhBreadcrumb({items}: {items: [string, string][]}) {
  return (
    <nav aria-label="面包屑导航" className="breadcrumb">
      {items.map(([label, href], i) => (
        <span key={href}>
          {i > 0 && <span>/</span>}
          {href ? <Link href={href}>{label}</Link> : <span>{label}</span>}
        </span>
      ))}
    </nav>
  );
}

/**
 * The ranked table. The numbers come straight from the official rows, so the
 * table is the evidence for every claim made above it.
 */
export function VideoTable({videos, caption}: {videos: Video[]; caption: string}) {
  return (
    <div className="tableScroll">
      <table className="videoTable">
        <caption>{caption}</caption>
        <thead>
          <tr>
            <th scope="col">视频</th>
            <th scope="col">频道</th>
            <th scope="col">年份</th>
            <th scope="col">推荐分</th>
            <th scope="col">HN 讨论</th>
          </tr>
        </thead>
        <tbody>
          {videos.map(video => (
            <tr key={video.vid}>
              <th scope="row">
                <a href={video.url} rel="nofollow noopener" target="_blank">{video.title}</a>
                {video.level && <span className="tag">{levelLabel[video.level] ?? video.level}</span>}
                {video.contentType && (
                  <span className="tag">{contentTypeLabel[video.contentType] ?? video.contentType}</span>
                )}
              </th>
              <td>{video.channel}</td>
              <td>{video.year ?? '—'}</td>
              <td className="num">{video.score}</td>
              <td className="num">{video.mentions}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** Real Hacker News comments, quoted verbatim with a link back to the thread. */
export function QuoteList({videos}: {videos: Video[]}) {
  const quotes = videos.filter(v => v.quote?.text).slice(0, 6);
  if (quotes.length === 0) return null;
  return (
    <ul className="quoteList">
      {quotes.map(video => (
        <li key={video.vid}>
          <blockquote>“{video.quote!.text}”</blockquote>
          <p className="fine">
            —— Hacker News 评论
            {video.quote!.url && (
              <>
                {' '}
                <a href={video.quote!.url} rel="nofollow noopener" target="_blank">
                  {video.quote!.commentId}
                </a>
              </>
            )}
            ，关于 <a href={video.url} rel="nofollow noopener" target="_blank">{video.title}</a>
            {video.quote!.year ? `（${video.quote!.year}）` : ''}
          </p>
        </li>
      ))}
    </ul>
  );
}
