import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
import {articles, faq, updated} from '../lib/content.ts';
import {staticPages} from '../lib/pages.ts';

const W = 1200;
const H = 630;
const NAVY = '#10243b';
const LINE = '#28415e';
const ACCENT = '#80baff';
const TEXT = '#ffffff';
const MUTED = '#b7c9df';
const FONT = 'Arial, Helvetica, "Microsoft YaHei", "PingFang SC", "Noto Sans CJK SC", sans-serif';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Greedy wrap by an estimated average glyph width. */
function wrap(text, maxChars, maxLines) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? line + ' ' + word : word;
    if (candidate.length <= maxChars) {
      line = candidate;
    } else {
      if (line) lines.push(line);
      line = word;
      if (lines.length === maxLines) break;
    }
  }
  if (line && lines.length < maxLines) lines.push(line);
  if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
    lines[maxLines - 1] = lines[maxLines - 1].slice(0, Math.max(0, maxChars - 1)).trimEnd() + '…';
  }
  return lines;
}

function svg({title, subtitle, kicker = 'HACKERTUBE WIKI'}) {
  const titleLines = wrap(title, 30, 2);
  const titleTop = titleLines.length > 1 ? 250 : 285;
  const titleMarkup = titleLines
    .map((l, i) => `<text x="80" y="${titleTop + i * 78}" fill="${TEXT}" font-size="64" font-weight="bold" font-family='${FONT}'>${esc(l)}</text>`)
    .join('');
  const subLines = wrap(subtitle, 78, 2);
  const subMarkup = subLines
    .map((l, i) => `<text x="80" y="${455 + i * 38}" fill="${MUTED}" font-size="26" font-family='${FONT}'>${esc(l)}</text>`)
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

const targets = [
  {file: 'public/og.png', title: 'HackerTube Wiki', subtitle: 'The independent HackerTube knowledge guide', kicker: 'THE INDEPENDENT GUIDE'},
  ...Object.entries(articles).map(([slug, page]) => ({file: `public/og/${slug}.png`, title: page.title, subtitle: factLine(page)})),
  {file: 'public/og/faq.png', title: faq.title, subtitle: factLine(faq)},
  ...Object.entries(staticPages).map(([slug, page]) => ({file: `public/og/${slug}.png`, title: page.title, subtitle: page.answer})),
];

await mkdir('public/og', {recursive: true});
for (const target of targets) {
  await sharp(Buffer.from(svg(target))).png({compressionLevel: 9}).toFile(target.file);
  console.log('generated', target.file);
}
console.log('OG images generated at', updated);
