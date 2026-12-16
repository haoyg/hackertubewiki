import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
import {articles, faq, updated} from '../lib/content.ts';
import {staticPages} from '../lib/pages.ts';
import {articles as zhArticles, faq as zhFaq} from '../lib/zh/content.ts';
import {zhStaticPages} from '../lib/zh/pages.ts';
import {buildTopicPages, rankingKinds, topicSubtitle, topicTitle} from '../lib/zh/meta.ts';
import {
  buildTopicPages as buildEnTopicPages,
  rankingKinds as enRankingKinds,
  topicSubtitle as enTopicSubtitle,
  topicTitle as enTopicTitle,
} from '../lib/en/meta.ts';
import {readFileSync} from 'node:fs';

const derived = JSON.parse(readFileSync(new URL('../data/derived.json', import.meta.url), 'utf8'));
const featuredVideos = [
  ...derived.rankings.mostRecommended,
  ...derived.rankings.mostDiscussed.filter(
    video => !derived.rankings.mostRecommended.some(other => other.vid === video.vid),
  ),
];
const channelNotes = JSON.parse(readFileSync(new URL('../data/channel-notes.json', import.meta.url), 'utf8'));
const channelList = Object.entries(channelNotes)
  .map(([channel, note]) => {
    const videos = new Map();
    for (const category of derived.categories) {
      for (const video of category.videos) {
        if (video.channel === channel && !videos.has(video.vid)) videos.set(video.vid, video);
      }
    }
    const list = [...videos.values()].sort((a, b) => b.score - a.score);
    return {
      channel,
      slug: channel.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, ''),
      count: list.length,
      top: list[0],
    };
  })
  .filter(row => row.count >= 10)
  .sort((a, b) => b.count - a.count);
const topicPages = buildTopicPages(derived);
const enTopicPages = buildEnTopicPages(derived);

const W = 1200;
const H = 630;
const NAVY = '#10243b';
const LINE = '#28415e';
const ACCENT = '#80baff';
const TEXT = '#ffffff';
const MUTED = '#b7c9df';
const FONT = 'Arial, Helvetica, "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const isWide = ch => /[ᄀ-ᅟ⺀-꓏가-힣豈-﫿︰-﹏＀-｠￠-￦]/.test(ch);

/** Approximate advance width of a string at a given font size. */
function measure(text, size) {
  let width = 0;
  for (const ch of text) {
    if (ch === ' ') width += size * 0.28;
    else if (isWide(ch)) width += size;
    else if (/[A-Z0-9@#%&]/.test(ch)) width += size * 0.62;
    else width += size * 0.53;
  }
  return width;
}

/**
 * Greedy wrap that understands Chinese: each wide character is its own unit,
 * Latin words stay whole. Wrapping on whitespace alone would put a whole
 * Chinese title on one line.
 */
function wrap(text, size, maxWidth, maxLines) {
  const units = [];
  for (const word of String(text).split(/\s+/)) {
    if (!word) continue;
    let buffer = '';
    for (const ch of word) {
      if (isWide(ch)) {
        if (buffer) {
          units.push(buffer);
          buffer = '';
        }
        units.push(ch);
      } else {
        buffer += ch;
      }
    }
    if (buffer) units.push(buffer);
  }

  const lines = [];
  let line = '';
  let truncated = false;
  for (let i = 0; i < units.length; i++) {
    const unit = units[i];
    const candidate = line ? line + (isWide(unit) ? '' : ' ') + unit : unit;
    if (measure(candidate, size) <= maxWidth || !line) {
      line = candidate;
    } else {
      lines.push(line);
      line = unit;
      if (lines.length === maxLines) {
        // The rest of the text does not fit in the available lines.
        truncated = i < units.length - 1;
        break;
      }
    }
  }
  if (line && lines.length < maxLines) lines.push(line);

  if (truncated && lines.length) {
    // Mark the cut and keep the last line inside the frame. The string has to
    // be rebuilt on every step; a slice does not change the string it comes
    // from.
    let last = lines[lines.length - 1];
    while (last.length > 1 && measure(last + '…', size) > maxWidth) {
      last = last.slice(0, -1);
    }
    lines[lines.length - 1] = last.trimEnd() + '…';
  }
  return lines;
}

function svg({title, subtitle, kicker = 'HACKERTUBE WIKI'}) {
  const titleLines = wrap(title, 64, 1040, 2);
  const titleTop = titleLines.length > 1 ? 250 : 285;
  const titleMarkup = titleLines
    .map(
      (l, i) =>
        `<text x="80" y="${titleTop + i * 78}" fill="${TEXT}" font-size="64" font-weight="bold" font-family='${FONT}'>${esc(l)}</text>`,
    )
    .join('');
  const subLines = wrap(subtitle, 26, 1040, 2);
  const subMarkup = subLines
    .map(
      (l, i) =>
        `<text x="80" y="${455 + i * 38}" fill="${MUTED}" font-size="26" font-family='${FONT}'>${esc(l)}</text>`,
    )
    .join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
<rect width="${W}" height="${H}" fill="${NAVY}"/>
<path d="M850 0v630M0 490h1200" stroke="${LINE}" stroke-width="1"/>
<rect x="80" y="85" width="64" height="6" fill="${ACCENT}"/>
<text x="80" y="170" fill="${ACCENT}" font-size="26" letter-spacing="3" font-family='${FONT}'>${esc(kicker)}</text>
${titleMarkup}
${subMarkup}
<text x="80" y="575" fill="${ACCENT}" font-size="24" font-family='${FONT}'>hackertube.wiki</text>
</svg>`;
}

const factLine = page => {
  if (!page || !page.facts || page.facts.length === 0) return 'An independent, source-backed guide to HackerTube.';
  return page.facts.slice(0, 3).map(f => f.value).join('  ·  ');
};

const zhFactLine = page => {
  if (!page || !page.facts || page.facts.length === 0) return 'HackerTube 的独立中文指南';
  return page.facts.slice(0, 3).map(f => f.value).join('  ·  ');
};

const targets = [
  {file: 'public/og.png', title: 'HackerTube Wiki', subtitle: 'The independent HackerTube knowledge guide', kicker: 'THE INDEPENDENT GUIDE'},
  ...Object.entries(articles).map(([slug, page]) => ({file: `public/og/${slug}.png`, title: page.title, subtitle: factLine(page)})),
  {file: 'public/og/faq.png', title: faq.title, subtitle: factLine(faq)},
  ...Object.entries(staticPages).map(([slug, page]) => ({file: `public/og/${slug}.png`, title: page.title, subtitle: page.answer})),

  {file: 'public/og/zh.png', title: 'HackerTube 是什么', subtitle: '中文指南 · 数据榜单 · 开放数据集', kicker: 'HACKERTUBE 中文站'},
  ...Object.entries(zhArticles).map(([slug, page]) => ({file: `public/og/zh-${slug}.png`, title: page.title, subtitle: zhFactLine(page)})),
  {file: 'public/og/zh-faq.png', title: zhFaq.title, subtitle: zhFactLine(zhFaq)},
  ...Object.entries(zhStaticPages).map(([slug, page]) => ({file: `public/og/zh-${slug}.png`, title: page.title, subtitle: page.answer})),
  {file: 'public/og/zh-dataset.png', title: 'HackerTube 开放数据集怎么用', subtitle: '文件结构 · 字段说明 · 语义搜索 · 二次开发', kicker: 'HACKERTUBE 开放数据集'},
  {file: 'public/og/zh-topics.png', title: 'HackerTube 主题目录', subtitle: `${derived.stats.areas} 个领域 · ${derived.stats.categories} 个主题分类`, kicker: 'HACKERTUBE 数据主题'},
  ...topicPages.map(page => ({
    file: `public/og/zh-topic-${page.slug}.png`,
    title: topicTitle(page),
    subtitle: topicSubtitle(page),
    kicker: page.kind === 'area' ? 'HACKERTUBE 数据主题' : 'HACKERTUBE 主题分类',
  })),
  {file: 'public/og/topics.png', title: 'Every HackerTube topic', subtitle: `${derived.stats.areas} areas · ${derived.stats.categories} categories`, kicker: 'HACKERTUBE DATA TOPICS'},
  {file: 'public/og/dataset.png', title: 'The HackerTube open dataset', subtitle: 'The files · the score formula · semantic search', kicker: 'HACKERTUBE OPEN DATA'},
  {file: 'public/og/rankings.png', title: 'HackerTube leaderboards', subtitle: 'Recommendation strength · discussion · channels · years', kicker: 'HACKERTUBE LEADERBOARDS'},
  ...enRankingKinds.map(kind => ({
    file: `public/og/ranking-${kind.slug}.png`,
    title: kind.title,
    subtitle: kind.description,
    kicker: 'HACKERTUBE LEADERBOARDS',
  })),
  ...enTopicPages.map(page => ({
    file: `public/og/topic-${page.slug}.png`,
    title: enTopicTitle(page),
    subtitle: enTopicSubtitle(page),
    kicker: page.kind === 'area' ? 'HACKERTUBE DATA TOPICS' : 'HACKERTUBE CATEGORY',
  })),
  {file: 'public/og/zh-rankings.png', title: 'HackerTube 数据榜单', subtitle: '推荐强度 · 讨论度 · 频道 · 年份分布', kicker: 'HACKERTUBE 数据榜单'},
  ...rankingKinds.map(kind => ({
    file: `public/og/zh-ranking-${kind.slug}.png`,
    title: kind.title,
    subtitle: kind.description,
    kicker: 'HACKERTUBE 数据榜单',
  })),
  {file: 'public/og/channels.png', title: `The ${channelList.length} most recommended channels`, subtitle: 'Which channels Hacker News recommends — and which of their talks score highest', kicker: 'HACKERTUBE CHANNELS'},
  {file: 'public/og/zh-channels.png', title: `最常被推荐的 ${channelList.length} 个频道`, subtitle: 'Hacker News 推荐了哪些频道 · 它们哪场演讲得分最高', kicker: 'HACKERTUBE 频道'},
  ...channelList.map(row => ({
    file: `public/og/channel-${row.slug}.png`,
    title: row.channel,
    subtitle: `${row.count} videos in the dataset · top: ${row.top?.title ?? ''}`,
    kicker: 'HACKERTUBE CHANNEL',
  })),
  ...channelList.map(row => ({
    file: `public/og/zh-channel-${row.slug}.png`,
    title: row.channel,
    subtitle: `数据集收录 ${row.count} 场视频 · 最高分：${row.top?.title ?? ''}`,
    kicker: 'HACKERTUBE 频道',
  })),
  {file: 'public/og/videos.png', title: `The ${featuredVideos.length} strongest videos`, subtitle: 'One page each · the score · the Hacker News comments', kicker: 'HACKERTUBE VIDEOS'},
  {file: 'public/og/zh-videos.png', title: `最强的 ${featuredVideos.length} 个视频`, subtitle: '每个视频一页 · 推荐分 · HN 评论', kicker: 'HACKERTUBE 视频'},
  ...featuredVideos.map(video => ({
    file: `public/og/video-${video.vid}.png`,
    title: video.title,
    subtitle: `${video.channel}${video.year ? ` · ${video.year}` : ''} · score ${video.score} · ${video.mentions} HN comments`,
    kicker: 'HACKERTUBE VIDEO',
  })),
  ...featuredVideos.map(video => ({
    file: `public/og/zh-video-${video.vid}.png`,
    title: video.title,
    subtitle: `${video.channel}${video.year ? ` · ${video.year}` : ''} · score ${video.score} · ${video.mentions} 条 HN 评论`,
    kicker: 'HACKERTUBE 视频',
  })),
];

await mkdir('public/og', {recursive: true});
for (const target of targets) {
  await sharp(Buffer.from(svg(target))).png({compressionLevel: 9}).toFile(target.file);
}
console.log(`OG images generated (${targets.length}) at ${updated}`);
