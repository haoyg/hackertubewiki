import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName} from '../../../../../lib/site';
import {derived, rankings} from '../../../../../lib/zh/topics';
import {rankingBySlug, rankingKinds} from '../../../../../lib/zh/meta';
import {QuoteList, VideoTable, ZhBreadcrumb} from '../../parts';
import {featuredPath} from '../../../../../lib/video-pages';
import {channelHref} from '../../../../../lib/channels';

export const dynamicParams = false;

export function generateStaticParams() {
  return rankingKinds.map(k => ({kind: k.slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{kind: string}>;
}): Promise<Metadata> {
  const {kind} = await params;
  const page = rankingBySlug.get(kind);
  if (!page) return {title: '榜单'};
  const image = {
    url: `/og/zh-ranking-${kind}.png`,
    width: 1200,
    height: 630,
    alt: `${page.title} — ${siteName}`,
  };
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/zh/rankings/${kind}/`,
      languages: {en: `/rankings/${kind}/`, 'zh-Hans': `/zh/rankings/${kind}/`, 'x-default': `/rankings/${kind}/`},
    },
    openGraph: {
      type: 'website',
      url: `/zh/rankings/${kind}/`,
      title: page.title,
      description: page.description,
      images: [image],
      siteName,
      locale: 'zh_CN',
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image.url],
    },
  };
}

export default async function ZhRankingPage({params}: {params: Promise<{kind: string}>}) {
  const {kind} = await params;
  const page = rankingBySlug.get(kind);
  if (!page) notFound();

  const url = `${siteUrl}/zh/rankings/${kind}/`;
  const isChannels = kind === 'top-channels';
  const isYear = kind === 'by-year';
  const list =
    kind === 'most-discussed'
      ? rankings.mostDiscussed
      : kind === 'recent'
        ? rankings.recent
        : rankings.mostRecommended;

  /**
   * 每个榜单自己回答的问题。答案由本页表格里的行生成，因此不会和上面的
   * 表格互相矛盾。
   */
  const sourceNote = `这些数字全部来自 HackerTube 官方开放数据集（ODC-By 1.0，生成于 ${derived.generated}）。口径写在页面末尾：按标题去重、剔除 shelf_life 为 news 的时效性内容、只统计至少被推荐过一次的视频，因此每个数字都能在公开的原始行里找到。`;
  const faqs: {question: string; answer: string}[] = isChannels
    ? [
        {
          question: '收录视频最多的 YouTube 频道是哪一个？',
          answer: `${rankings.topChannels[0].channel}，收录 ${rankings.topChannels[0].count} 个视频，累计推荐分 ${rankings.topChannels[0].score}。推荐分是这些视频 score 的总和。`,
        },
        {
          question: '频道的推荐分合计是什么意思？',
          answer: '是该频道所有视频 score 的总和。视频的 score 是被推荐的月份数，加上出现强推荐的月份数的一半，所以这个合计衡量的是频道「被推荐的密度」，而不是单纯的视频数量。',
        },
        {
          question: '频道榜是怎么统计的？',
          answer: '按数据集里的视频行数统计，标题重复的已合并，时效性内容已剔除。因此一个视频很多但没人推荐过的频道，可能排在视频较少、但推荐分很高的频道后面。',
        },
        {question: '这些数字可以自己核对吗？', answer: sourceNote},
      ]
    : isYear
      ? [
          {
            question: '哪一年被推荐的 HackerTube 视频最多？',
            answer: `${rankings.byYear.reduce((a, b) => (b.count > a.count ? b : a)).year} 年，共 ${rankings.byYear.reduce((a, b) => (b.count > a.count ? b : a)).count} 个视频。整个分布从 ${rankings.byYear[0].year} 年到 ${rankings.byYear[rankings.byYear.length - 1].year} 年。`,
        },
        {
          question: 'first_year 是什么意思？',
          answer: '指视频第一次在 Hacker News 上被推荐到的年份，而不是它上传到 YouTube 的年份。一场几年前讲的演讲如果 2025 年才第一次被推荐，就计入 2025 年。',
        },
        {
          question: 'HackerTube 只收老视频吗？',
          answer: '不是。近几年的数量并不低，说明它并不是只做老片归档，而是持续接纳新内容。',
        },
        {question: '这些数字可以自己核对吗？', answer: sourceNote},
      ]
      : kind === 'most-discussed'
        ? [
            {
              question: '在 Hacker News 上被提及最多的 HackerTube 视频是哪一个？',
              answer: `《${list[0].title}》（${list[0].channel}），${list[0].mentions} 条标注评论。数据集每个视频最多收录 20 条，这是它能记录的上限。`,
            },
            {
              question: '被讨论多和被推荐多是一回事吗？',
              answer: '不是。mentions 统计里包含 reference、joke、critical，不只是推荐。推荐强度榜用的是 score 字段，它统计的是视频被推荐的月份数。',
            },
            {
              question: '这个评论数是全部讨论量吗？',
              answer: '不是。数据集每个视频最多保留 20 条标注评论，所以这个数字是讨论量的下限，而不是全部。',
            },
            {question: '这些数字可以自己核对吗？', answer: sourceNote},
          ]
        : kind === 'recent'
          ? [
              {
                question: '最近还在被推荐的 HackerTube 视频里，得分最高的是哪个？',
                answer: `《${list[0].title}》（${list[0].channel}），score ${list[0].score}，最近一次被推荐是在 ${list[0].lastYear} 年。`,
              },
              {
                question: '这一榜的「最近」是怎么算的？',
                answer: 'last_year ≥ 2025 的视频，也就是最近两年里仍被推荐或被提及的。视频本身并不新。',
              },
              {
                question: '为什么老演讲还会出现在这里？',
                answer: '一场演讲发布多年之后仍然会被反复推荐，而 HackerTube 的信号正是奖励「跨月份持续被推荐」，而不是视频的新旧。一直能被翻出来的内容，正是这个信号要找的东西。',
              },
              {question: '这些数字可以自己核对吗？', answer: sourceNote},
            ]
          : [
              {
                question: '被推荐最多的 HackerTube 视频是哪一个？',
                answer: `《${list[0].title}》（${list[0].channel}），score ${list[0].score}：在 ${list[0].recMonths} 个不同月份被推荐过，其中 ${list[0].strongRecs} 个月是强推荐，共 ${list[0].mentions} 条标注评论。`,
              },
              {
                question: 'HackerTube 的 score 是怎么算的？',
                answer: 'score = 被推荐过的月份数 + 0.5 × 出现过强推荐的月份数。一个视频在 5 个不同月份被推荐、其中 2 个月是强推荐，score 就是 6。这是 HackerTube 自己的信号，不是本站另造的一套评分。',
              },
              {
                question: 'score 和评论数有什么区别？',
                answer: 'score 衡量的是推荐得有多广、持续了多久；评论数衡量的是有多少条标注评论，上限是每个视频 20 条。评论少但 score 高的视频，通常是被少量的人在很多不同月份里反复推荐的。',
              },
              {question: '这些数字可以自己核对吗？', answer: sourceNote},
            ];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/zh/`},
          {'@type': 'ListItem', position: 2, name: '榜单', item: `${siteUrl}/zh/rankings/`},
          {'@type': 'ListItem', position: 3, name: page.label, item: url},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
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
        '@id': url + '#page',
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        dateModified: derived.generated,
      },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <ZhBreadcrumb items={[['首页', '/zh/'], ['榜单', '/zh/rankings/'], [page.label, '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 数据榜单</p>
        <h1>{page.title}</h1>
        <p className="lead">{page.description}</p>
        <p className="fine">
          HackerTube Wiki 编辑部 · 数据集生成于 {derived.generated} · 排序口径见下
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          <a href="#list">榜单</a>
          <a href="#faq">常见问题</a>
          <a href="#method">排序口径</a>
          <a href="#sources">数据来源</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>{page.answer}</p>
          </div>

          <section id="list">
            <h2>{page.label}榜单</h2>
            {isChannels ? (
              <div className="tableScroll">
                <table>
                  <caption>收录视频最多的频道</caption>
                  <thead>
                    <tr>
                      <th scope="col">频道</th>
                      <th scope="col">收录数量</th>
                      <th scope="col">推荐分合计</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankings.topChannels.map(row => {
                      const href = channelHref(row.channel, 'zh');
                      return (
                      <tr key={row.channel}>
                        <th scope="row">
                          {href ? <Link href={href}>{row.channel}</Link> : row.channel}
                        </th>
                        <td className="num">{row.count}</td>
                        <td className="num">{row.score}</td>
                      </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : isYear ? (
              <div className="tableScroll">
                <table>
                  <caption>按首次出现年份统计</caption>
                  <thead>
                    <tr>
                      <th scope="col">年份</th>
                      <th scope="col">视频数</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rankings.byYear.map(row => (
                      <tr key={row.year}>
                        <th scope="row">{row.year}</th>
                        <td className="num">{row.count}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <>
                <VideoTable
                  videos={list}
                  caption={`${page.label}（按${kind === 'most-discussed' ? 'HN 提及数' : '推荐强度'}排序）`}
                  videoHref={video => featuredPath(video.vid, 'zh')}
                />
                <QuoteList videos={list} />
              </>
            )}
          </section>

          <section id="faq">
            <h2>这个榜单的常见问题</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section id="method">
            <h2>排序口径</h2>
            <p>{page.criterion}</p>
            <p>
              所有榜单都基于同一份公开数据集，因此可以直接横向比较。数据集采用 ODC-By 1.0 许可，
              任何人都可以下载并复现这里的数字。
            </p>
          </section>

          <section id="sources" className="editorNote">
            <h2>数据来源</h2>
            <p>
              HackerTube 官方开放数据集（ODC-By 1.0），生成于 {derived.generated}，见{' '}
              <a href={derived.source}>hackertube.org/data</a>。视频字段取自 videos.jsonl，
              分类结构取自 taxonomy.json。归档数据每次重新处理后数字都会变化，本页记录的是上述日期的快照。
            </p>
          </section>

          <section>
            <h2>继续浏览</h2>
            <div className="related">
              <Link href="/zh/rankings/">全部榜单 →</Link>
              <Link href="/zh/videos/">最强的 72 个视频 →</Link>
              <Link href="/zh/topics/">按主题浏览 →</Link>
              <Link href="/zh/dataset/">数据集怎么用 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
