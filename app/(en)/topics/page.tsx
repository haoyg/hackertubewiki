import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../lib/site';
import {areas, derived, publishedCategories} from '../../../lib/en/topics';
import {EnBreadcrumb} from '../parts';

const title = 'Every HackerTube topic: 16 areas and 150 categories';
const description = `The official HackerTube taxonomy in English: 16 areas, 150 topic categories, and how many videos each one holds and how many of them Hacker News recommended. Dataset dated ${derived.generated}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/topics/',
    languages: {en: '/topics/', 'zh-Hans': '/zh/topics/', 'x-default': '/topics/'},
  },
  openGraph: {
    type: 'website',
    url: '/topics/',
    title,
    description,
    images: [{url: '/og/topics.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/topics.png'],
  },
};

export default function EnTopicsIndex() {
  const unpublished = derived.categories.filter(c => !c.published);
  const json = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    '@id': `${siteUrl}/topics/#page`,
    url: `${siteUrl}/topics/`,
    name: title,
    description,
    inLanguage: 'en',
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
          name: area.name,
          url: `${siteUrl}/topics/${area.slug}/`,
        })),
        ...publishedCategories.map((category, i) => ({
          '@type': 'ListItem',
          position: areas.length + i + 1,
          name: category.name,
          url: `${siteUrl}/topics/${category.slug}/`,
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
      <EnBreadcrumb items={[['Home', '/'], ['Topics', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE DATA TOPICS</p>
        <h1>The HackerTube topic index</h1>
        <p className="lead">
          HackerTube organises every video it collects into {derived.stats.areas} areas and{' '}
          {derived.stats.categories} categories. Below is the whole taxonomy in English, with the
          number of videos each area holds and how many of them were recommended on Hacker News.
        </p>
        <p className="fine">
          HackerTube Wiki editorial desk · dataset dated {derived.generated} ·{' '}
          {derived.stats.evergreen.toLocaleString('en-US')} evergreen videos in total
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>Areas</strong>
          {areas.map(area => (
            <a key={area.id} href={'#' + area.slug}>
              {area.name}
            </a>
          ))}
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">Short answer</p>
            <p>
              HackerTube organises its catalogue into {derived.stats.areas} areas and{' '}
              {derived.stats.categories} categories. {derived.stats.evergreen.toLocaleString('en-US')}{' '}
              of the videos are evergreen, and {derived.stats.recommended.toLocaleString('en-US')} of
              them were recommended by at least one Hacker News user.
            </p>
          </div>
          <p>
            Looking for the videos themselves rather than the taxonomy? The{' '}
            <Link href="/rankings/">leaderboards</Link> rank the whole catalogue by recommendation
            strength, discussion volume, channel and year.
          </p>
          {areas.map(area => {
            const categories = publishedCategories.filter(c => c.areaId === area.id);
            return (
              <section id={area.slug} key={area.id}>
                <h2>
                  <Link href={`/topics/${area.slug}/`}>{area.name}</Link>
                </h2>
                <p>
                  {area.videoCount.toLocaleString('en-US')} videos collected, of which{' '}
                  {area.recommendedCount.toLocaleString('en-US')} were recommended on Hacker News.
                </p>
                <div className="related">
                  <Link href={`/topics/${area.slug}/`}>See the whole {area.name} area →</Link>
                  {categories.map(c => (
                    <Link key={c.id} href={`/topics/${c.slug}/`}>
                      {c.name} ({c.videoCount}) →
                    </Link>
                  ))}
                </div>
              </section>
            );
          })}
          <section className="editorNote">
            <h2>Data source</h2>
            <p>
              The area and category structure is taken straight from taxonomy.json in the official
              HackerTube open dataset (ODC-By 1.0), generated on {derived.generated}, published at{' '}
              <a href={derived.source}>hackertube.org/data</a>. Video counts are deduplicated by
              title, and time-sensitive items (<code>shelf_life: news</code>) are excluded.
            </p>
            <p>
              The Chinese edition of this index translates the same taxonomy and adds the Chinese
              descriptions: <Link href="/zh/topics/" lang="zh-Hans">主题目录</Link>.
            </p>
            {unpublished.length > 0 && (
              <p>
                {unpublished.length} of the {derived.stats.categories} categories hold fewer than ten
                videos, so they are too thin to deserve a page of their own. They still appear in the
                page of the area they belong to:{' '}
                {unpublished.map(c => c.name).join(', ')}.
              </p>
            )}
          </section>
        </article>
      </div>
    </main>
  );
}
