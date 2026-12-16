import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../../lib/site';
import {derived} from '../../../../lib/zh/topics';
import {channelRows, zhChannelPath} from '../../../../lib/channels';
import {ZhBreadcrumb} from '../parts';

const title = `Hacker News 最常推荐的 ${channelRows.length} 个频道`;
const description = `HackerTube 开放数据集中视频最多的 ${channelRows.length} 个频道：每个频道有多少视频、多少条 Hacker News 评论提及，以及它们评价最高的视频是什么。数据生成于 ${derived.generated}。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/zh/channels/',
    languages: {en: '/channels/', 'zh-Hans': '/zh/channels/', 'x-default': '/channels/'},
  },
  openGraph: {
    type: 'website',
    url: '/zh/channels/',
    title,
    description,
    images: [{url: '/og/zh-channels.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/zh-channels.png'],
  },
};

export default function ZhChannelsIndex() {
  const faqs = [
    {
      question: '哪个频道在 HackerTube 数据集里视频最多？',
      answer: `${channelRows[0].channel}，共 ${channelRows[0].videos.length} 场。其中 ${
        channelRows[0].recommended
      } 场被 Hacker News 推荐过，合计 ${channelRows[0].mentions} 条标注评论。`,
    },
    {
      question: '一个频道页上有什么？',
      answer: '这个频道在数据集里的所有视频，按项目自己的推荐分排序，附上每个视频被推荐的月份数、相关 HN 标注评论、所属主题，以及一段关于这个频道本身的说明文字。排名足够高的视频另有单独一页。',
    },
    {
      question: '这些页面有英文版吗？',
      answer: '有。每个频道页都有英文版，数字完全相同，英文索引在 /channels/。两个版本互相链接，搜索引擎据此判断它们是同一页的两种语言版本。',
    },
    {
      question: '为什么只有这些频道，不是全部 1,900 个？',
      answer: '一个频道页要有内容可写才值得存在。这些是数据集中至少有十场视频的频道，名单长到值得一读；其余视频可以通过主题页与年份榜单浏览。',
    },
  ];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/zh/`},
          {'@type': 'ListItem', position: 2, name: '频道', item: `${siteUrl}/zh/channels/`},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/zh/channels/#faq`,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        mainEntity: faqs.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {'@type': 'Answer', text: item.answer},
        })),
      },
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/zh/channels/#page`,
        url: `${siteUrl}/zh/channels/`,
        name: title,
        description,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        dateModified: derived.generated,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: channelRows.length,
          itemListElement: channelRows.map((row, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: row.channel,
            url: `${siteUrl}${zhChannelPath(row.slug)}`,
          })),
        },
      },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <ZhBreadcrumb items={[['首页', '/zh/'], ['频道', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 频道</p>
        <h1>Hacker News 最常推荐的 {channelRows.length} 个频道</h1>
        <p className="lead">
          一个频道一页：这个频道是什么、它哪些视频被 Hacker News 反复推荐、拿到多少分、落在哪些主题里。所有数字都来自官方开放数据集。
        </p>
        <p className="fine">
          HackerTube 中文站编辑部 · 数据集生成于 {derived.generated} · 视频本身仍在 YouTube
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          <a href="#list">频道列表</a>
          <a href="#faq">常见问题</a>
          <a href="#sources">数据来源</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>
              这些是 HackerTube 数据集中至少收录十场视频的 {channelRows.length} 个频道。
              <Link href="/zh/rankings/top-channels/">频道榜单</Link>
              按数量给它们排名；这些页面补上的是每个频道做了什么、Hacker News 的评价如何。
            </p>
          </div>

          <section id="list">
            <h2>频道列表</h2>
            <div className="tableScroll">
              <table>
                <caption>数据集中视频最多的频道</caption>
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">频道</th>
                    <th scope="col">视频数</th>
                    <th scope="col">被推荐</th>
                    <th scope="col">HN 评论</th>
                    <th scope="col">评价最高的视频</th>
                  </tr>
                </thead>
                <tbody>
                  {channelRows.map((row, i) => (
                    <tr key={row.slug}>
                      <td className="num">{i + 1}</td>
                      <th scope="row">
                        <Link href={zhChannelPath(row.slug)}>{row.channel}</Link>
                      </th>
                      <td className="num">{row.videos.length}</td>
                      <td className="num">{row.recommended}</td>
                      <td className="num">{row.mentions}</td>
                      <td>{row.top.title}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="faq">
            <h2>关于这些页面的常见问题</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section id="sources" className="editorNote">
            <h2>数据来源</h2>
            <p>
              HackerTube 官方开放数据集（ODC-By 1.0），生成于 {derived.generated}，发布于{' '}
              <a href={derived.source}>hackertube.org/data</a>。数据怎么读见
              <Link href="/zh/dataset/">开放数据集页面</Link>。整份名单另有订阅源：
              <a href="/zh/channels/rss.xml">/zh/channels/rss.xml</a>。本页的英文版在{' '}
              <Link href="/channels/" lang="en">
                /channels/
              </Link>
              。
            </p>
          </section>

          <section>
            <h2>继续浏览</h2>
            <div className="related">
              <Link href="/zh/rankings/">全部榜单 →</Link>
              <Link href="/zh/videos/">最强的视频 →</Link>
              <Link href="/zh/topics/">按主题浏览 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
