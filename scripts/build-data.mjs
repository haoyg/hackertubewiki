/**
 * Derives the compact dataset that feeds the topic and leaderboard pages from
 * the official ODC-By open dataset (https://hackertube.org/data).
 *
 * The raw export is ~43 MB. Only aggregates are committed, so the repository
 * stays reviewable while the pages can still quote real numbers.
 *
 * Usage:
 *   node scripts/build-data.mjs [--data-dir <path>]
 *
 * The data directory holds the files downloaded from
 * https://hackertube.org/download/<file>: videos.jsonl, mentions.jsonl and
 * taxonomy.json. It lives outside the repository and is never committed.
 */
import {readFileSync, writeFileSync, mkdirSync, existsSync} from 'node:fs';
import {join, resolve} from 'node:path';

const argv = process.argv.slice(2);
const dataDirFlag = argv.indexOf('--data-dir');
const dataDir = resolve(
  dataDirFlag >= 0 ? argv[dataDirFlag + 1] : process.env.HT_DATA_DIR ?? '../ht-data',
);
const outFile = resolve(process.cwd(), 'data/derived.json');

if (!existsSync(join(dataDir, 'videos.jsonl'))) {
  console.error(`videos.jsonl not found in ${dataDir}`);
  process.exit(1);
}

const taxonomy = JSON.parse(readFileSync(join(dataDir, 'taxonomy.json'), 'utf8'));
const zh = existsSync(join(dataDir, 'taxonomy.zh.json'))
  ? JSON.parse(readFileSync(join(dataDir, 'taxonomy.zh.json'), 'utf8'))
  : null;

/** Duplicate uploads share a normalized title; the official data notes this. */
function normalizeTitle(title) {
  return title
    .toLowerCase()
    .replace(/[‘’“”]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const videos = [];
const seenTitles = new Set();
let duplicateRows = 0;

for (const line of readFileSync(join(dataDir, 'videos.jsonl'), 'utf8').split('\n')) {
  if (!line.trim()) continue;
  const row = JSON.parse(line);
  const key = normalizeTitle(row.title);
  if (seenTitles.has(key)) {
    duplicateRows += 1;
    continue;
  }
  seenTitles.add(key);
  videos.push(row);
}

// Event-only uploads are hidden by default on the official site.
const evergreen = videos.filter((v) => v.shelf_life !== 'news');

const areaById = new Map();
const categoryById = new Map();
for (const area of taxonomy.areas) {
  areaById.set(area.id, area);
  for (const category of area.categories) {
    categoryById.set(category.id, {...category, areaId: area.id});
  }
}

function record(row) {
  const quote = row.quote?.text
    ? {
        text: row.quote.text,
        commentId: row.quote.hn_comment_id,
        year: row.quote.year,
        url: row.quote.hn_comment_id
          ? `https://news.ycombinator.com/item?id=${row.quote.hn_comment_id}`
          : null,
      }
    : null;
  return {
    vid: row.vid,
    title: row.title,
    channel: row.channel,
    url: row.url,
    year: row.hn?.first_year ?? null,
    lastYear: row.hn?.last_year ?? null,
    score: row.score ?? 0,
    mentions: row.hn?.mentions ?? 0,
    recommenders: row.hn?.recommenders ?? 0,
    recMonths: row.hn?.rec_months ?? 0,
    strongRecs: row.hn?.strong_recs ?? 0,
    stances: row.hn?.stances ?? {},
    contentType: row.content_type ?? null,
    level: row.level ?? null,
    shelfLife: row.shelf_life ?? null,
    primaryTopic: row.primary_topic ?? null,
    why: row.why_hn ?? null,
    quote,
    categories: (row.categories ?? []).map((c) => c.id).filter((id) => categoryById.has(id)),
  };
}

/** Videos a topic page can list: recommended at least once, most recommended first. */
function isRecommended(video) {
  const stances = video.hn?.stances ?? {};
  return (stances.rec ?? 0) > 0 || (stances.strong_rec ?? 0) > 0;
}

const sorted = [...evergreen].sort((a, b) => {
  if (b.score !== a.score) return b.score - a.score;
  return (b.hn?.mentions ?? 0) - (a.hn?.mentions ?? 0);
});

const categoryRows = [...categoryById.values()].map((category) => {
  const members = sorted.filter((v) => (v.categories ?? []).some((c) => c.id === category.id));
  const recommended = members.filter(isRecommended);
  const list = (recommended.length ? recommended : members).slice(0, 60);
  // Per-category facts, so every page can carry its own observations instead
  // of a sentence that only repeats the name.
  const channelCounts = new Map();
  for (const video of members) {
    if (!video.channel) continue;
    channelCounts.set(video.channel, (channelCounts.get(video.channel) ?? 0) + 1);
  }
  const topChannels = [...channelCounts.entries()]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([channel, count]) => ({channel, count}));
  const years = yearHistogram(members);
  const peakYear = years.length ? years.reduce((a, b) => (b.count > a.count ? b : a)) : null;
  return {
    id: category.id,
    name: category.name,
    slug: zh?.categories?.[category.id]?.slug ?? category.id,
    areaId: category.areaId,
    areaName: areaById.get(category.areaId)?.name ?? category.areaId,
    description: category.description ?? null,
    videoCount: members.length,
    recommendedCount: recommended.length,
    topChannels,
    peakYear,
    videos: list.map(record),
  };
});

const areaRows = taxonomy.areas.map((area) => {
  const members = sorted.filter((v) =>
    (v.categories ?? []).some((c) => categoryById.get(c.id)?.areaId === area.id),
  );
  const categoryIds = area.categories.map((c) => c.id);
  return {
    id: area.id,
    name: area.name,
    slug: zh?.areas?.[area.id]?.slug ?? area.id,
    categories: categoryIds,
    videoCount: members.length,
    recommendedCount: members.filter(isRecommended).length,
    topVideos: members.slice(0, 40).map(record),
    years: yearHistogram(members),
  };
});

function yearHistogram(rows) {
  const counts = new Map();
  for (const row of rows) {
    const year = row.hn?.first_year;
    if (!year) continue;
    counts.set(year, (counts.get(year) ?? 0) + 1);
  }
  return [...counts.entries()]
    .sort((a, b) => a[0] - b[0])
    .map(([year, count]) => ({year, count}));
}

const channelCounts = new Map();
const channelScores = new Map();
for (const video of sorted) {
  if (!video.channel) continue;
  channelCounts.set(video.channel, (channelCounts.get(video.channel) ?? 0) + 1);
  channelScores.set(video.channel, (channelScores.get(video.channel) ?? 0) + (video.score ?? 0));
}

const typeCounts = new Map();
const levelCounts = new Map();
for (const video of sorted) {
  if (video.content_type) typeCounts.set(video.content_type, (typeCounts.get(video.content_type) ?? 0) + 1);
  if (video.level) levelCounts.set(video.level, (levelCounts.get(video.level) ?? 0) + 1);
}

// A category becomes its own page when it holds enough material for one. A
// page for a category with two videos would be thin content, so the rule is a
// floor on the number of videos rather than a fixed count of pages.
//   HT_MIN_CATEGORY_VIDEOS: the floor (default 10)
//   HT_PUBLISHED_CATEGORIES: an upper cap on the number of pages (default 150)
const MIN_CATEGORY_VIDEOS = Number(process.env.HT_MIN_CATEGORY_VIDEOS ?? 10);
const PUBLISHED_CATEGORIES = Number(process.env.HT_PUBLISHED_CATEGORIES ?? 150);
const bySize = [...categoryRows].sort((a, b) => b.videoCount - a.videoCount);
const publishedIds = new Set(
  bySize
    .filter(c => c.videoCount >= MIN_CATEGORY_VIDEOS)
    .slice(0, PUBLISHED_CATEGORIES)
    .map(c => c.id),
);

// The official taxonomy only ships an English description per category. The
// Chinese translations are maintained in the repository, keyed by category id,
// so every published page carries its own prose instead of a template.
const zhDescriptionsPath = join(process.cwd(), 'data', 'category-descriptions.zh.json');
const zhDescriptions = existsSync(zhDescriptionsPath)
  ? JSON.parse(readFileSync(zhDescriptionsPath, 'utf8'))
  : {};
const missingTranslations = categoryRows
  .filter(c => publishedIds.has(c.id) && !zhDescriptions[c.id])
  .map(c => c.id);

const slugs = new Set();
for (const row of [...areaRows, ...categoryRows]) {
  if (slugs.has(row.slug)) {
    console.error(`duplicate slug: ${row.slug}`);
    process.exit(1);
  }
  slugs.add(row.slug);
}

const derived = {
  generated: '2026-10-31',
  source: 'https://hackertube.org/data',
  license: 'ODC-By 1.0',
  stats: {
    totalRows: videos.length,
    duplicateRows,
    evergreen: evergreen.length,
    news: videos.length - evergreen.length,
    recommended: evergreen.filter(isRecommended).length,
    areas: taxonomy.areas.length,
    categories: categoryById.size,
  },
  areas: areaRows.map((area) => ({
    ...area,
    nameZh: zh?.areas?.[area.id]?.name ?? null,
    descriptionZh: zh?.areas?.[area.id]?.description ?? null,
  })),
  categories: categoryRows.map((category) => ({
    ...category,
    nameZh: zh?.categories?.[category.id]?.name ?? null,
    areaNameZh: zh?.areas?.[category.areaId]?.name ?? null,
    descriptionZh: zhDescriptions[category.id] ?? null,
    published: publishedIds.has(category.id),
  })),
  rankings: {
    mostRecommended: sorted.filter(isRecommended).slice(0, 60).map(record),
    mostDiscussed: [...evergreen]
      .sort((a, b) => (b.hn?.mentions ?? 0) - (a.hn?.mentions ?? 0))
      .slice(0, 60)
      .map(record),
    topChannels: [...channelCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 80)
      .map(([channel, count]) => ({channel, count, score: channelScores.get(channel) ?? 0})),
    byYear: yearHistogram(evergreen),
    byContentType: [...typeCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([type, count]) => ({type, count})),
    byLevel: [...levelCounts.entries()]
      .sort((a, b) => b[1] - a[1])
      .map(([level, count]) => ({level, count})),
    recent: [...evergreen]
      .filter((v) => (v.hn?.last_year ?? 0) >= 2025)
      .sort((a, b) => (b.hn?.last_year ?? 0) - (a.hn?.last_year ?? 0) || b.score - a.score)
      .slice(0, 60)
      .map(record),
  },
};

mkdirSync(join(process.cwd(), 'data'), {recursive: true});
writeFileSync(outFile, JSON.stringify(derived, null, 0));

const bytes = readFileSync(outFile).length;
console.log(
  `wrote ${outFile} (${(bytes / 1024).toFixed(0)} KB) — ${derived.stats.evergreen} evergreen videos, ` +
    `${derived.stats.recommended} recommended, ${derived.areas.length} areas, ${derived.categories.length} categories, ` +
    `${publishedIds.size} published topic pages`,
);
if (missingTranslations.length) {
  console.warn(
    `${missingTranslations.length} published categories have no Chinese description yet: ${missingTranslations.join(', ')}`,
  );
}
