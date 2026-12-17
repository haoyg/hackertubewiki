/**
 * Data-free helpers for the Chinese site.
 *
 * The types and the page builders come from `lib/topic-core.ts`, which the
 * English edition uses as well; only the wording below is Chinese.
 */

import {
  buildTopicPages as buildTopicPagesOf,
  datasetDate,
  publishedCategories as publishedCategoriesOf,
  areaCategories as areaCategoriesOf,
  areaTopics as areaTopicsOf,
  topicFacts as topicFactsOf,
} from '../topic-core.ts';
import type {
  AreaRow,
  CategoryRow,
  Derived,
  TopicFacts,
  TopicPage,
  Video,
} from '../topic-core.ts';

export {datasetDate};
export type {AreaRow, CategoryRow, Derived, TopicFacts, TopicPage, Video};
export const topicFacts = topicFactsOf;

export const publishedCategories = publishedCategoriesOf;
export const areaTopics = areaTopicsOf;
export const areaCategories = areaCategoriesOf;
export const buildTopicPages = buildTopicPagesOf;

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

/**
 * End a fragment with exactly one full stop.
 *
 * The taxonomy descriptions already end with `。`, so appending another one
 * would leave the sentence with a doubled mark — which is what a reader sees
 * in the meta description of 139 pages.
 */
const sentence = (text: string, max: number): string =>
  clamp(text, max).replace(/[。，、；]+$/, '') + '。';

export const topicDescription = (page: TopicPage): string => {
  const isArea = page.kind === 'area';
  const name = isArea
    ? page.area.nameZh ?? page.area.name
    : page.category!.nameZh ?? page.category!.name;
  const count = isArea ? page.area.videoCount : page.category!.videoCount;
  const recommended = isArea ? page.area.recommendedCount : page.category!.recommendedCount;
  if (isArea) {
    const scope = page.area.descriptionZh ? sentence(page.area.descriptionZh, 70) : '';
    return `HackerTube 在「${name}」领域收录了 ${count} 个视频，${recommended} 个被 Hacker News 用户明确推荐过。${scope}含完整排行、原始推荐语录与年份分布，数据截至 ${datasetDate}。`;
  }
  const scope = page.category!.descriptionZh ? sentence(page.category!.descriptionZh, 80) : '';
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

export type Faq = {question: string; answer: string};

/**
 * The questions the page answers about its own subject, written in the shape
 * people actually ask them ("有多少个", "最好的一个是哪个"). Every answer is
 * built from the page's own rows, so it cannot contradict the tables above.
 */
export const topicFaqs = (page: TopicPage, facts: TopicFacts): Faq[] => {
  const isArea = page.kind === 'area';
  const name = isArea
    ? page.area.nameZh ?? page.area.name
    : page.category!.nameZh ?? page.category!.name;
  const share = Math.round((facts.recommended / Math.max(facts.count, 1)) * 100);
  const items: Faq[] = [
    {
      question: `HackerTube 的「${name}」${isArea ? '领域' : '分类'}有多少个视频？`,
      answer: `共收录 ${facts.count} 个视频，其中 ${facts.recommended} 个至少被一位 Hacker News 用户明确推荐过，占 ${share}%。本页列出其中 ${facts.listed} 个，排序依据是推荐强度（score）。`,
    },
  ];
  if (facts.top) {
    items.push({
      question: `「${name}」里推荐强度最高的视频是哪一个？`,
      answer: `《${facts.top.title}》（${facts.top.channel}），score ${facts.top.score}：被推荐了 ${facts.top.recMonths} 个月，HN 标注讨论 ${facts.top.mentions} 条。score 的算法是「被推荐的月份数 + 0.5 × 出现过强推荐的月份数」。`,
    });
  } else if (facts.videos.length) {
    const best = facts.videos[0];
    items.push({
      question: `「${name}」领域里推荐强度最高的视频是哪一个？`,
      answer: `《${best.title}》（${best.channel}），score ${best.score}：被推荐了 ${best.recMonths} 个月，HN 标注讨论 ${best.mentions} 条。本页按推荐强度列出该领域得分最高的 ${facts.listed} 个视频。`,
    });
  }
  items.push({
    question: `「${name}」的视频最早从哪一年开始出现在 Hacker News 上？`,
    answer: `最早 ${facts.firstYear ?? '—'} 年，最晚 ${facts.lastYear ?? '—'} 年；被推荐的高峰在 ${facts.peak?.year ?? '—'} 年，那一年有 ${facts.peak?.count ?? 0} 个视频。`,
  });
  items.push({
    question: '这些数字是怎么统计出来的？可以自己核对吗？',
    answer: `全部来自 HackerTube 官方开放数据集（ODC-By 1.0，生成于 ${datasetDate}）。口径写在页面末尾：按标题去重、剔除 shelf_life 为 news 的时效性内容、只统计至少被推荐过一次的视频，因此每个数字都能在公开的原始行里找到。`,
  });
  return items;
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

/**
 * Chinese label for a content type from the official dataset.
 *
 * The dataset uses fourteen of them; a type missing from this table would be
 * printed raw on the page — an English word in the middle of a Chinese table.
 */
export const contentTypeLabel: Record<string, string> = {
  course: '系列课程',
  talk: '演讲 / 讲座',
  lecture: '课程讲座',
  demo: '演示',
  explainer: '讲解视频',
  tutorial: '教程',
  commentary: '观点评论',
  interview: '访谈',
  podcast: '播客',
  comedy: '喜剧',
  music: '音乐',
  documentary: '纪录片',
  news: '新闻',
  essay: '长文讲解',
  entertainment: '娱乐内容',
  other: '其他',
};

export const levelLabel: Record<string, string> = {
  intro: '入门',
  general: '通用',
  intermediate: '进阶',
  advanced: '高级',
};
