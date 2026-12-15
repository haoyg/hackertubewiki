import raw from '../../data/derived.json';
import {
  areaCategories as areaCategoriesOf,
  areaTopics as areaTopicsOf,
  buildTopicPages,
  contentTypeLabel,
  levelLabel,
  publishedCategories as publishedCategoriesOf,
  topicDescription as topicDescriptionOf,
  topicTitle as topicTitleOf,
  topicFaqs as topicFaqsOf,
  topicFacts as topicFactsOf,
} from './meta';
import type {AreaRow, CategoryRow, Derived, TopicPage, Video} from './meta';

/**
 * Derived view over the official ODC-By open dataset.
 *
 * `data/derived.json` is produced by `scripts/build-data.mjs` from the files
 * published at https://hackertube.org/data. It is a committed aggregate, not
 * a copy of the raw export: the numbers on the topic pages are all traceable
 * to the official rows.
 */
export const derived = raw as unknown as Derived;

export const areas = derived.areas;
export const categories = derived.categories;
export const rankings = derived.rankings;

export const areaBySlug = new Map(areas.map(a => [a.slug, a]));
export const categoryBySlug = new Map(categories.map(c => [c.slug, c]));

/** Every category that has its own page, most populated first. */
export const publishedCategories = publishedCategoriesOf(derived);

export const topicPages: TopicPage[] = buildTopicPages(derived);

export const topicBySlug = new Map(topicPages.map(page => [page.slug, page]));

export const areaTopics = (areaId: string) => areaTopicsOf(derived, areaId);
export const areaCategories = (areaId: string) => areaCategoriesOf(derived, areaId);

export const topicTitle = (page: TopicPage) => topicTitleOf(page);
export const topicDescription = (page: TopicPage, areaCategoryNames: string[] = []) =>
  topicDescriptionOf(page, areaCategoryNames);

export {contentTypeLabel, levelLabel};
export const topicFacts = topicFactsOf;
export const topicFaqs = topicFaqsOf;
export type {AreaRow, CategoryRow, Derived, TopicPage, Video};
