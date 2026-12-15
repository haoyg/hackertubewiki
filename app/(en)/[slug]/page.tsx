import type {Metadata} from 'next';
import Link from 'next/link';
import {GuideFigure, GuideSummary} from '../../../components/guide-figure';
import {notFound} from 'next/navigation';
import {articles, faq, faqs, official, primary, dataUrl, officialStats} from '../../../lib/content';
import {publishedCategories} from '../../../lib/en/topics';
import {siteUrl, siteName} from '../../../lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return [...Object.keys(articles), 'faq'].map(slug => ({slug}));
}

export async function generateMetadata({params}: {params: Promise<{slug: string}>}): Promise<Metadata> {
  const {slug} = await params;
  const page = articles[slug] ?? (slug === 'faq' ? faq : undefined);
  const title = page?.title ?? 'HackerTube Wiki';
  const description = page?.description ?? 'An independent, source-backed guide to HackerTube.';
  const image = {url: `/og/${slug}.png`, width: 1200, height: 630, alt: `${title} — ${siteName}`};
  return {
    title,
    description,
    alternates: {
      canonical: `/${slug}/`,
      languages: {en: `/${slug}/`, 'zh-Hans': `/zh/${slug}/`, 'x-default': `/${slug}/`},
    },
    openGraph: {
      type: 'article',
      url: `/${slug}/`,
      title,
      description,
      images: [image],
      siteName,
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}

export default async function Article({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const isFaq = slug === 'faq';
  const page = articles[slug] ?? (isFaq ? faq : undefined);
  if (!page) notFound();

  const title = page.title;
  const sections = isFaq ? faqs.map(([q, answer]) => ({title: q, text: [answer]})) : page.sections;
  const url = `${siteUrl}/${slug}/`;
  const image = `${siteUrl}/og/${slug}.png`;

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/'},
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
            inLanguage: 'en',
            isPartOf: {'@id': siteUrl + '/#website'},
            publisher: {'@id': siteUrl + '/#organization'},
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
            inLanguage: 'en',
            image: {'@type': 'ImageObject', url: image, width: 1200, height: 630, caption: title},
            author: {'@type': 'Organization', name: siteName, url: siteUrl + '/about/'},
            publisher: {'@id': siteUrl + '/#organization'},
            isPartOf: {'@id': siteUrl + '/#website'},
            about: {'@type': 'Thing', name: 'HackerTube'},
            articleSection: 'HackerTube',
            citation: [
              {'@type': 'CreativeWork', name: 'HackerTube official About page', url: primary},
              {'@type': 'CreativeWork', name: 'HackerTube open dataset', url: dataUrl},
            ],
          },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}/>
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <Link href="/">Home</Link><span>/</span><span>{title}</span>
      </nav>
      <div className="articleHeader">
        <p className="indexLabel">THE INDEPENDENT HACKERTUBE GUIDE</p>
        <h1>{title}</h1>
        <p className="lead">{page.intro}</p>
        <p className="fine">HackerTube Wiki editorial · Last updated {page.updated}</p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          {sections.map((s, i) => <a key={s.title} href={'#section-' + i}>{s.title}</a>)}
          <a href="#sources">Sources & verification</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>{page.answer}</p>
          </div>
          {slug === 'what-is-hackertube' && (
            <p className="fine">
              The project itself is at <a href="https://hackertube.org/">hackertube.org</a>, with the{' '}
              <a href="https://hackertube.org/about">official About page</a> behind it. HackerTube Wiki is an
              independent, unofficial guide to that project.
            </p>
          )}
          {page.facts.length > 0 && (
            <dl className="factGrid">
              {page.facts.map(f => <div key={f.label}><dt>{f.label}</dt><dd>{f.value}</dd></div>)}
            </dl>
          )}
          {slug === 'how-to-use-hackertube' && <GuideSummary/>}
          {slug === 'hackertube-vs-youtube' && (
            <div className="tableScroll">
              <table>
                <caption>Two complementary roles</caption>
                <thead><tr><th>Consideration</th><th>HackerTube</th><th>YouTube</th></tr></thead>
                <tbody>
                  <tr><th>Primary role</th><td>Focused video discovery</td><td>Video publishing and discovery</td></tr>
                  <tr><th>Discovery starting point</th><td>HN recommendations</td><td>Search, channels, recommendations</td></tr>
                  <tr><th>Best starting use</th><td>Explore technical material</td><td>Find a title or creator</td></tr>
                  <tr><th>Account needed</th><td>No</td><td>Optional</td></tr>
                </tbody>
              </table>
            </div>
          )}
          {sections.map((s, i) => (
            <section id={'section-' + i} key={s.title}>
              <h2>{s.title}</h2>
              {s.text.map(p => <p key={p}>{p}</p>)}
              {slug === 'how-to-use-hackertube' && <GuideFigure index={i}/>}
              {isFaq && <Link href={'/' + faqs[i][2]}>Read the detailed guide →</Link>}
              {slug === 'how-to-use-hackertube' && i === 0 && <a className="button" href={official}>Visit Official HackerTube ↗</a>}
            </section>
          ))}
          <section id="sources" className="editorNote">
            <h2>Sources & verification</h2>
            <p>
              This edition was prepared on {officialStats.readOn}. The official About page, the live interface and the public
              stats endpoint were retrieved and reviewed. The catalogue counts quoted on this page come from that stats
              endpoint and were read on {officialStats.readOn}; the dataset behind them was generated on {officialStats.exportGenerated}.
              Counts change when the archive is reprocessed, so treat them as a dated snapshot.
            </p>
            <ul>
              <li><a href={primary}>HackerTube official About page ↗</a> — reviewed for project credits, the selection and ranking principles, browsing features, and browser-local preferences.</li>
              <li><a href={dataUrl}>Open dataset (ODC-By 1.0) ↗</a> — the published archive behind the counters: videos, labeled comments, taxonomy and search vectors, with a DATA.md written for agents.</li>
              <li><a href={official}>HackerTube official project website ↗</a> — the live interface used to check search, filters, categories and keyboard shortcuts.</li>
            </ul>
            <p>
              The separate personal blog returned an access denial during review and is not used as evidence here. Development
              duration and pricing terms are not asserted. Technical recommendations on this wiki are independent editorial
              analysis; we do not claim access to private code or a complete development history.
            </p>
          </section>
          <section>
            <h2>Popular topics</h2>
            <p>
              Each topic page lists the videos of one subject, ranked by Hacker News recommendation
              strength, with the original recommendation quotes. There are 161 of them, in English and
              in Chinese.
            </p>
            <div className="related">
              <Link href="/topics/">Every topic →</Link>
              {publishedCategories.slice(0, 8).map(topic => (
                <Link key={topic.slug} href={`/topics/${topic.slug}/`}>
                  {topic.name} →
                </Link>
              ))}
            </div>
          </section>
          <section>
            <h2>Continue exploring</h2>
            <div className="related">
              {Object.entries(articles).filter(([s]) => s !== slug).map(([s, a]) => <Link key={s} href={'/' + s}>{a.title} →</Link>)}
              {!isFaq && <Link href="/faq">HackerTube FAQ →</Link>}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
