import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName} from '../../../../../lib/site';
import {
  areaCategories,
  areaTopics,
  derived,
  topicBySlug,
  topicDescription,
  topicFaqs,
  topicFacts,
  topicPages,
  topicTitle,
} from '../../../../../lib/zh/topics';
import {QuoteList, VideoTable, ZhBreadcrumb} from '../../parts';
import {featuredPath} from '../../../../../lib/video-pages';
import {channelHref} from '../../../../../lib/channels';

export const dynamicParams = false;

export function generateStaticParams() {
  return topicPages.map(page => ({slug: page.slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  const page = topicBySlug.get(slug);
  if (!page) return {title: '主题'};
  const isArea = page.kind === 'area';
  const name = isArea ? page.area.nameZh ?? page.area.name : page.category!.nameZh ?? page.category!.name;
  const title = topicTitle(page);
  const description = topicDescription(page);
  const image = {
    url: `/og/zh-topic-${slug}.png`,
    width: 1200,
    height: 630,
    alt: `${name} — ${siteName}`,
  };
  return {
    title,
    description,
    alternates: {
      canonical: `/zh/topics/${slug}/`,
      languages: {
        en: `/topics/${slug}/`,
        'zh-Hans': `/zh/topics/${slug}/`,
        'x-default': `/zh/topics/${slug}/`,
      },
    },
    openGraph: {
      type: 'website',
      url: `/zh/topics/${slug}/`,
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

export default async function ZhTopicPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const page = topicBySlug.get(slug);
  if (!page) notFound();

  const isArea = page.kind === 'area';
  const area = page.area;
  const category = page.category;
  const name = isArea ? area.nameZh ?? area.name : category!.nameZh ?? category!.name;
  const facts = topicFacts(page);
  const videos = facts.videos;
  const count = facts.count;
  const recommended = facts.recommended;
  const url = `${siteUrl}/zh/topics/${slug}/`;
  const areaSlug = area.slug;
  const faqs = topicFaqs(page, facts);
  const thinCategories = isArea ? areaCategories(area.id).filter(c => !c.published) : [];

  const siblings = isArea ? areaTopics(area.id) : areaTopics(area.id).filter(c => c.id !== category!.id);

  const answer = isArea
    ? `HackerTube 把视频分成 16 个领域、150 个主题。「${name}」是其中之一，收录 ${count} 个视频，其中 ${recommended} 个被 Hacker News 用户明确推荐过。下面按推荐强度排序列出该领域的代表视频。`
    : `「${name}」属于 HackerTube 的「${area.nameZh ?? area.name}」领域，共收录 ${count} 个视频，其中 ${recommended} 个至少被一位 Hacker News 用户推荐过。下面按推荐强度（score）排序。`;

  const years = facts.years;

  // Facts about this page's own subject, taken from its own rows.
  const {peak, topChannel, top} = facts;
  const topChannelHref = topChannel ? channelHref(topChannel.channel, 'zh') : undefined;

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/zh/`},
          {'@type': 'ListItem', position: 2, name: '主题', item: `${siteUrl}/zh/topics/`},
          {'@type': 'ListItem', position: 3, name, item: url},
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
        name: `${name} — ${siteName}`,
        description: isArea
          ? `HackerTube「${name}」领域的视频清单与推荐语录。`
          : `HackerTube「${name}」分类的视频清单与推荐语录。`,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        dateModified: derived.generated,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: videos.length,
          itemListElement: videos.map((video, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            item: {
              '@type': 'VideoObject',
              name: video.title,
              description: video.why ?? undefined,
              thumbnailUrl: [`https://i.ytimg.com/vi/${video.vid}/hqdefault.jpg`],
              uploadDate: video.year ? `${video.year}-01-01` : undefined,
              contentUrl: video.url,
            },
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
      <ZhBreadcrumb
        items={[
          ['首页', '/zh/'],
          ['主题', '/zh/topics/'],
          [name, ''],
        ]}
      />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 数据主题</p>
        <h1>{name}</h1>
        <p className="lead">
          {isArea
            ? `HackerTube「${name}」领域的完整视频清单、原始 Hacker News 推荐语录与年份分布，全部来自官方开放数据集。`
            : `HackerTube「${name}」分类的视频清单与推荐语录，按 Hacker News 推荐强度排序，全部来自官方开放数据集。`}
        </p>
        <p className="fine">
          HackerTube Wiki 编辑部 · 数据集生成于 {derived.generated} · 统计口径见文末
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          <a href="#scope">分类说明</a>
          <a href="#observe">编辑观察</a>
          <a href="#list">视频清单</a>
          <a href="#quotes">推荐语录</a>
          <a href="#faq">常见问题</a>
          {!isArea && <a href="#siblings">同领域主题</a>}
          <a href="#years">年份分布</a>
          <a href="#sources">数据来源</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>{answer}</p>
          </div>
          <dl className="factGrid">
            <div>
              <dt>收录视频</dt>
              <dd>{count.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt>被推荐</dt>
              <dd>{recommended.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt>本页列出</dt>
              <dd>{videos.length}</dd>
            </div>
            <div>
              <dt>涉及年份</dt>
              <dd>{years.length ? `${years[0].year}–${years[years.length - 1].year}` : '—'}</dd>
            </div>
          </dl>

          <section id="scope">
            <h2>这个分类在讲什么</h2>
            <p>
              {isArea
                ? area.descriptionZh ?? `「${name}」是 HackerTube 十六个领域之一。`
                : category!.descriptionZh ?? `「${name}」是 HackerTube 的一个主题分类。`}
            </p>
            {!isArea && category!.description && (
              <p className="fine">
                英文原文（官方 taxonomy）：{category!.description}
              </p>
            )}
          </section>

          <section id="observe">
            <h2>编辑观察</h2>
            <p>
              {isArea
                ? `「${name}」领域共 ${count} 个视频，其中 ${recommended} 个被明确推荐过，占比 ${Math.round((recommended / Math.max(count, 1)) * 100)}%。`
                : `「${name}」共 ${count} 个视频，其中 ${recommended} 个被明确推荐过，占比 ${Math.round((recommended / Math.max(count, 1)) * 100)}%。`}
              {peak && ` 首次被推荐的高峰年份是 ${peak.year} 年，有 ${peak.count} 个视频。`}
              {topChannel && (
                <>
                  {' 收录最多的频道是 '}
                  {topChannelHref ? (
                    <Link href={topChannelHref}>{topChannel.channel}</Link>
                  ) : (
                    topChannel.channel
                  )}
                  {`，有 ${topChannel.count} 个视频。`}
                </>
              )}
            </p>
            {!isArea && top && (
              <p>
                本页推荐强度最高的是《{top.title}》（{top.channel}）：score {top.score}，
                被推荐了 {top.recMonths} 个月，HN 讨论 {top.mentions} 条。
              </p>
            )}
          </section>

          <section id="list">
            <h2>{isArea ? `${name}领域的高分视频` : `${name}：推荐最强的视频`}</h2>
            <p>
              排序依据是官方数据集中的 <code>score</code> 字段：视频被推荐的月份数，
              强推荐（strong recommendation）额外加权。HN 讨论是标注过的评论条数。
              视频链接指向 YouTube 原片，本页不托管任何视频。得分最高的那些视频在本站另有单独页面，
              这些标题会直接链过去。
            </p>
            <VideoTable
              videos={videos}
              caption={
                isArea
                  ? `${name}领域视频排行（按 Hacker News 推荐强度）`
                  : `${name}分类视频排行（按 Hacker News 推荐强度）`
              }
              videoHref={video => featuredPath(video.vid, 'zh')}
            />
          </section>

          <section id="quotes">
            <h2>Hacker News 怎么评价</h2>
            <p>
              下面是数据集收录的原始推荐语录，逐字引用并附上 HN 讨论链接，不做改写。
            </p>
            <QuoteList videos={videos} />
          </section>

          {!isArea && (
            <section id="siblings">
              <h2>同领域的主题</h2>
              <p>
                「{name}」属于「{area.nameZh ?? area.name}」领域。该领域下其他已发布的主题页：
              </p>
              <div className="related">
                {siblings.map(c => (
                  <Link key={c.id} href={`/zh/topics/${c.slug}/`}>
                    {c.nameZh ?? c.name}（{c.videoCount} 个视频） →
                  </Link>
                ))}
                <Link href={`/zh/topics/${areaSlug}/`}>
                  查看「{area.nameZh ?? area.name}」领域总览 →
                </Link>
                <Link href={`/topics/${slug}/`} lang="en">
                  English page →
                </Link>
              </div>
            </section>
          )}

          {isArea && (
            <section id="siblings">
              <h2>该领域下的主题</h2>
              <p>下面是「{name}」领域下的全部主题。视频数不足 10 个的主题内容较薄，没有单独开页，列在这里：</p>
              <div className="related">
                {areaTopics(area.id).map(c => (
                  <Link key={c.id} href={`/zh/topics/${c.slug}/`}>
                    {c.nameZh ?? c.name}（{c.videoCount} 个视频） →
                  </Link>
                ))}
                {thinCategories.map(c => (
                  <span key={c.id}>
                    {c.nameZh ?? c.name}（{c.videoCount} 个视频 · 内容较薄，暂无独立页面）
                  </span>
                ))}
              </div>
            </section>
          )}

          <section id="years">
            <h2>年份分布</h2>
            <p>按视频首次被推荐到的年份统计，反映这个主题在 Hacker News 上被讨论的时间分布。</p>
            <div className="tableScroll">
              <table>
                <caption>首次出现年份</caption>
                <thead>
                  <tr>
                    <th scope="col">年份</th>
                    <th scope="col">视频数</th>
                  </tr>
                </thead>
                <tbody>
                  {years.map(y => (
                    <tr key={y.year}>
                      <th scope="row">{y.year}</th>
                      <td className="num">{y.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="faq">
            <h2>常见问题</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section id="sources" className="editorNote">
            <h2>数据来源与核对方式</h2>
            <p>
              本页所有数字均来自 HackerTube 官方开放数据集（ODC-By 1.0），生成于{' '}
              {derived.generated}，来源 <a href={derived.source}>hackertube.org/data</a>。
              分类与领域结构取自其中的 taxonomy.json，排行字段取自 videos.jsonl。
            </p>
            <p>
              需要注意的口径问题：数据集中存在同一演讲被多次上传的情况，本页按标题去重；
              <code>shelf_life</code> 标记为 <code>news</code> 的时效性内容默认不计入本页；
              榜单只收录至少被一位用户推荐过的视频，仅被引用（reference）的视频不参与排行。
              每次重新处理归档数据后这些数字都会变化。
            </p>
            <div className="related">
              <Link href="/zh/rankings/">数据榜单 →</Link>
              <Link href="/zh/videos/">最强的 72 个视频 →</Link>
              <Link href="/zh/dataset/">开放数据集怎么用 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
