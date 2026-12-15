import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName} from '../../../../lib/site';
import {articles, faq, faqs} from '../../../../lib/zh/content';
import {publishedCategories} from '../../../../lib/zh/topics';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...Object.keys(articles), 'faq'].map(slug => ({slug}));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  const page = articles[slug] ?? (slug === 'faq' ? faq : undefined);
  if (!page) return {title: 'HackerTube 中文指南'};
  const title = page.title;
  const description = page.description;
  const image = {
    url: `/og/zh-${slug}.png`,
    width: 1200,
    height: 630,
    alt: `${title} — ${siteName}`,
  };
  const englishPath = slug === 'faq' ? 'faq' : slug;
  return {
    title,
    description,
    alternates: {
      canonical: `/zh/${slug}/`,
      languages: {
        en: `/${englishPath}/`,
        'zh-Hans': `/zh/${slug}/`,
        'x-default': `/zh/${slug}/`,
      },
    },
    openGraph: {
      type: 'article',
      url: `/zh/${slug}/`,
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

export default async function ZhArticle({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const isFaq = slug === 'faq';
  const page = articles[slug] ?? (isFaq ? faq : undefined);
  if (!page) notFound();

  const title = page.title;
  const sections = isFaq ? faqs.map(([q, answer]) => ({title: q, text: [answer]})) : page.sections;
  const url = `${siteUrl}/zh/${slug}/`;
  const image = `${siteUrl}/og/zh-${slug}.png`;

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/zh/`},
          {'@type': 'ListItem', position: 2, name: title, item: url},
        ],
      },
      isFaq
        ? {
            '@type': 'FAQPage',
            '@id': url + '#faq',
            url,
            name: title,
            description: page.description,
            datePublished: page.published,
            dateModified: page.updated,
            inLanguage: 'zh-CN',
            isPartOf: {'@id': `${siteUrl}/#website`},
            publisher: {'@id': `${siteUrl}/#organization`},
            mainEntity: faqs.map(([q, answer]) => ({
              '@type': 'Question',
              name: q,
              acceptedAnswer: {'@type': 'Answer', text: answer},
            })),
          }
        : {
            '@type': 'Article',
            '@id': url + '#article',
            url,
            mainEntityOfPage: {'@type': 'WebPage', '@id': url},
            headline: title,
            name: title,
            description: page.description,
            datePublished: page.published,
            dateModified: page.updated,
            inLanguage: 'zh-CN',
            image: {'@type': 'ImageObject', url: image, width: 1200, height: 630, caption: title},
            author: {'@type': 'Organization', name: siteName, url: `${siteUrl}/about/`},
            publisher: {'@id': `${siteUrl}/#organization`},
            isPartOf: {'@id': `${siteUrl}/#website`},
            about: {'@type': 'Thing', name: 'HackerTube'},
            articleSection: 'HackerTube',
            citation: [
              {'@type': 'CreativeWork', name: 'HackerTube official About page', url: 'https://hackertube.org/about'},
              {'@type': 'CreativeWork', name: 'HackerTube open dataset', url: 'https://hackertube.org/data'},
            ],
          },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <nav aria-label="面包屑导航" className="breadcrumb">
        <Link href="/zh/">首页</Link>
        <span>/</span>
        <span>{title}</span>
      </nav>
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 中文指南</p>
        <h1>{title}</h1>
        <p className="lead">{page.intro}</p>
        <p className="fine">HackerTube Wiki 编辑部 · 最后更新 {page.updated}</p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          {sections.map((s, i) => (
            <a key={s.title} href={'#section-' + i}>
              {s.title}
            </a>
          ))}
          <a href="#sources">资料来源与核对</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>{page.answer}</p>
          </div>
          {slug === 'what-is-hackertube' && (
            <p className="fine">
              官方项目地址是 <a href="https://hackertube.org/">https://hackertube.org/</a>
              ，官方说明页在 <a href="https://hackertube.org/about">hackertube.org/about</a>。
              本站是这份独立指南，不是官方网站。
            </p>
          )}
          {page.facts.length > 0 && (
            <dl className="factGrid">
              {page.facts.map(f => (
                <div key={f.label}>
                  <dt>{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
          {sections.map((s, i) => (
            <section id={'section-' + i} key={s.title}>
              <h2>{s.title}</h2>
              {s.text.map(p => (
                <p key={p}>{p}</p>
              ))}
              {isFaq && faqs[i][2] && (
                <Link href={'/zh/' + faqs[i][2]}>阅读详细指南 →</Link>
              )}
            </section>
          ))}
          <section id="sources" className="editorNote">
            <h2>资料来源与核对</h2>
            <p>
              本版内容于 2026-12-14 整理。官方 About 页面、公开界面与统计接口都经过实际查看。
              页面上的目录数字来自该统计接口，读取日期为 2026-12-14，其背后的数据集生成于 2026-10-31。
              归档重建时这些数字会变化，请把它们当作带日期的快照。
            </p>
            <ul>
              <li>
                <a href="https://hackertube.org/about">HackerTube 官方 About 页面 ↗</a> — 用于核对项目署名、筛选与排序原则、浏览功能与浏览器本地偏好。
              </li>
              <li>
                <a href="https://hackertube.org/data">开放数据集（ODC-By 1.0）↗</a> — 计数器背后的公开归档：视频、带标注的评论、分类体系与检索向量，另附一份写给 agent 的 DATA.md。
              </li>
              <li>
                <a href="https://hackertube.org/">HackerTube 官方网站 ↗</a> — 用于核对搜索、筛选、分类与快捷键。
              </li>
            </ul>
            <p>
              本 wiki 的技术建议属于独立编辑分析，我们不声称接触过私有代码或完整的开发历史。
              本页有对应的英文版本，两份内容的事实保持一致。
            </p>
          </section>
          <section>
            <h2>热门主题</h2>
            <p>
              每个主题页按 Hacker News 推荐强度排出该主题下的视频，并附原始推荐语录。
              中英文各 161 个主题页。
            </p>
            <div className="related">
              <Link href="/zh/topics/">全部主题 →</Link>
              {publishedCategories.slice(0, 8).map(topic => (
                <Link key={topic.slug} href={`/zh/topics/${topic.slug}/`}>
                  {topic.nameZh ?? topic.name} →
                </Link>
              ))}
            </div>
          </section>
          <section>
            <h2>继续浏览</h2>
            <div className="related">
              {Object.entries(articles)
                .filter(([s]) => s !== slug)
                .map(([s, a]) => (
                  <Link key={s} href={'/zh/' + s}>
                    {a.title} →
                  </Link>
                ))}
              {!isFaq && <Link href="/zh/faq">HackerTube 常见问题 →</Link>}
              <Link href="/zh/topics/">按主题浏览数据榜单 →</Link>
              <Link href={'/zh/'} lang="en">
                英文版首页 →
              </Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
