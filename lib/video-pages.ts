/**
 * The videos that get a page of their own.
 *
 * The topic pages answer "which talks are in this field"; the video pages
 * answer the narrower question people actually type into a search box — "what
 * is this talk, and why does Hacker News keep recommending it". The set is the
 * most recommended videos in the official open dataset, so every number on a
 * video page is a row that anyone can download and check.
 *
 * The data is the same for both editions; only the wording differs, which is
 * why the list lives here rather than in the English or the Chinese module.
 */

import raw from '../data/derived.json';
import type {CategoryRow, Derived, Video} from './topic-core';

const derived = raw as unknown as Derived;

/**
 * The videos with a page of their own.
 *
 * The most recommended ones first, because the score is what the project
 * itself ranks on; then the most discussed ones that are not in that list
 * already, because the two lists do not pick the same talks and both hold
 * videos worth their own page.
 */
export const featuredVideos: Video[] = [
  ...derived.rankings.mostRecommended,
  ...derived.rankings.mostDiscussed.filter(
    video => !derived.rankings.mostRecommended.some(other => other.vid === video.vid),
  ),
];

export const featuredByVid = new Map(featuredVideos.map(video => [video.vid, video]));

/** The published topic categories a video belongs to. */
export const videoCategories = (video: Video): CategoryRow[] =>
  video.categories
    .map(slug => derived.categories.find(category => category.slug === slug))
    .filter((category): category is CategoryRow => Boolean(category && category.published));

/**
 * The other featured videos that share a topic with this one. They are the
 * pages a reader is most likely to want next, and they keep the video pages
 * linked to each other instead of standing alone.
 */
export function relatedVideos(video: Video, limit = 4): Video[] {
  const related: Video[] = [];
  for (const category of videoCategories(video)) {
    for (const other of category.videos) {
      if (other.vid === video.vid) continue;
      if (!featuredByVid.has(other.vid)) continue;
      if (related.some(item => item.vid === other.vid)) continue;
      related.push(other);
      if (related.length >= limit) return related;
    }
  }
  return related;
}

/** The public URL of a video page in each edition. */
export const videoPath = (vid: string) => `/videos/${vid}/`;
export const zhVideoPath = (vid: string) => `/zh/videos/${vid}/`;

/** The page of a video that has one, or nothing if it does not. */
export const featuredPath = (vid: string, lang: 'en' | 'zh') =>
  featuredByVid.has(vid) ? (lang === 'en' ? videoPath(vid) : zhVideoPath(vid)) : undefined;

/** Cut a sentence at a full stop so a shortened note still reads cleanly. */
export const clampSentence = (text: string, max: number): string => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '), cut.lastIndexOf(', '));
  return stop > max * 0.4 ? cut.slice(0, stop + 1) : `${cut.slice(0, max - 1).trimEnd()}…`;
};
