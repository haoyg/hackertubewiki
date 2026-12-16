import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName} from '../../../../lib/site';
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
} from '../../../../lib/en/topics';
import {EnBreadcrumb, QuoteList, VideoTable} from '../../parts';
import {featuredPath} from '../../../../lib/video-pages';
import {channelHref} from '../../../../lib/channels';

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
  if (!page) return {title: 'Topics'};
  const isArea = page.kind === 'area';
  const name = isArea ? page.area.name : page.category!.name;
  const areaCategoryNames = isArea ? areaTopics(page.area.id).map(c => c.name) : [];
  const title = topicTitle(page);
  const description = topicDescription(page, areaCategoryNames);
  const image = {
    url: `/og/topic-${slug}.png`,
    width: 1200,
    height: 630,
    alt: `${name} — ${siteName}`,
  };
  return {
    title,
    description,
    alternates: {
      canonical: `/topics/${slug}/`,
      languages: {
        en: `/topics/${slug}/`,
        'zh-Hans': `/zh/topics/${slug}/`,
        'x-default': `/topics/${slug}/`,
      },
    },
    openGraph: {
      type: 'website',
      url: `/topics/${slug}/`,
      title,
      description,
      images: [image],
      siteName,
      locale: 'en_US',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image.url],
    },
  };
}

export default async function EnTopicPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const page = topicBySlug.get(slug);
  if (!page) notFound();

  const isArea = page.kind === 'area';
  const area = page.area;
  const category = page.category;
  const name = isArea ? area.name : category!.name;
  const facts = topicFacts(page);
  const videos = facts.videos;
  const count = facts.count;
  const recommended = facts.recommended;
  const url = `${siteUrl}/topics/${slug}/`;
  const areaSlug = area.slug;
  const faqs = topicFaqs(page, facts);
  const thinCategories = isArea ? areaCategories(area.id).filter(c => !c.published) : [];

  const siblings = isArea ? areaTopics(area.id) : areaTopics(area.id).filter(c => c.id !== category!.id);

  const answer = isArea
    ? `HackerTube splits its videos into ${derived.stats.areas} areas and ${derived.stats.categories} categories. "${name}" is one of the areas, with ${count} videos collected and ${recommended} of them recommended on Hacker News. The list below is ordered by recommendation strength.`
    : `"${name}" is a category in the "${area.name}" area of HackerTube. It holds ${count} videos, and ${recommended} of them were recommended by at least one Hacker News user. The list below is ordered by recommendation strength (score).`;

  const years = facts.years;

  // Facts about this page's own subject, taken from its own rows.
  const {peak, topChannel, top} = facts;
  const topChannelHref = topChannel ? channelHref(topChannel.channel, 'en') : undefined;

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
          {'@type': 'ListItem', position: 2, name: 'Topics', item: `${siteUrl}/topics/`},
          {'@type': 'ListItem', position: 3, name, item: url},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': url + '#faq',
        inLanguage: 'en',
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
          ? `The videos and recommendation quotes collected by HackerTube in its ${name} area.`
          : `The videos and recommendation quotes collected by HackerTube in its ${name} category.`,
        inLanguage: 'en',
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
      <EnBreadcrumb items={[['Home', '/'], ['Topics', '/topics/'], [name, '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE DATA TOPICS</p>
        <h1>{name}</h1>
        <p className="lead">
          {isArea
            ? `Every video HackerTube collects in its ${name} area, with the original Hacker News recommendation quotes and the year distribution. All of it comes from the official open dataset.`
            : `Every video HackerTube collects in its ${name} category, ordered by how strongly Hacker News recommended it. All of it comes from the official open dataset.`}
        </p>
        <p className="fine">
          HackerTube Wiki editorial desk · dataset dated {derived.generated} · the counting rules are at the end of the page
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          <a href="#scope">What this covers</a>
          <a href="#observe">Editorial note</a>
          <a href="#list">The videos</a>
          <a href="#quotes">Recommendation quotes</a>
          <a href="#faq">Questions</a>
          <a href="#siblings">Related topics</a>
          <a href="#years">Years</a>
          <a href="#sources">Data sources</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">Short answer</p>
            <p>{answer}</p>
          </div>
          <dl className="factGrid">
            <div>
              <dt>Videos</dt>
              <dd>{count.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt>Recommended</dt>
              <dd>{recommended.toLocaleString('en-US')}</dd>
            </div>
            <div>
              <dt>Listed here</dt>
              <dd>{videos.length}</dd>
            </div>
            <div>
              <dt>Years</dt>
              <dd>{years.length ? `${years[0].year}–${years[years.length - 1].year}` : '—'}</dd>
            </div>
          </dl>

          <section id="scope">
            <h2>What this topic covers</h2>
            <p>
              {isArea
                ? `The ${name} area of the HackerTube taxonomy. ${
                    areaTopics(area.id).length
                  } categories in this area have their own page, listed at the end of this page.`
                : category!.description ?? `${name} is one of the categories in the HackerTube taxonomy.`}
            </p>
            {!isArea && category!.descriptionZh && (
              <p className="fine">
                The Chinese edition of this page translates the same official description:{' '}
                <Link href={`/zh/topics/${slug}/`} lang="zh-Hans">
                  中文页面
                </Link>
              </p>
            )}
          </section>

          <section id="observe">
            <h2>Editorial note</h2>
            <p>
              {isArea
                ? `The ${name} area holds ${count} videos, ${recommended} of them recommended on Hacker News — ${Math.round((recommended / Math.max(count, 1)) * 100)}% of the area.`
                : `${name} holds ${count} videos, ${recommended} of them recommended on Hacker News — ${Math.round((recommended / Math.max(count, 1)) * 100)}% of the category.`}
              {peak && ` The peak year for first-time recommendations is ${peak.year}, with ${peak.count} videos.`}
              {topChannel && (
                <>
                  {' The most represented channel is '}
                  {topChannelHref ? (
                    <Link href={topChannelHref}>{topChannel.channel}</Link>
                  ) : (
                    topChannel.channel
                  )}
                  {`, with ${topChannel.count} videos.`}
                </>
              )}
            </p>
            {!isArea && top && (
              <p>
                The highest-scoring video on this page is “{top.title}” ({top.channel}): score {top.score},
                recommended in {top.recMonths} separate months, {top.mentions} labeled Hacker News comments.
              </p>
            )}
          </section>

          <section id="list">
            <h2>{isArea ? `The strongest videos in ${name}` : `${name}: the strongest videos`}</h2>
            <p>
              The order comes from the <code>score</code> field in the official dataset: the number of
              months in which the video was recommended, with a strong recommendation counting extra.
              HN comments are the number of labeled comments. The links point at the original YouTube
              videos; this page hosts none of them. The strongest videos also have a page of their
              own on this wiki, and those titles link to it.
            </p>
            <VideoTable
              videos={videos}
              caption={
                isArea
                  ? `Videos in the ${name} area, by Hacker News recommendation strength`
                  : `Videos in the ${name} category, by Hacker News recommendation strength`
              }
              videoHref={video => featuredPath(video.vid, 'en')}
            />
          </section>

          <section id="quotes">
            <h2>How Hacker News described them</h2>
            <p>
              These are the original recommendation comments kept in the dataset, quoted verbatim with
              a link back to the thread, without rewriting.
            </p>
            <QuoteList videos={videos} />
          </section>

          <section id="siblings">
            <h2>{isArea ? `Categories in ${name}` : `Other topics in the same area`}</h2>
            <p>
              {isArea
                ? `These are the categories in the ${name} area that have their own page. The ones with fewer than ten videos are too thin for a page of their own, so they are listed here as text.`
                : `"${name}" belongs to the "${area.name}" area. These are the other published topics in it:`}
            </p>
            <div className="related">
              {siblings.map(c => (
                <Link key={c.id} href={`/topics/${c.slug}/`}>
                  {c.name} ({c.videoCount} videos) →
                </Link>
              ))}
              {thinCategories.map(c => (
                <span key={c.id}>
                  {c.name} ({c.videoCount} videos · too thin for a page of its own)
                </span>
              ))}
              <Link href={`/topics/${areaSlug}/`}>
                See the whole {area.name} area →
              </Link>
              <Link href={`/zh/topics/${slug}/`} lang="zh-Hans">
                中文页面 →
              </Link>
            </div>
          </section>

          <section id="years">
            <h2>Year distribution</h2>
            <p>
              Counted by the year a video was first recommended on Hacker News, which shows when this
              subject was being discussed.
            </p>
            <div className="tableScroll">
              <table>
                <caption>Year of first recommendation</caption>
                <thead>
                  <tr>
                    <th scope="col">Year</th>
                    <th scope="col">Videos</th>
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
            <h2>Questions about this topic</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section id="sources" className="editorNote">
            <h2>Data sources and how the numbers were counted</h2>
            <p>
              Every number on this page comes from the official HackerTube open dataset (ODC-By 1.0),
              generated on {derived.generated}, published at{' '}
              <a href={derived.source}>hackertube.org/data</a>. The area and category structure comes
              from its taxonomy.json; the ranking fields come from videos.jsonl.
            </p>
            <p>
              The counting rules that matter: the same talk is uploaded more than once in the dataset,
              so the list is deduplicated by title; items marked <code>shelf_life: news</code> are
              excluded as time-sensitive; and the rankings only include videos that at least one user
              recommended, not merely linked to. These numbers change whenever the archive is
              reprocessed.
            </p>
            <div className="related">
              <Link href="/rankings/">The leaderboards →</Link>
              <Link href="/videos/">The 72 strongest videos →</Link>
              <Link href="/dataset/">How to use the open dataset →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
