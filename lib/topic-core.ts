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

/**
 * Every category of an area, including the ones too thin for a page of their
 * own. The area pages list the thin ones as text, so the taxonomy is complete
 * on the page and the claim on the topic index stays true.
 */
export const areaCategories = (derived: Derived, areaId: string) =>
  derived.categories
    .filter(c => c.areaId === areaId)
    .sort((a, b) => b.videoCount - a.videoCount || a.name.localeCompare(b.name));

export const buildTopicPages = (derived: Derived): TopicPage[] => [
  ...derived.areas.map(area => ({slug: area.slug, kind: 'area' as const, area})),
  ...publishedCategories(derived).map(category => ({
    slug: category.slug,
    kind: 'category' as const,
    area: derived.areas.find(a => a.id === category.areaId)!,
    category,
  })),
];

export type TopicFacts = {
  /** Videos in the whole area or category. */
  count: number;
  /** How many of them were recommended on Hacker News. */
  recommended: number;
  /** How many videos the page actually lists. */
  listed: number;
  /** The videos the page lists. */
  videos: Video[];
  /** Year of first recommendation, with the number of videos. */
  peak: {year: number; count: number} | null;
  /** The highest-scoring video on the page. */
  top: Video | null;
  /** The channel with the most videos in the category. */
  topChannel: {channel: string; count: number} | null;
  /** Year distribution of the listed videos. */
  years: {year: number; count: number}[];
  firstYear: number | null;
  lastYear: number | null;
};

/**
 * The facts a topic page states about its own subject, taken from its own rows.
 *
 * Both editions read the same numbers through this function, so the Chinese
 * page, the English page and the FAQ entries on them cannot drift apart.
 */
export const topicFacts = (page: TopicPage): TopicFacts => {
  const isArea = page.kind === 'area';
  const area = page.area;
  const category = page.category;

  const videos = isArea ? area.topVideos : category!.videos;
  const count = isArea ? area.videoCount : category!.videoCount;
  const recommended = isArea ? area.recommendedCount : category!.recommendedCount;

  const years = isArea
    ? area.years
    : [...new Set(videos.map(v => v.year).filter(Boolean))]
        .sort((a, b) => a! - b!)
        .map(year => ({
          year: year!,
          count: videos.filter(v => v.year === year).length,
        }));

  const peak = isArea
    ? years.reduce<{year: number; count: number} | null>(
        (best, row) => (best === null || row.count > best.count ? row : best),
        null,
      )
    : category!.peakYear;

  return {
    count,
    recommended,
    listed: videos.length,
    videos,
    peak,
    top: isArea ? null : category!.videos?.[0] ?? null,
    topChannel: isArea ? null : category!.topChannels?.[0] ?? null,
    years,
    firstYear: years.length ? years[0].year : null,
    lastYear: years.length ? years[years.length - 1].year : null,
  };
};
