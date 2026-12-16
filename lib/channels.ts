/**
 * The channels that get a page of their own.
 *
 * A topic page answers "which talks belong to this field"; a channel page
 * answers the publisher question — "what did this channel make that Hacker
 * News keeps recommending". Both are real searches, and the second one has
 * an audience of its own: people who follow a channel and want the part of
 * it that the HN crowd agreed on.
 *
 * The pages only exist for the channels that carry a written description in
 * `data/channel-notes.json`. A generated table without an editorial line
 * about the channel would be a list, not a page.
 */

import raw from '../data/derived.json';
import notes from '../data/channel-notes.json';
import type {CategoryRow, Derived, Video} from './topic-core';
import {featuredByVid} from './video-pages';

const derived = raw as unknown as Derived;

export type ChannelNote = {en: string; zh: string};

export type ChannelRow = {
  channel: string;
  slug: string;
  note: ChannelNote;
  /** Every video of the channel that the dataset holds. */
  videos: Video[];
  /** How many of them were recommended on Hacker News. */
  recommended: number;
  /** The labeled Hacker News comments that mention them, added up. */
  mentions: number;
  /** The recommendation scores, added up. */
  score: number;
  /** The highest-scoring video of the channel. */
  top: Video;
  /** Year distribution of the channel's videos. */
  years: {year: number; count: number}[];
  peak: {year: number; count: number} | null;
  /** The published topics the channel appears in, biggest first. */
  topics: {slug: string; name: string; nameZh: string | null; count: number}[];
};

/** A URL-safe name for a channel. */
export const channelSlug = (channel: string): string =>
  channel
    .toLowerCase()
    .replace(/[^a-z0-9一-鿿]+/g, '-')
    .replace(/^-+|-+$/g, '');

/**
 * Every video of the channel, taken from the topic rows.
 *
 * The dataset is organised by topic, so a channel is collected from every
 * topic that holds one of its videos.
 */
const channelVideos = (channel: string): Video[] => {
  const seen = new Map<string, Video>();
  for (const category of derived.categories) {
    for (const video of category.videos) {
      if (video.channel !== channel) continue;
      if (!seen.has(video.vid)) seen.set(video.vid, video);
    }
  }
  return [...seen.values()];
};

/**
 * The channels with a page, biggest first.
 *
 * The order is the number of videos the channel has in the dataset, with the
 * number of Hacker News mentions as the tie-breaker.
 */
export const channelRows: ChannelRow[] = Object.entries(
  notes as unknown as Record<string, ChannelNote>,
)
  .map(([channel, note]) => {
    const videos = channelVideos(channel);
    const sorted = [...videos].sort((a, b) => b.score - a.score || b.mentions - a.mentions);
    const years = [...new Set(videos.map(v => v.year).filter(Boolean))]
      .sort((a, b) => a! - b!)
      .map(year => ({year: year!, count: videos.filter(v => v.year === year).length}));
    const topicCounts = new Map<string, number>();
    for (const video of videos) {
      for (const slug of video.categories) {
        topicCounts.set(slug, (topicCounts.get(slug) ?? 0) + 1);
      }
    }
    const topics = [...topicCounts.entries()]
      .map(([slug, count]) => {
        const category = derived.categories.find(c => c.slug === slug) as CategoryRow | undefined;
        return {
          slug,
          name: category?.name ?? slug,
          nameZh: category?.nameZh ?? null,
          count,
          published: Boolean(category?.published),
        };
      })
      .filter(topic => topic.published)
      .sort((a, b) => b.count - a.count);
    return {
      channel,
      slug: channelSlug(channel),
      note,
      videos: sorted,
      recommended: videos.filter(v => v.recMonths > 0).length,
      mentions: videos.reduce((sum, v) => sum + v.mentions, 0),
      score: videos.reduce((sum, v) => sum + v.score, 0),
      top: sorted[0],
      years,
      peak:
        years.reduce<{year: number; count: number} | null>(
          (best, row) => (best === null || row.count > best.count ? row : best),
          null,
        ),
      topics,
    };
  })
  .filter(row => row.videos.length >= 10)
  .sort((a, b) => b.videos.length - a.videos.length || b.mentions - a.mentions);

export const channelBySlug = new Map(channelRows.map(row => [row.slug, row]));

/** The same pages, found by the name the dataset writes. */
export const channelByName = new Map(channelRows.map(row => [row.channel, row]));

/** The public URL of a channel page in each edition. */
export const channelPath = (slug: string) => `/channels/${slug}/`;
export const zhChannelPath = (slug: string) => `/zh/channels/${slug}/`;

/**
 * The page of a channel, when it has one.
 *
 * The tables on the topic pages and the leaderboards name channels that do
 * not have a page of their own; those names stay plain text.
 */
export const channelHref = (channel: string, lang: 'en' | 'zh'): string | undefined => {
  const row = channelByName.get(channel);
  if (!row) return undefined;
  return lang === 'en' ? channelPath(row.slug) : zhChannelPath(row.slug);
};

/** The page of a video that has one, or nothing if it does not. */
export const videoPageFor = (video: Video, lang: 'en' | 'zh'): string | undefined =>
  featuredByVid.has(video.vid)
    ? lang === 'en'
      ? `/videos/${video.vid}/`
      : `/zh/videos/${video.vid}/`
    : undefined;
