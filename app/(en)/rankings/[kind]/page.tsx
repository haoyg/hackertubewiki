import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName} from '../../../../lib/site';
import {derived, rankings} from '../../../../lib/en/topics';
import {rankingBySlug, rankingKinds} from '../../../../lib/en/meta';
import {EnBreadcrumb, QuoteList, VideoTable} from '../../parts';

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
  if (!page) return {title: 'Leaderboards'};
  const image = {
    url: `/og/ranking-${kind}.png`,
    width: 1200,
    height: 630,
    alt: `${page.title} — ${siteName}`,
  };
  return {
    title: page.title,
    description: page.description,
    alternates: {
      canonical: `/rankings/${kind}/`,
      languages: {
        en: `/rankings/${kind}/`,
        'zh-Hans': `/zh/rankings/${kind}/`,
        'x-default': `/rankings/${kind}/`,
      },
    },
    openGraph: {
      type: 'website',
      url: `/rankings/${kind}/`,
      title: page.title,
      description: page.description,
      images: [image],
      siteName,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title: page.title,
      description: page.description,
      images: [image.url],
    },
  };
}

export default async function EnRankingPage({params}: {params: Promise<{kind: string}>}) {
  const {kind} = await params;
  const page = rankingBySlug.get(kind);
  if (!kind || !page) notFound();

  const url = `${siteUrl}/rankings/${kind}/`;
  const isChannels = kind === 'top-channels';
  const isYear = kind === 'by-year';
  const list =
    kind === 'most-discussed'
      ? rankings.mostDiscussed
      : kind === 'recent'
        ? rankings.recent
        : rankings.mostRecommended;

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
          {'@type': 'ListItem', position: 2, name: 'Leaderboards', item: `${siteUrl}/rankings/`},
          {'@type': 'ListItem', position: 3, name: page.label, item: url},
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': url + '#page',
        url,
        name: page.title,
        description: page.description,
        inLanguage: 'en',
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
      <EnBreadcrumb items={[['Home', '/'], ['Leaderboards', '/rankings/'], [page.label, '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE LEADERBOARDS</p>
        <h1>{page.title}</h1>
        <p className="lead">{page.description}</p>
        <p className="fine">
          HackerTube Wiki editorial · Dataset generated {derived.generated} · The counting rule is
          below
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          <a href="#list">The list</a>
          <a href="#method">How it is counted</a>
          <a href="#sources">Source</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>{page.answer}</p>
          </div>

          <section id="list">
            <h2>The {page.label.toLowerCase()} list</h2>
            {isChannels ? (
              <div className="tableScroll">
                <table>
                  <caption>Channels with the most videos</caption>
                  <thead>
                    <tr>
                      <th scope="col">Channel</th>
                      <th scope="col">Videos</th>
                      <th scope="col">Total score</th>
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
                  <caption>Counted by the year of the first recommendation</caption>
                  <thead>
                    <tr>
                      <th scope="col">Year</th>
                      <th scope="col">Videos</th>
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
                  caption={`${page.label}, ordered by ${
                    kind === 'most-discussed' ? 'Hacker News mentions' : 'recommendation strength'
                  }`}
                />
                <QuoteList videos={list} />
              </>
            )}
          </section>

          <section id="method">
            <h2>How it is counted</h2>
            <p>{page.criterion}</p>
            <p>
              All of the leaderboards are built from the same public dataset, so they can be
              compared with each other directly. The dataset is published under ODC-By 1.0, so
              anyone can download it and reproduce these numbers.
            </p>
          </section>

          <section id="sources" className="editorNote">
            <h2>Source</h2>
            <p>
              HackerTube&rsquo;s official open dataset (ODC-By 1.0), generated {derived.generated},
              published at <a href={derived.source}>hackertube.org/data</a>. The video fields come
              from videos.jsonl and the category structure from taxonomy.json. The numbers change
              every time the archive is reprocessed; this page records the snapshot of the date
              above.
            </p>
          </section>

          <section>
            <h2>Keep browsing</h2>
            <div className="related">
              <Link href="/rankings/">Every leaderboard →</Link>
              <Link href="/topics/">Browse by topic →</Link>
              <Link href="/dataset/">How to use the dataset →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
