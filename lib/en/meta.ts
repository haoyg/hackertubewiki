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

/**
 * English label for a content type from the official dataset.
 *
 * The dataset uses fourteen of them; a type missing from this table would be
 * printed raw on the page, in the middle of an English sentence.
 */
export const contentTypeLabel: Record<string, string> = {
  course: 'Course',
  talk: 'Talk',
  lecture: 'Lecture',
  demo: 'Demo',
  explainer: 'Explainer',
  tutorial: 'Tutorial',
  commentary: 'Commentary',
  interview: 'Interview',
  podcast: 'Podcast',
  comedy: 'Comedy',
  music: 'Music',
  documentary: 'Documentary',
  news: 'News',
  essay: 'Essay',
  entertainment: 'Entertainment',
  other: 'Other',
};

export const levelLabel: Record<string, string> = {
  intro: 'Intro',
  general: 'General',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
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
 * The five leaderboards, in English. The titles, descriptions and the
 * criterion wording live here so the page, the social image and the sitemap
 * all read the same strings.
 */
export const rankingKinds: RankingKind[] = [
  {
    slug: 'most-recommended',
    label: 'Most recommended',
    title: 'Most recommended HackerTube videos: the top 60 by recommendation strength',
    description: `The 60 HackerTube videos with the highest score in the official dataset. The score is the number of months a video was recommended, with strong recommendations weighted extra. Dataset dated ${datasetDate}.`,
    answer:
      'Recommendation strength is the signal HackerTube sorts by: the score counts the months in which a video was recommended, and a strong recommendation adds half a month. These are the 60 highest-scoring videos.',
    criterion:
      'score = the number of months the video was recommended + 0.5 × the number of those months with a strong recommendation. Only videos that at least one person recommended are listed.',
  },
  {
    slug: 'most-discussed',
    label: 'Most discussed',
    title: 'Most discussed HackerTube videos: the top 60 by Hacker News mentions',
    description: `The 60 HackerTube videos with the most labeled Hacker News comments, which measures how often a video was mentioned rather than how strongly it was recommended. Dataset dated ${datasetDate}.`,
    answer:
      'Discussion volume counts how often a video came up on Hacker News, not how strongly it was recommended. The dataset keeps at most 20 labeled comments per video, so this is a floor, not the full amount of discussion.',
    criterion:
      'mentions = the number of labeled Hacker News comments the dataset records for a video. At most 20 are kept per video, so the number is a lower bound rather than the whole discussion.',
  },
  {
    slug: 'top-channels',
    label: 'Top channels',
    title: 'Top HackerTube channels by number of videos in the dataset',
    description: `The YouTube channels with the most videos in HackerTube's dataset, with the total recommendation score of those videos. Dataset dated ${datasetDate}.`,
    answer:
      "HackerTube's selection comes from recommendations on Hacker News, so the channels that get recommended again and again rank near the top. These are the channels with the most videos in the dataset.",
    criterion:
      'The count is the number of video rows in the dataset (titles deduplicated, time-sensitive items removed); the score is the sum of those videos’ scores, which measures how densely a channel gets recommended.',
  },
  {
    slug: 'by-year',
    label: 'By year',
    title: 'HackerTube videos by year, from 2007 to today',
    description: `The full distribution of the years in which HackerTube videos were first recommended, from 2007 to 2026. Dataset dated ${datasetDate}.`,
    answer:
      'The videos HackerTube collects span 2007 to today. The recent years are well represented, so this is not only an archive of old material — it keeps taking in new content.',
    criterion:
      'Counted by the year a video was first recommended on Hacker News (first_year), each video counted once.',
  },
  {
    slug: 'recent',
    label: 'Recently active',
    title: 'HackerTube videos that are still being recommended right now',
    description: `The HackerTube videos that were still recommended or discussed on Hacker News after 2025. Dataset dated ${datasetDate}.`,
    answer:
      'This is the list of content that is still alive: the videos are not new, but they kept coming up in Hacker News recommendation threads over the last two years.',
    criterion:
      'Videos with last_year ≥ 2025 — that is, still recommended or mentioned in the last two years — ordered by the most recent year and then by score.',
  },
];

export const rankingBySlug = new Map(rankingKinds.map(k => [k.slug, k]));
