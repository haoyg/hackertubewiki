/**
 * Data-free helpers for the Chinese site.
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

export const topicTitle = (page: TopicPage): string => {
  const isArea = page.kind === 'area';
  const name = isArea
    ? page.area.nameZh ?? page.area.name
    : page.category!.nameZh ?? page.category!.name;
  const count = isArea ? page.area.videoCount : page.category!.videoCount;
  return isArea
    ? `${name}：HackerTube 收录的 ${count} 个视频主题`
    : `${name}：${count} 个 HackerTube 高分推荐视频`;
};

/**
 * Cut a sentence at a Chinese punctuation mark so a truncated description does
 * not end mid-clause.
 */
const clamp = (text: string, max: number): string => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('，'), cut.lastIndexOf('、'), cut.lastIndexOf('；'));
  return stop > max * 0.5 ? cut.slice(0, stop) : cut;
};

export const topicDescription = (page: TopicPage): string => {
  const isArea = page.kind === 'area';
  const name = isArea
    ? page.area.nameZh ?? page.area.name
    : page.category!.nameZh ?? page.category!.name;
  const count = isArea ? page.area.videoCount : page.category!.videoCount;
  const recommended = isArea ? page.area.recommendedCount : page.category!.recommendedCount;
  if (isArea) {
    const scope = page.area.descriptionZh ? clamp(page.area.descriptionZh, 70) + '。' : '';
    return `HackerTube 在「${name}」领域收录了 ${count} 个视频，${recommended} 个被 Hacker News 用户明确推荐过。${scope}含完整排行、原始推荐语录与年份分布，数据截至 ${datasetDate}。`;
  }
  const scope = page.category!.descriptionZh ? clamp(page.category!.descriptionZh, 80) + '。' : '';
  return `HackerTube 的「${name}」分类收录 ${count} 个视频，其中 ${recommended} 个被 Hacker News 推荐。${scope}按推荐强度排序，含原始推荐语录，数据截至 ${datasetDate}。`;
};

/** A short line for the social image; the meta description is too long to read there. */
export const topicSubtitle = (page: TopicPage): string => {
  const isArea = page.kind === 'area';
  const name = isArea
    ? page.area.nameZh ?? page.area.name
    : page.category!.nameZh ?? page.category!.name;
  const count = isArea ? page.area.videoCount : page.category!.videoCount;
  const recommended = isArea ? page.area.recommendedCount : page.category!.recommendedCount;
  return isArea
    ? `${name}领域 · ${count} 个视频 · ${recommended} 个被 Hacker News 推荐`
    : `${name} · ${count} 个视频 · ${recommended} 个被 Hacker News 推荐`;
};

export type RankingKind = {
  slug: string;
  label: string;
  title: string;
  description: string;
  answer: string;
  criterion: string;
};

/**
 * The five leaderboards. Titles and descriptions live here so the page, the
 * social image and the sitemap all read the same strings.
 */
export const rankingKinds: RankingKind[] = [
  {
    slug: 'most-recommended',
    label: '推荐最多',
    title: 'HackerTube 推荐强度排行：被 HN 推荐最多的 60 个视频',
    description: `按官方数据集的 score 字段排序的 HackerTube 视频推荐强度前 60 名。score 是视频被推荐的月份数，强推荐额外加权。数据截至 ${datasetDate}。`,
    answer:
      '推荐强度是 HackerTube 排序的主要依据：score 统计视频被推荐的月份数，其中强推荐额外加权。下面是得分最高的 60 个视频。',
    criterion:
      'score = 被推荐过的月份数 + 0.5 × 出现过强推荐的月份数。只有至少被一位用户推荐过的视频才进入榜单。',
  },
  {
    slug: 'most-discussed',
    label: '讨论最多',
    title: 'HackerTube 讨论度排行：被 HN 提及最多的 60 个视频',
    description: `按 Hacker News 标注评论条数排序的 HackerTube 视频前 60 名，反映被提及的频率而非推荐强度。数据截至 ${datasetDate}。`,
    answer:
      '讨论度衡量的是视频在 Hacker News 上被提及的频率，而不是被推荐的程度。数据集中的 mentions 字段最多记录每个视频的 20 条标注评论，因此这是一个下限指标。',
    criterion:
      'mentions = 数据集记录的 HN 标注评论条数。每个视频最多收录 20 条，因此该值是一个下限，不代表全部讨论量。',
  },
  {
    slug: 'top-channels',
    label: '高产频道',
    title: 'HackerTube 高产频道排行：收录视频最多的 YouTube 频道',
    description: `HackerTube 收录视频数量最多的 YouTube 频道榜单，附累计推荐分。数据截至 ${datasetDate} 的官方开放数据集。`,
    answer:
      'HackerTube 的选片来自 Hacker News 上的推荐，因此反复被推荐的视频频道会排在前面。下面是收录视频数量最多的频道。',
    criterion:
      '收录数量按数据集内的视频行统计（已按标题去重、剔除时效性内容）；推荐分为这些视频 score 之和，用于衡量频道的「被推荐密度」。',
  },
  {
    slug: 'by-year',
    label: '年份分布',
    title: 'HackerTube 视频的年份分布：从 2007 年到现在',
    description: `HackerTube 收录视频首次被推荐年份的完整分布，从 2007 年延伸到 2026 年。数据截至 ${datasetDate} 的官方开放数据集。`,
    answer:
      'HackerTube 收录的视频跨越 2007 年至今。近年的数量不低，说明它并不只是老片归档，而是持续接纳新内容。',
    criterion: '按视频首次被 HN 推荐到的年份（first_year）统计，每个视频只计一次。',
  },
  {
    slug: 'recent',
    label: '最近活跃',
    title: 'HackerTube 最近仍在被推荐的视频',
    description: `2025 年之后仍在 Hacker News 上被推荐或被讨论的 HackerTube 视频榜单。数据截至 ${datasetDate} 的官方开放数据集。`,
    answer: '这一榜是「还活着」的内容：视频不新，但在最近两年仍出现在 Hacker News 的推荐讨论中。',
    criterion: '筛选 last_year ≥ 2025 的视频（即最近两年内仍被推荐或提及），按最近年份与 score 排序。',
  },
];

export const rankingBySlug = new Map(rankingKinds.map(k => [k.slug, k]));

/** Chinese label for a content type from the official dataset. */
export const contentTypeLabel: Record<string, string> = {
  course: '系列课程',
  talk: '演讲 / 讲座',
  essay: '长文讲解',
  documentary: '纪录片',
  demo: '演示',
  interview: '访谈',
  music: '音乐',
  entertainment: '娱乐内容',
};

export const levelLabel: Record<string, string> = {
  intro: '入门',
  intermediate: '进阶',
  advanced: '高级',
};
