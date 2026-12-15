/**
 * Data-free helpers for the English edition.
 *
 * The taxonomy ships one English description per category, so the English
 * topic pages use the official wording instead of a translation of it. The
 * types and the page builders come from `lib/topic-core.ts`, which the Chinese
 * edition uses as well.
 */

import {datasetDate} from '../topic-core.ts';
import type {AreaRow, CategoryRow, Derived, TopicPage, Video} from '../topic-core.ts';

export {datasetDate};
export type {AreaRow, CategoryRow, Derived, TopicPage, Video};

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
