import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../../lib/site';
import {derived} from '../../../../lib/zh/topics';
import {ZhBreadcrumb} from '../parts';

const title = 'HackerTube 数据榜单：推荐强度、讨论度、频道与年份分布';
const description = `基于官方开放数据集的五个 HackerTube 榜单：推荐强度前 60、讨论度前 60、高产频道、首次出现年份分布与最近仍在被推荐的内容。数据截至 ${derived.generated}。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/zh/rankings/',
    languages: {en: '/rankings/', 'zh-Hans': '/zh/rankings/', 'x-default': '/rankings/'},
  },
  openGraph: {
    type: 'website',
    url: '/zh/rankings/',
    title,
    description,
    images: [{url: '/og/zh-rankings.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/zh-rankings.png'],
  },
};

const entries = [
  {
    href: '/zh/rankings/most-recommended/',
    label: '推荐最多',
    text: '得分最高的 60 个视频。score 是被推荐的月份数，强推荐额外加权——这是 HackerTube 自己的核心排序逻辑。',
  },
  {
    href: '/zh/rankings/most-discussed/',
    label: '讨论最多',
    text: '在 Hacker News 上被提及次数最多的 60 个视频，反映话题热度而不是推荐强度。',
  },
  {
    href: '/zh/rankings/top-channels/',
    label: '高产频道',
    text: '收录视频最多的 YouTube 频道，附累计推荐分。反复被 HN 推荐的频道会排在前面。',
  },
  {
    href: '/zh/rankings/by-year/',
    label: '年份分布',
    text: '视频首次被推荐年份的完整分布，从 2007 年一直到 2026 年。',
  },
  {
    href: '/zh/rankings/recent/',
    label: '最近活跃',
    text: '2025 年之后仍在 Hacker News 上被推荐或被讨论的内容。',
  },
];

export default function ZhRankingsIndex() {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/zh/rankings/#page`,
    url: `${siteUrl}/zh/rankings/`,
    name: title,
    description,
    inLanguage: 'zh-CN',
    isPartOf: {'@id': `${siteUrl}/#website`},
    publisher: {'@id': `${siteUrl}/#organization`},
    dateModified: derived.generated,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: entries.length,
      itemListElement: entries.map((entry, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: entry.label,
        url: `${siteUrl}${entry.href}`,
      })),
    },
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <ZhBreadcrumb items={[['首页', '/zh/'], ['榜单', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 数据榜单</p>
        <h1>HackerTube 数据榜单</h1>
        <p className="lead">
          全部榜单由同一份公开数据集生成，因此可以横向比较，也可以自己下载复现。
          数字都标注了数据集的生成日期。
        </p>
        <p className="fine">
          HackerTube Wiki 编辑部 · 数据集生成于 {derived.generated}
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>榜单</strong>
          {entries.map(entry => (
            <a key={entry.href} href={entry.href}>
              {entry.label}
            </a>
          ))}
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>
              HackerTube 的推荐强度来自 Hacker News 上不同用户在不同月份的推荐次数，
              强推荐额外加权；讨论度、频道产量和年份分布都是同一份 ODC-By 1.0 数据集里的原始字段。
            </p>
          </div>
          {entries.map(entry => (
            <section key={entry.href}>
              <h2>
                <Link href={entry.href}>{entry.label}</Link>
              </h2>
              <p>{entry.text}</p>
            </section>
          ))}
          <section className="editorNote">
            <h2>数据来源</h2>
            <p>
              HackerTube 官方开放数据集（ODC-By 1.0），生成于 {derived.generated}，见{' '}
              <a href={derived.source}>hackertube.org/data</a>。用法说明见{' '}
              <Link href="/zh/dataset/">数据集怎么用</Link>。得分最高的那些视频另有{' '}
              <Link href="/zh/videos/">单独的页面</Link>。
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
