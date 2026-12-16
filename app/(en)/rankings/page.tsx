import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../lib/site';
import {derived} from '../../../lib/en/topics';
import {EnBreadcrumb} from '../parts';

const title = 'HackerTube leaderboards: recommendation strength, discussion, channels and years';
const description = `Five leaderboards built from the official open dataset: the top 60 by recommendation strength, the top 60 by discussion, the most productive channels, the year distribution and the videos still being recommended. Dataset dated ${derived.generated}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/rankings/',
    languages: {en: '/rankings/', 'zh-Hans': '/zh/rankings/', 'x-default': '/rankings/'},
  },
  openGraph: {
    type: 'website',
    url: '/rankings/',
    title,
    description,
    images: [{url: '/og/rankings.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/rankings.png'],
  },
};

const entries = [
  {
    href: '/rankings/most-recommended/',
    label: 'Most recommended',
    text: 'The 60 highest-scoring videos. The score is the number of months a video was recommended, with strong recommendations weighted extra — HackerTube’s own ranking logic.',
  },
  {
    href: '/rankings/most-discussed/',
    label: 'Most discussed',
    text: 'The 60 videos mentioned most often on Hacker News, which measures how much attention a video drew rather than how strongly it was recommended.',
  },
  {
    href: '/rankings/top-channels/',
    label: 'Top channels',
    text: 'The YouTube channels with the most videos in the dataset, with their total recommendation score. Channels that Hacker News recommends again and again rank near the top.',
  },
  {
    href: '/rankings/by-year/',
    label: 'By year',
    text: 'The full distribution of the year each video was first recommended, from 2007 through 2026.',
  },
  {
    href: '/rankings/recent/',
    label: 'Recently active',
    text: 'The videos that were still recommended or discussed on Hacker News after 2025.',
  },
];

export default function EnRankingsIndex() {
  const json = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/rankings/#page`,
    url: `${siteUrl}/rankings/`,
    name: title,
    description,
    inLanguage: 'en',
    isPartOf: {'@id': `${siteUrl}/#website`},
    publisher: {'@id': `${siteUrl}/#organization`},
    dateModified: derived.generated,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: entries.length,
      itemListElement: entries.map((entry, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        name: entry.label,
        url: `${siteUrl}${entry.href}`,
      })),
    },
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <EnBreadcrumb items={[['Home', '/'], ['Leaderboards', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE LEADERBOARDS</p>
        <h1>HackerTube leaderboards</h1>
        <p className="lead">
          Every leaderboard is generated from the same public dataset, so the lists can be
          compared with each other and reproduced by anyone. Each number carries the date the
          dataset was generated.
        </p>
        <p className="fine">
          HackerTube Wiki editorial · Dataset generated {derived.generated}
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>Leaderboards</strong>
          {entries.map(entry => (
            <a key={entry.href} href={entry.href}>
              {entry.label}
            </a>
          ))}
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>
              HackerTube&rsquo;s recommendation strength comes from how many different people on
              Hacker News recommended a video in how many different months, with strong
              recommendations weighted extra. Discussion volume, channel output and the year
              distribution are all raw fields of the same ODC-By 1.0 dataset.
            </p>
          </div>
          {entries.map(entry => (
            <section key={entry.href}>
              <h2>
                <Link href={entry.href}>{entry.label}</Link>
              </h2>
              <p>{entry.text}</p>
            </section>
          ))}
          <section className="editorNote">
            <h2>Source</h2>
            <p>
              HackerTube&rsquo;s official open dataset (ODC-By 1.0), generated {derived.generated},
              published at <a href={derived.source}>hackertube.org/data</a>. How to read and use it
              is explained on the <Link href="/dataset/">open dataset page</Link>. The strongest
              videos also have <Link href="/videos/">a page of their own</Link>.
            </p>
          </section>
        </article>
      </div>
    </main>
  );
}
