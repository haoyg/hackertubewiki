/**
 * Data-free helpers for the English edition.
 *
 * The taxonomy ships one English description per category, so the English
 * topic pages use the official wording instead of a translation of it. The
 * types and the page builders come from `lib/topic-core.ts`, which the Chinese
 * edition uses as well.
 */

import {datasetDate, topicFacts as topicFactsOf} from '../topic-core.ts';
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

/** Cut a description at a sentence end so a truncated one reads cleanly. */
const clamp = (text: string, max: number): string => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const stop = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('; '));
  return stop > max * 0.5 ? cut.slice(0, stop + 1) : cut;
};

export const topicName = (page: TopicPage): string =>
  page.kind === 'area'
    ? page.area.name
    : page.category!.name;

export const topicTitle = (page: TopicPage): string => {
  const isArea = page.kind === 'area';
  const name = topicName(page);
  const count = isArea ? page.area.videoCount : page.category!.videoCount;
  return isArea
    ? `${name} — ${count} HackerTube videos, ranked by recommendation strength`
    : `${name} — ${count} HackerTube videos ranked by recommendation strength`;
};

/**
 * The areas have no official English description — the taxonomy only carries
 * one per category — so the area description is built from the categories it
 * holds, which is a fact the dataset states.
 */
export const areaScope = (names: string[]): string => {
  if (names.length === 0) return '';
  const shown = names.slice(0, 4).join(', ');
  return ` It covers ${names.length} categories: ${shown}${names.length > 4 ? ', and more' : ''}.`;
};

export const topicDescription = (page: TopicPage, areaCategoryNames: string[] = []): string => {
  const isArea = page.kind === 'area';
  const name = topicName(page);
  const count = isArea ? page.area.videoCount : page.category!.videoCount;
  const recommended = isArea ? page.area.recommendedCount : page.category!.recommendedCount;
  if (isArea) {
    return `HackerTube's ${name} area holds ${count} videos, ${recommended} of them recommended on Hacker News.${areaScope(areaCategoryNames)} Full ranking, the original recommendation quotes and the year distribution. Dataset dated ${datasetDate}.`;
  }
  const scope = page.category!.description ? clamp(page.category!.description, 220) : '';
  return `HackerTube's ${name} category holds ${count} videos, ${recommended} of them recommended on Hacker News. ${scope} Ranked by recommendation strength, with the original recommendation quotes. Dataset dated ${datasetDate}.`;
};

/** A short line for the social image; the meta description is too long to read there. */
export const topicSubtitle = (page: TopicPage): string => {
  const isArea = page.kind === 'area';
  const name = topicName(page);
  const count = isArea ? page.area.videoCount : page.category!.videoCount;
  const recommended = isArea ? page.area.recommendedCount : page.category!.recommendedCount;
  return `${name} · ${count} videos · ${recommended} recommended on Hacker News`;
};

export type Faq = {question: string; answer: string};

/**
 * The questions the page answers about its own subject, in the shape people
 * actually ask them ("how many videos", "which one is the best"). Every answer
 * is built from the page's own rows, so it cannot contradict the tables above.
 */
export const topicFaqs = (page: TopicPage, facts: TopicFacts): Faq[] => {
  const isArea = page.kind === 'area';
  const name = topicName(page);
  const share = Math.round((facts.recommended / Math.max(facts.count, 1)) * 100);
  const items: Faq[] = [
    {
      question: `How many videos are in HackerTube's ${name} ${isArea ? 'area' : 'category'}?`,
      answer: `It holds ${facts.count} videos, and ${facts.recommended} of them were recommended by at least one Hacker News user — ${share}% of it. This page lists ${facts.listed} of them, ordered by recommendation strength (score).`,
    },
  ];
  if (facts.top) {
    items.push({
      question: `Which video in ${name} scores the highest?`,
      answer: `“${facts.top.title}” (${facts.top.channel}), score ${facts.top.score}: recommended in ${facts.top.recMonths} separate months, with ${facts.top.mentions} labeled Hacker News comments. The score is the number of months it was recommended in, plus half for every month it got a strong recommendation.`,
    });
  } else if (facts.videos.length) {
    const best = facts.videos[0];
    items.push({
      question: `Which video in the ${name} area scores the highest?`,
      answer: `“${best.title}” (${best.channel}), score ${best.score}: recommended in ${best.recMonths} separate months, with ${best.mentions} labeled Hacker News comments. This page lists the ${facts.listed} highest-scoring videos in the area.`,
    });
  }
  items.push({
    question: `When did the ${name} videos first show up on Hacker News?`,
    answer: `The earliest is ${facts.firstYear ?? '—'} and the latest ${facts.lastYear ?? '—'}. The peak year for first-time recommendations is ${facts.peak?.year ?? '—'}, with ${facts.peak?.count ?? 0} videos in it.`,
    });
  items.push({
    question: 'Where do these numbers come from, and can I check them myself?',
    answer: `All of them come from the official HackerTube open dataset (ODC-By 1.0, generated ${datasetDate}). The counting rules are at the end of the page: titles are deduplicated, items marked shelf_life: news are excluded as time-sensitive, and only videos that somebody recommended are counted. Every figure can be found in the published rows.`,
  });
  return items;
};

/** English label for a content type from the official dataset. */
export const contentTypeLabel: Record<string, string> = {
  course: 'Course',
  talk: 'Talk',
  essay: 'Essay',
  documentary: 'Documentary',
  demo: 'Demo',
  interview: 'Interview',
  music: 'Music',
  entertainment: 'Entertainment',
};

export const levelLabel: Record<string, string> = {
  intro: 'Intro',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
};
