import Link from 'next/link';
import type {StaticPage} from '../../lib/pages';
import {siteUrl, organization, repoUrl} from '../../lib/site';

export function StaticPageView({page, path}:{page:StaticPage; path:string}) {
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
    inLanguage: 'en',
    mainEntity: {'@type': 'ItemList', itemListElement: page.sections.map((s, i) => ({'@type': 'ListItem', position: i + 1, name: s.title}))},
  };
  return (
    <main id="main" className="wrap article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}/>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/">Home</Link><span>/</span><span>{page.title}</span>
      </nav>
      <div className="articleHeader">
        <p className="indexLabel">THE INDEPENDENT HACKERTUBE GUIDE</p>
        <h1>{page.title}</h1>
        <p className="lead">{page.answer}</p>
        <p className="fine">HackerTube Wiki editorial · Last updated {page.updated}</p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          {page.sections.map((s, i) => <a key={s.title} href={'#section-' + i}>{s.title}</a>)}
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>{page.answer}</p>
          </div>
          {page.sections.map((s, i) => (
            <section id={'section-' + i} key={s.title}>
              <h2>{s.title}</h2>
              {s.text.map(t => <p key={t}>{t}</p>)}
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
            <h2>Publisher</h2>
            <p>This page is published by <Link href="/about/">HackerTube Wiki</Link>, an independent editorial project. The public editing history is in <a href={repoUrl} rel="noopener" target="_blank">the repository</a>, and corrections are handled as described in the <Link href="/editorial-policy/">editorial policy</Link>.</p>
            <p>{organization.name} is not affiliated with Andrej Karpathy, HackerTube, YouTube, Google, Anthropic, Hacker News or Y Combinator.</p>
          </section>
        </article>
      </div>
    </main>
  );
}
