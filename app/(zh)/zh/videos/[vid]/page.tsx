import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName, organization} from '../../../../../lib/site';
import {derived, contentTypeLabel, levelLabel} from '../../../../../lib/zh/topics';
import {
  featuredByVid,
  featuredVideos,
  relatedVideos,
  videoCategories,
  videoPath,
  zhVideoPath,
} from '../../../../../lib/video-pages';
import notes from '../../../../../data/video-notes.zh.json';
import {channelHref} from '../../../../../lib/channels';

import {ZhBreadcrumb} from '../../parts';

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredVideos.map(video => ({vid: video.vid}));
}

const zhNotes = notes as Record<string, {note: string}>;

const titleOf = (video: (typeof featuredVideos)[number]) =>
  `${video.title}：HackerTube 视频说明与 HN 讨论`;

const descriptionOf = (video: (typeof featuredVideos)[number]) =>
  `为什么 Hacker News 反复推荐《${video.title}》：score ${video.score}，在 ${video.recMonths} 个不同月份被推荐过，${video.mentions} 条标注评论。${video.channel}${
    video.year ? `，${video.year}` : ''
  }。`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{vid: string}>;
}): Promise<Metadata> {
  const {vid} = await params;
  const video = featuredByVid.get(vid);
  if (!video) return {title: '视频'};
  const title = titleOf(video);
  const description = descriptionOf(video);
  const image = {
    url: `/og/zh-video-${video.vid}.png`,
    width: 1200,
    height: 630,
    alt: `${video.title} — ${siteName}`,
  };
  return {
    title,
    description,
    alternates: {
      canonical: zhVideoPath(video.vid),
      languages: {
        en: videoPath(video.vid),
        'zh-Hans': zhVideoPath(video.vid),
        'x-default': videoPath(video.vid),
      },
    },
    openGraph: {
      type: 'article',
      url: zhVideoPath(video.vid),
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

export default async function ZhVideoPage({params}: {params: Promise<{vid: string}>}) {
  const {vid} = await params;
  const video = featuredByVid.get(vid);
  if (!video) notFound();

  const url = `${siteUrl}${zhVideoPath(video.vid)}`;
  const categories = videoCategories(video);
  const related = relatedVideos(video);
  const why = zhNotes[video.vid]?.note ?? video.why ?? 'Hacker News 反复推荐这个视频。';
  const channelUrl = channelHref(video.channel, 'zh');
  const sourceNote = `这些数字全部来自 HackerTube 官方开放数据集（ODC-By 1.0，生成于 ${derived.generated}）。统计口径与榜单一致：按标题去重、剔除 shelf_life 为 news 的时效性内容、只统计至少被推荐过一次的视频，因此每个数字都能在公开的原始行里找到。`;

  const faqs: {question: string; answer: string}[] = [
    {
      question: `《${video.title}》讲的是什么？`,
      answer: `${why} 它由 ${video.channel} 发布${video.year ? `，最早在 ${video.year} 年被推荐到 Hacker News` : ''}。视频本身在 YouTube 上，本页整理的是官方开放数据集里关于它的信息：推荐分、被推荐的月份，以及人们留下的评论。`,
    },
    {
      question: `《${video.title}》为什么会排在 HackerTube 榜单前面？`,
      answer: `它的 score 是 ${video.score}，也就是在 ${video.recMonths} 个不同月份被推荐过，其中 ${video.strongRecs} 个月带有强推荐。共有 ${video.mentions} 条带标注的 Hacker News 评论提到它，来自 ${video.recommenders} 位不同的推荐者。`,
    },
    {
      question: `《${video.title}》是谁做的？`,
      answer: `频道是 ${video.channel}${video.year ? `，视频发布于 ${video.year} 年` : ''}。${
        video.contentType ? `它被归类为${contentTypeLabel[video.contentType] ?? video.contentType}` : ''
      }${video.level ? `，难度是${levelLabel[video.level] ?? video.level}` : ''}。视频本身在 YouTube 上，本站只发布围绕它的统计与说明。`,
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
          {'@type': 'ListItem', position: 2, name: '视频', item: `${siteUrl}/zh/videos/`},
          {'@type': 'ListItem', position: 3, name: video.title, item: url},
        ],
      },
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: video.title,
        description: why,
        thumbnailUrl: [`https://i.ytimg.com/vi/${video.vid}/hqdefault.jpg`],
        uploadDate: video.year ? `${video.year}` : undefined,
        embedUrl: `https://www.youtube-nocookie.com/embed/${video.vid}`,
        contentUrl: video.url,
        url,
        inLanguage: 'zh-CN',
        publisher: {'@id': `${siteUrl}/#organization`},
        creator: {'@type': 'Organization', name: video.channel},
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
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: titleOf(video),
        description: descriptionOf(video),
        inLanguage: 'zh-CN',
        dateModified: derived.generated,
        isPartOf: {'@id': `${siteUrl}/#website`},
        about: {'@id': `${url}#video`},
        publisher: {'@id': `${siteUrl}/#organization`},
      },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <ZhBreadcrumb items={[['首页', '/zh/'], ['视频', '/zh/videos/'], [video.title, '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 视频</p>
        <h1>{video.title}</h1>
        <p className="lead">
          {channelUrl ? <Link href={channelUrl}>{video.channel}</Link> : video.channel}
          {video.year ? ` · ${video.year}` : ''} ·{' '}
          {video.contentType ? (contentTypeLabel[video.contentType] ?? video.contentType) : '视频'}
          {video.level ? ` · ${levelLabel[video.level] ?? video.level}` : ''}
        </p>
        <p className="fine">
          HackerTube Wiki 编辑部 · 数据集生成于 {derived.generated} · 视频本体在 YouTube
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          <a href="#what">这是什么</a>
          <a href="#numbers">关键数字</a>
          <a href="#why">为什么被推荐</a>
          <a href="#quote">人们怎么说</a>
          <a href="#fit">它属于哪些主题</a>
          <a href="#faq">常见问题</a>
          <a href="#sources">数据来源</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>
              {why} 它在 HackerTube 自己的评分里是 {video.score} 分，排在整份目录的前列 ——
              <a href={video.url} rel="nofollow noopener" target="_blank">
                到 YouTube 观看
              </a>
              。
            </p>
          </div>

          <section id="what">
            <h2>这是什么</h2>
            <p>
              <strong>{video.title}</strong> 是 {video.channel} 发布的
              {video.contentType ? (contentTypeLabel[video.contentType] ?? video.contentType) : '视频'}
              {video.year ? `，发布于 ${video.year} 年` : ''}。{' '}
              {video.primaryTopic ? `它在 HackerTube 上的主题是 ${video.primaryTopic}。` : ''}{' '}
              {video.shelfLife === 'evergreen'
                ? '它被归为常青内容，也就是项目所说的「不随新闻周期失效」的那一类。'
                : video.shelfLife === 'news'
                  ? '它被归为时效性内容。'
                  : ''}
            </p>
            <p>
              <a href={video.url} rel="nofollow noopener" target="_blank">
                在 YouTube 观看《{video.title}》→
              </a>
            </p>
          </section>

          <section id="numbers">
            <h2>关键数字</h2>
            <div className="tableScroll">
              <table>
                <caption>官方数据集记录的关于这个视频的信息</caption>
                <thead>
                  <tr>
                    <th scope="col">字段</th>
                    <th scope="col">取值</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">推荐分 score</th>
                    <td className="num">{video.score}</td>
                  </tr>
                  <tr>
                    <th scope="row">被推荐的月份数</th>
                    <td className="num">{video.recMonths}</td>
                  </tr>
                  <tr>
                    <th scope="row">其中带强推荐的月份</th>
                    <td className="num">{video.strongRecs}</td>
                  </tr>
                  <tr>
                    <th scope="row">标注的 HN 评论数</th>
                    <td className="num">{video.mentions}</td>
                  </tr>
                  <tr>
                    <th scope="row">推荐过它的人数</th>
                    <td className="num">{video.recommenders}</td>
                  </tr>
                  <tr>
                    <th scope="row">最早被推荐</th>
                    <td>{video.year ?? '—'}</td>
                  </tr>
                  <tr>
                    <th scope="row">最近被推荐</th>
                    <td>{video.lastYear ?? '—'}</td>
                  </tr>
                  <tr>
                    <th scope="row">强推荐 / 普通推荐 / 引用</th>
                    <td className="num">
                      {video.stances.strong_rec ?? 0} / {video.stances.rec ?? 0} /{' '}
                      {video.stances.reference ?? 0}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              score 是 HackerTube 自己的信号：被推荐过的月份数，再加上出现强推荐的月份数的一半。
              完整解释见 <Link href="/zh/dataset/">数据集说明页</Link>。
            </p>
          </section>

          <section id="why">
            <h2>为什么被反复推荐</h2>
            <p>{why}</p>
            <p>
              这正是 score 衡量的东西：被一个人热情推荐一次的视频得分很低，而这个视频在{' '}
              {video.recMonths} 个不同月份里、由 {video.recommenders} 位不同的人推荐过；归档每个视频最多保留
              20 条带标注的评论，这里记录到 {video.mentions} 条。
            </p>
          </section>

          {video.quote && (
            <section id="quote">
              <h2>人们怎么说</h2>
              <ul className="quoteList">
                <li>
                  <blockquote>“{video.quote.text}”</blockquote>
                  <p className="fine">
                    — Hacker News 评论
                    {video.quote.url && (
                      <>
                        {' '}
                        <a href={video.quote.url} rel="nofollow noopener" target="_blank">
                          {video.quote.commentId}
                        </a>
                      </>
                    )}
                    ，{video.quote.year}
                  </p>
                </li>
              </ul>
            </section>
          )}

          <section id="fit">
            <h2>它属于哪些主题</h2>
            <p>
              这个视频属于{' '}
              {categories.map((category, index) => (
                <span key={category.slug}>
                  {index > 0 ? '、' : ''}
                  <Link href={`/zh/topics/${category.slug}/`}>
                    {category.nameZh ?? category.name}
                  </Link>
                </span>
              ))}
              。这些主题页用同样的字段列出了目录里的其它视频。
            </p>
            {related.length > 0 && (
              <>
                <p>同一批主题下的其它精选视频：</p>
                <ul>
                  {related.map(item => (
                    <li key={item.vid}>
                      <Link href={zhVideoPath(item.vid)}>{item.title}</Link>{' '}
                      <span className="fine">
                        — {item.channel}，score {item.score}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section id="faq">
            <h2>关于这个视频的常见问题</h2>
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
              统计来自 HackerTube 官方开放数据集（ODC-By 1.0），生成于 {derived.generated}，
              见于 <a href={derived.source}>hackertube.org/data</a>。视频本身由 {video.channel}{' '}
              在 YouTube 发布，本站不再分发录像——本页只是基于公开数据集写的一份说明。
            </p>
            <p>
              本页由 <Link href="/zh/about/">{organization.name}</Link> 发布，是一个独立的编辑项目，
              与 Andrej Karpathy、HackerTube、YouTube、Google、Hacker News 均无关联。英文版页面见{' '}
              <Link href={videoPath(video.vid)} lang="en">
                /videos/{video.vid}/
              </Link>
              。
            </p>
          </section>

          <section>
            <h2>继续浏览</h2>
            <div className="related">
              <Link href="/zh/videos/">全部精选视频 →</Link>
              <Link href="/zh/rankings/most-recommended/">推荐强度榜 →</Link>
              <Link href="/zh/topics/">按主题浏览 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
