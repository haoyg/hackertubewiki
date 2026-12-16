import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName} from '../../../../../lib/site';
import {derived, rankings} from '../../../../../lib/zh/topics';
import {rankingBySlug, rankingKinds} from '../../../../../lib/zh/meta';
import {QuoteList, VideoTable, ZhBreadcrumb} from '../../parts';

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
                    {rankings.topChannels.map(row => (
                      <tr key={row.channel}>
                        <th scope="row">{row.channel}</th>
                        <td className="num">{row.count}</td>
                        <td className="num">{row.score}</td>
                      </tr>
                    ))}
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
                  videos={kind === 'most-discussed' ? rankings.mostDiscussed : kind === 'recent' ? rankings.recent : rankings.mostRecommended}
                  caption={`${page.label}（按${kind === 'most-discussed' ? 'HN 提及数' : '推荐强度'}排序）`}
                />
                <QuoteList
                  videos={kind === 'most-discussed' ? rankings.mostDiscussed : kind === 'recent' ? rankings.recent : rankings.mostRecommended}
                />
              </>
            )}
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
              <Link href="/zh/topics/">按主题浏览 →</Link>
              <Link href="/zh/dataset/">数据集怎么用 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
