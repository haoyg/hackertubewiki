import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName, organization} from '../../../../../lib/site';
import {derived} from '../../../../../lib/zh/topics';
import {
  channelBySlug,
  channelRows,
  videoPageFor,
  zhChannelPath,
} from '../../../../../lib/channels';
import {ZhBreadcrumb, VideoTable} from '../../parts';

export const dynamicParams = false;

export function generateStaticParams() {
  return channelRows.map(row => ({slug: row.slug}));
}

const LISTED = 30;

const titleOf = (slug: string) => {
  const row = channelBySlug.get(slug)!;
  return `${row.channel}：Hacker News 最常推荐的 ${row.videos.length} 场演讲`;
};

const descriptionOf = (slug: string) => {
  const row = channelBySlug.get(slug)!;
  return `${row.note.zh} HackerTube 数据集中收录了 ${row.videos.length} 场 ${row.channel} 的视频，其中 ${row.recommended} 场被 Hacker News 推荐过，共有 ${row.mentions} 条标注评论。`;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  if (!channelBySlug.has(slug)) return {title: '频道'};
  const title = titleOf(slug);
  const description = descriptionOf(slug);
  const image = {
    url: `/og/zh-channel-${slug}.png`,
    width: 1200,
    height: 630,
    alt: `${channelBySlug.get(slug)!.channel} — ${siteName}`,
  };
  return {
    title,
    description,
    alternates: {
      canonical: zhChannelPath(slug),
      languages: {
        en: `/channels/${slug}/`,
        'zh-Hans': zhChannelPath(slug),
        'x-default': `/channels/${slug}/`,
      },
    },
    openGraph: {
      type: 'website',
      url: zhChannelPath(slug),
      title,
      description,
      images: [image],
      siteName,
      locale: 'zh_CN',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}

export default async function ZhChannelPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const row = channelBySlug.get(slug);
  if (!row) notFound();

  const url = `${siteUrl}/zh/channels/${row.slug}/`;
  const listed = row.videos.slice(0, LISTED);
  const sourceNote = `数字来自 HackerTube 官方开放数据集（ODC-By 1.0，生成于 ${derived.generated}）。推荐分的计算方式在数据集页面有完整说明，原始数据任何人都可以下载核对。`;

  const faqs: {question: string; answer: string}[] = [
    {
      question: `HackerTube 数据集里有多少 ${row.channel} 的视频？`,
      answer: `共有 ${row.videos.length} 场 ${row.channel} 的视频在数据集里，其中 ${row.recommended} 场至少被推荐过一次，合计 ${row.mentions} 条标注评论、${row.score} 分推荐分。`,
    },
    {
      question: `Hacker News 最推荐 ${row.channel} 的哪一场？`,
      answer: `《${row.top.title}》得分 ${row.top.score}：在 ${row.top.recMonths} 个不同月份被推荐过，其中 ${row.top.strongRecs} 个月是强推荐，还有 ${row.top.mentions} 条标注评论。它排在下面的表格第一位。`,
    },
    {
      question: `${row.channel} 的视频主要讲哪些主题？`,
      answer: row.topics.length
        ? `它们落在本站 ${row.topics.length} 个主题页里，占比最多的是${row.topics
            .slice(0, 3)
            .map(topic => topic.nameZh ?? topic.name)
            .join('、')}。每个主题页都用同样的字段列出其余视频。`
        : '它们分布在本站的主题页里，那些页面用同样的字段列出其余视频。',
    },
    {question: '这些数字我自己能核对吗？', answer: sourceNote},
  ];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/zh/`},
          {'@type': 'ListItem', position: 2, name: '频道', item: `${siteUrl}/zh/channels/`},
          {'@type': 'ListItem', position: 3, name: row.channel, item: url},
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: titleOf(row.slug),
        description: descriptionOf(row.slug),
        inLanguage: 'zh-CN',
        dateModified: derived.generated,
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: listed.length,
          itemListElement: listed.map((video, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: video.title,
            url: videoPageFor(video, 'zh')
              ? `${siteUrl}${videoPageFor(video, 'zh')}`
              : video.url,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        mainEntity: faqs.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {'@type': 'Answer', text: item.answer},
        })),
      },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <ZhBreadcrumb items={[['首页', '/zh/'], ['频道', '/zh/channels/'], [row.channel, '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 频道</p>
        <h1>{row.channel}</h1>
        <p className="lead">
          数据集中 {row.videos.length} 场视频 · {row.recommended} 场被 Hacker News 推荐 ·{' '}
          {row.mentions} 条标注评论
        </p>
        <p className="fine">
          HackerTube 中文站编辑部 · 数据集生成于 {derived.generated} · 视频本身仍在 YouTube
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          <a href="#about">这个频道是什么</a>
          <a href="#numbers">数字</a>
          <a href="#videos">视频列表</a>
          <a href="#topics">所在主题</a>
          <a href="#faq">常见问题</a>
          <a href="#sources">数据来源</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>
              Hacker News 在数据集收录的 {row.videos.length} 场 {row.channel} 视频里推荐了{' '}
              {row.recommended} 场，其中评价最高的是<strong>{row.top.title}</strong>，推荐分{' '}
              {row.top.score} ——
              <a href={row.top.url} rel="nofollow noopener" target="_blank">
                到 YouTube 观看
              </a>
              。
            </p>
          </div>

          <section id="about">
            <h2>这个频道是什么</h2>
            <p>{row.note.zh}</p>
            <p>
              下面这 {row.videos.length} 场，是数据集中属于 {row.channel} 的视频。其中{' '}
              {row.recommended} 场至少被 Hacker News 推荐过一次；其余的也在数据集里，是因为该频道的其他演讲被推荐过。
            </p>
          </section>

          <section id="numbers">
            <h2>数字</h2>
            <div className="tableScroll">
              <table>
                <caption>官方数据集对 {row.channel} 的记录</caption>
                <thead>
                  <tr>
                    <th scope="col">字段</th>
                    <th scope="col">数值</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">数据集中的视频数</th>
                    <td className="num">{row.videos.length}</td>
                  </tr>
                  <tr>
                    <th scope="row">被 Hacker News 推荐过的视频数</th>
                    <td className="num">{row.recommended}</td>
                  </tr>
                  <tr>
                    <th scope="row">标注评论数</th>
                    <td className="num">{row.mentions}</td>
                  </tr>
                  <tr>
                    <th scope="row">推荐分合计</th>
                    <td className="num">{row.score}</td>
                  </tr>
                  <tr>
                    <th scope="row">评价最高的视频</th>
                    <td>
                      {row.top.title}{' '}
                      <span className="fine">
                        （得分 {row.top.score}，{row.top.mentions} 条评论）
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">最密集的年份</th>
                    <td>{row.peak ? `${row.peak.year}（${row.peak.count} 场）` : '——'}</td>
                  </tr>
                  <tr>
                    <th scope="row">覆盖年份</th>
                    <td>
                      {row.years.length
                        ? `${row.years[0].year}–${row.years[row.years.length - 1].year}`
                        : '——'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              推荐分是 HackerTube 自己的指标：一个视频被推荐过的月份数，再加上每个「强推荐」月份多出的半分。完整解释见
              <Link href="/zh/dataset/">数据集页面</Link>。
            </p>
          </section>

          <section id="videos">
            <h2>视频列表</h2>
            <p>
              下面是 {row.channel} 在数据集中推荐分最高的{' '}
              {Math.min(LISTED, row.videos.length)} 场视频
              {row.videos.length > LISTED ? `，全部共 ${row.videos.length} 场` : ''}。排名足够高的视频另有单独一页，其余直接链接到
              YouTube。
            </p>
            <VideoTable
              videos={listed}
              caption={`${row.channel} 的视频，按推荐分排序`}
              videoHref={video => videoPageFor(video, 'zh')}
            />
          </section>

          {row.topics.length > 0 && (
            <section id="topics">
              <h2>所在主题</h2>
              <p>
                {row.channel} 的视频出现在
                {row.topics.slice(0, 8).map((topic, index) => (
                  <span key={topic.slug}>
                    {index > 0 ? '、' : ''}
                    <Link href={`/zh/topics/${topic.slug}/`}>{topic.nameZh ?? topic.name}</Link>{' '}
                    <span className="fine">（{topic.count}）</span>
                  </span>
                ))}
                。这些页面用同样的字段列出其余视频。
              </p>
            </section>
          )}

          <section id="faq">
            <h2>关于这个频道的常见问题</h2>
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
              统计来自 HackerTube 官方开放数据集（ODC-By 1.0），生成于 {derived.generated}，发布于{' '}
              <a href={derived.source}>hackertube.org/data</a>。视频本身由 {row.channel} 在
              YouTube 发布，本站不转载录像。
            </p>
            <p>
              由 <Link href="/zh/about/">{organization.name}</Link> 独立编写，与 Andrej
              Karpathy、HackerTube、YouTube、Google、Hacker News 均无关联。本页的英文版在{' '}
              <Link href={`/channels/${row.slug}/`} lang="en">
                /channels/{row.slug}/
              </Link>
              。
            </p>
          </section>

          <section>
            <h2>继续浏览</h2>
            <div className="related">
              <Link href="/zh/channels/">全部频道 →</Link>
              <Link href="/zh/videos/">最强的视频 →</Link>
              <Link href="/zh/topics/">按主题浏览 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
