/**
 * The data-free core of the topic pages.
 *
 * Both editions (English and Chinese) read the same committed dataset and
 * build the same list of topic pages from it; only the wording differs. The
 * types and the builders live here so the two editions cannot drift apart.
 *
 * Nothing in this file imports the derived dataset, so both the Next.js build
 * and the plain-Node scripts (the social image generator) can use it.
 */

export const datasetDate = '2026-10-31';

export type Video = {
  vid: string;
  title: string;
  channel: string;
  url: string;
  year: number | null;
  lastYear: number | null;
  score: number;
  mentions: number;
  recommenders: number;
  recMonths: number;
  strongRecs: number;
  stances: {rec?: number; strong_rec?: number; reference?: number};
  contentType: string | null;
  level: string | null;
  shelfLife: string | null;
  primaryTopic: string | null;
  why: string | null;
  quote: {text: string; commentId: number; year: string; url: string | null} | null;
  categories: string[];
};

export type CategoryRow = {
  id: string;
  name: string;
  nameZh: string | null;
  slug: string;
  areaId: string;
  areaName: string;
  areaNameZh: string | null;
  description: string | null;
  descriptionZh: string | null;
  videoCount: number;
  recommendedCount: number;
  topChannels: {channel: string; count: number}[];
  peakYear: {year: number; count: number} | null;
  published: boolean;
  videos: Video[];
};

export type AreaRow = {
  id: string;
  name: string;
  nameZh: string | null;
  slug: string;
  descriptionZh: string | null;
  categories: string[];
  videoCount: number;
  recommendedCount: number;
  topVideos: Video[];
  years: {year: number; count: number}[];
};

export type Derived = {
  generated: string;
  source: string;
  license: string;
  stats: {
    totalRows: number;
    duplicateRows: number;
    evergreen: number;
    news: number;
    recommended: number;
    areas: number;
    categories: number;
  };
  areas: AreaRow[];
  categories: CategoryRow[];
  rankings: {
    mostRecommended: Video[];
    mostDiscussed: Video[];
    topChannels: {channel: string; count: number; score: number}[];
    byYear: {year: number; count: number}[];
    byContentType: {type: string; count: number}[];
    byLevel: {level: string; count: number}[];
    recent: Video[];
  };
};

export type TopicPage = {
  slug: string;
  kind: 'area' | 'category';
  area: AreaRow;
  category?: CategoryRow;
};

/** Every category that has its own page, in area order. */
export const publishedCategories = (derived: Derived) =>
  derived.categories.filter(c => c.published).sort((a, b) => b.videoCount - a.videoCount);

export const areaTopics = (derived: Derived, areaId: string) =>
  publishedCategories(derived).filter(c => c.areaId === areaId);

export const buildTopicPages = (derived: Derived): TopicPage[] => [
  ...derived.areas.map(area => ({slug: area.slug, kind: 'area' as const, area})),
  ...publishedCategories(derived).map(category => ({
    slug: category.slug,
    kind: 'category' as const,
    area: derived.areas.find(a => a.id === category.areaId)!,
    category,
  })),
];
