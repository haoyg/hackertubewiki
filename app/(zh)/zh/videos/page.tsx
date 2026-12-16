import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../../lib/site';
import {derived} from '../../../../lib/zh/topics';
import {featuredVideos, zhVideoPath} from '../../../../lib/video-pages';
import {ZhBreadcrumb} from '../parts';

const title = 'HackerTube 最强的 72 个视频，每个一页';
const description = `HackerTube 开放数据集中得分最高的 72 个视频，每个视频一页：讲的是什么、Hacker News 为什么推荐、它的 score 和人们留下的评论。数据截至 ${derived.generated}。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/zh/videos/',
    languages: {en: '/videos/', 'zh-Hans': '/zh/videos/', 'x-default': '/videos/'},
  },
  openGraph: {
    type: 'website',
    url: '/zh/videos/',
    title,
    description,
    images: [{url: '/og/zh-videos.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/zh-videos.png'],
  },
};

export default function ZhVideosIndex() {
  const faqs = [
    {
      question: 'HackerTube 上被推荐最多的视频是哪一个？',
      answer: `《${featuredVideos[0].title}》（${featuredVideos[0].channel}），score ${featuredVideos[0].score}：在 ${featuredVideos[0].recMonths} 个不同月份被推荐过，其中 ${featuredVideos[0].strongRecs} 个月是强推荐，另有 ${featuredVideos[0].mentions} 条标注的 Hacker News 评论。`,
    },
    {
      question: '什么是 HackerTube 视频页？',
      answer: '每一页收集官方开放数据集里关于某个视频的全部信息：讲的是什么、Hacker News 为什么推荐它、它的 score、被推荐的月份，以及人们留下的一条评论。视频本体仍然留在 YouTube，这些页面是基于公开数据集写成的说明。',
    },
    {
      question: '这些页面有英文版吗？',
      answer: '有。每个视频页都有英文版，数字完全相同，只是文字换成英文；本索引的英文版在 /videos/。两个版本互相标注为同一页面的中英文版本，搜索引擎据此区分语言而不是当成重复内容。',
    },
    {
      question: '为什么只有 72 个视频，不是全部六千多个？',
      answer: '这 72 个是项目自己排在前面的视频：Hacker News 推荐得最有力的那些，加上被讨论最多的那些。目录里的其它内容可以按主题浏览，榜单则按讨论度、频道和年份排序。',
    },
  ];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/zh/`},
          {'@type': 'ListItem', position: 2, name: '视频', item: `${siteUrl}/zh/videos/`},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/zh/videos/#faq`,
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
        '@id': `${siteUrl}/zh/videos/#page`,
        url: `${siteUrl}/zh/videos/`,
        name: title,
        description,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        dateModified: derived.generated,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: featuredVideos.length,
          itemListElement: featuredVideos.map((video, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: video.title,
            url: `${siteUrl}${zhVideoPath(video.vid)}`,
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
      <ZhBreadcrumb items={[['首页', '/zh/'], ['视频', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 视频</p>
        <h1>最强的 72 个视频</h1>
        <p className="lead">
          每个视频一页：讲的是什么、Hacker News 为什么反复推荐、它拿到的 score，以及人们留下的评论。
          每一页都写自官方开放数据集，所以数字任何人都能核对。
        </p>
        <p className="fine">
          HackerTube Wiki 编辑部 · 数据集生成于 {derived.generated} · 视频本体留在 YouTube
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          <a href="#list">榜单</a>
          <a href="#faq">常见问题</a>
          <a href="#sources">数据来源</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>
              这 72 个视频是 Hacker News 推荐得最有力、也被讨论最多的，按项目自己的 score 排序。score 统计的是
              被推荐的月份数，并给强推荐额外加权——这正是{' '}
              <Link href="/zh/rankings/most-recommended/">推荐强度榜</Link>背后的同一个信号。
            </p>
          </div>

          <section id="list">
            <h2>榜单</h2>
            <div className="tableScroll">
              <table>
                <caption>数据集中得分最高的 72 个视频</caption>
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">视频</th>
                    <th scope="col">频道</th>
                    <th scope="col">年份</th>
                    <th scope="col">score</th>
                    <th scope="col">HN 评论</th>
                  </tr>
                </thead>
                <tbody>
                  {featuredVideos.map((video, i) => (
                    <tr key={video.vid}>
                      <td className="num">{i + 1}</td>
                      <th scope="row">
                        <Link href={zhVideoPath(video.vid)}>{video.title}</Link>
                      </th>
                      <td>{video.channel}</td>
                      <td>{video.year ?? '—'}</td>
                      <td className="num">{video.score}</td>
                      <td className="num">{video.mentions}</td>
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
              HackerTube 官方开放数据集（ODC-By 1.0），生成于 {derived.generated}，见于{' '}
              <a href={derived.source}>hackertube.org/data</a>。怎么读这份数据写在{' '}
              <Link href="/zh/dataset/">数据集说明页</Link>。整份名单另有订阅源：
              <a href="/zh/videos/rss.xml">/zh/videos/rss.xml</a>。英文版索引见{' '}
              <Link href="/videos/" lang="en">
                /videos/
              </Link>
              。
            </p>
          </section>

          <section>
            <h2>继续浏览</h2>
            <div className="related">
              <Link href="/zh/channels/">按频道浏览 →</Link>
              <Link href="/zh/rankings/">全部榜单 →</Link>
              <Link href="/zh/topics/">按主题浏览 →</Link>
              <Link href="/zh/dataset/">数据集怎么用 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
