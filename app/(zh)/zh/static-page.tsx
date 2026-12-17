import Link from 'next/link';
import type {ZhStaticPage} from '../../../lib/zh/pages';
import {siteUrl, organization, repoUrl} from '../../../lib/site';

export function ZhStaticPageView({page, path}: {page: ZhStaticPage; path: string}) {
  const url = siteUrl + path;
  const json = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: page.title,
    description: page.description,
    url,
    dateModified: page.updated,
    isPartOf: {'@id': siteUrl + '/#website'},
    about: {'@id': siteUrl + '/#organization'},
    publisher: {'@id': siteUrl + '/#organization'},
    inLanguage: 'zh-CN',
    mainEntity: {
      '@type': 'ItemList',
      itemListElement: page.sections.map((s, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: s.title,
      })),
    },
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
        <span>{page.title}</span>
      </nav>
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE 中文指南</p>
        <h1>{page.title}</h1>
        <p className="lead">{page.answer}</p>
        <p className="fine">HackerTube Wiki 编辑部 · 最后更新 {page.updated}</p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          {page.sections.map((s, i) => (
            <a key={s.title} href={'#section-' + i}>
              {s.title}
            </a>
          ))}
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>{page.answer}</p>
          </div>
          {page.sections.map((s, i) => (
            <section id={'section-' + i} key={s.title}>
              <h2>{s.title}</h2>
              {s.text.map(t => (
                <p key={t}>{t}</p>
              ))}
              {s.link ? (
                <p>
                  <a className="textLink" href={s.link.href} rel="noopener" target="_blank">
                    {s.link.label}
                  </a>
                </p>
              ) : null}
            </section>
          ))}
          <section id="sources" className="editorNote">
            <h2>发布方</h2>
            <p>
              本页由 <Link href="/zh/about/">HackerTube Wiki</Link>{' '}
              这一个独立编辑项目发布。公开的编辑历史保存在
              <a href={repoUrl} rel="noopener" target="_blank">代码仓库</a>中，更正流程见
              <Link href="/zh/editorial-policy/">编辑方针</Link>。
            </p>
            <p>
              {organization.name} 与 Andrej Karpathy、HackerTube、YouTube、Google、Anthropic、
              Hacker News 和 Y Combinator 均无关联。
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
