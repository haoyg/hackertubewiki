import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../../lib/site';
import {areas, derived, publishedCategories} from '../../../../lib/zh/topics';
import {ZhBreadcrumb} from '../parts';

const title = 'HackerTube 全部主题目录：16 个领域与 150 个分类';
const description = `HackerTube 官方分类体系的中文对照：16 个领域、150 个主题分类，以及每个领域收录的视频数量与被推荐数量。数据截至 ${derived.generated}。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/zh/topics/',
    languages: {en: '/topics/', 'zh-Hans': '/zh/topics/', 'x-default': '/zh/topics/'},
  },
  openGraph: {
    type: 'website',
    url: '/zh/topics/',
    title,
    description,
    images: [{url: '/og/zh-topics.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/zh-topics.png'],
  },
};

export default function ZhTopicsIndex() {
  const unpublished = derived.categories.filter(c => !c.published);
  const json = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/zh/topics/#page`,
    url: `${siteUrl}/zh/topics/`,
    name: title,
    description,
    inLanguage: 'zh-CN',
    isPartOf: {'@id': `${siteUrl}/#website`},
    publisher: {'@id': `${siteUrl}/#organization`},
    dateModified: derived.generated,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: areas.length + publishedCategories.length,
      itemListElement: [
        ...areas.map((area, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: area.nameZh ?? area.name,
          url: `${siteUrl}/zh/topics/${area.slug}/`,
        })),
        ...publishedCategories.map((category, i) => ({
          '@type': 'ListItem',
          position: areas.length + i + 1,
          name: category.nameZh ?? category.name,
          url: `${siteUrl}/zh/topics/${category.slug}/`,
        })),
      ],
    },
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <ZhBreadcrumb items={[['首页', '/zh/'], ['主题', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 数据主题</p>
        <h1>HackerTube 主题目录</h1>
        <p className="lead">
          HackerTube 官方把视频分成 {derived.stats.areas} 个领域、{derived.stats.categories} 个主题分类。
          下面是完整的中文对照表，每个领域都标注了收录视频数和被推荐视频数。
        </p>
        <p className="fine">
          HackerTube Wiki 编辑部 · 数据集生成于 {derived.generated} · 共{' '}
          {derived.stats.evergreen.toLocaleString('en-US')} 个常青视频
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>领域</strong>
          {areas.map(area => (
            <a key={area.id} href={'#' + area.slug}>
              {area.nameZh ?? area.name}
            </a>
          ))}
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>
              HackerTube 用「{derived.stats.areas} 个领域 + {derived.stats.categories} 个分类」组织全部视频，
              其中 {derived.stats.evergreen.toLocaleString('en-US')} 个为常青内容，
              {derived.stats.recommended.toLocaleString('en-US')} 个至少被一位 Hacker News 用户推荐过。
            </p>
          </div>
          {areas.map(area => {
            const categories = publishedCategories.filter(c => c.areaId === area.id);
            return (
              <section id={area.slug} key={area.id}>
                <h2>
                  <Link href={`/zh/topics/${area.slug}/`}>{area.nameZh ?? area.name}</Link>
                </h2>
                <p>
                  收录 {area.videoCount.toLocaleString('en-US')} 个视频，其中{' '}
                  {area.recommendedCount.toLocaleString('en-US')} 个被推荐过。
                  {area.descriptionZh ? ` ${area.descriptionZh}` : ''}
                </p>
                <div className="related">
                  <Link href={`/zh/topics/${area.slug}/`}>
                    查看「{area.nameZh ?? area.name}」领域总览 →
                  </Link>
                  {categories.map(c => (
                    <Link key={c.id} href={`/zh/topics/${c.slug}/`}>
                      {c.nameZh ?? c.name}（{c.videoCount}） →
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
          <section className="editorNote">
            <h2>数据来源</h2>
            <p>
              领域与分类结构直接取自 HackerTube 官方开放数据集（ODC-By 1.0）中的 taxonomy.json，
              生成于 {derived.generated}，来源{' '}
              <a href={derived.source}>hackertube.org/data</a>。视频数量按标题去重后统计，
              时效性内容（<code>shelf_life: news</code>）不计入。
            </p>
            {unpublished.length > 0 && (
              <p>
                {derived.stats.categories} 个分类里有 {unpublished.length} 个收录视频不足 10 个，
                内容太薄，因此没有单独开页，它们仍然出现在所属领域的页面里：
                {unpublished.map(c => c.nameZh ?? c.name).join('、')}。
              </p>
            )}
          </section>
        </article>
      </div>
    </main>
  );
}
