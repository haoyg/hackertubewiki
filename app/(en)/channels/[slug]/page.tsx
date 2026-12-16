import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName, organization} from '../../../../lib/site';
import {derived} from '../../../../lib/en/topics';
import {channelBySlug, channelPath, channelRows, videoPageFor} from '../../../../lib/channels';
import {EnBreadcrumb, VideoTable} from '../../parts';

export const dynamicParams = false;

export function generateStaticParams() {
  return channelRows.map(row => ({slug: row.slug}));
}

const LISTED = 30;

const titleOf = (slug: string) => {
  const row = channelBySlug.get(slug)!;
  return `${row.channel} — the ${row.videos.length} videos Hacker News recommends`;
};

const descriptionOf = (slug: string) => {
  const row = channelBySlug.get(slug)!;
  return `${row.note.en} The HackerTube dataset holds ${row.videos.length} ${row.channel} videos; ${row.recommended} of them were recommended on Hacker News, with ${row.mentions} labeled comments between them.`;
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{slug: string}>;
}): Promise<Metadata> {
  const {slug} = await params;
  if (!channelBySlug.has(slug)) return {title: 'Channel'};
  const title = titleOf(slug);
  const description = descriptionOf(slug);
  const image = {
    url: `/og/channel-${slug}.png`,
    width: 1200,
    height: 630,
    alt: `${channelBySlug.get(slug)!.channel} — ${siteName}`,
  };
  return {
    title,
    description,
    alternates: {
      canonical: channelPath(slug),
      languages: {
        en: channelPath(slug),
        'zh-Hans': `/zh/channels/${slug}/`,
        'x-default': channelPath(slug),
      },
    },
    openGraph: {
      type: 'website',
      url: channelPath(slug),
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

export default async function EnChannelPage({params}: {params: Promise<{slug: string}>}) {
  const {slug} = await params;
  const row = channelBySlug.get(slug);
  if (!row) notFound();

  const url = `${siteUrl}${channelPath(row.slug)}`;
  const listed = row.videos.slice(0, LISTED);
  const sourceNote = `The numbers come from HackerTube's official open dataset (ODC-By 1.0, generated ${derived.generated}). How the score is counted is explained on the dataset page, and the raw rows can be downloaded by anyone.`;

  const faqs: {question: string; answer: string}[] = [
    {
      question: `How many ${row.channel} videos are in the HackerTube dataset?`,
      answer: `${row.videos.length} videos published by ${row.channel} appear in the dataset. ${row.recommended} of them were recommended on Hacker News at least once, and together they carry ${row.mentions} labeled comments and ${row.score} points of recommendation score.`,
    },
    {
      question: `Which ${row.channel} video does Hacker News recommend most?`,
      answer: `“${row.top.title}” scores ${row.top.score}: recommended in ${row.top.recMonths} separate months, ${row.top.strongRecs} of them strong, with ${row.top.mentions} labeled Hacker News comments. It is listed first in the table below.`,
    },
    {
      question: `What subjects do the ${row.channel} videos cover?`,
      answer: row.topics.length
        ? `They fall into ${row.topics.length} of the site's topic pages, the biggest being ${row.topics
            .slice(0, 3)
            .map(topic => topic.name)
            .join(', ')}. Each topic page lists the rest of the catalogue in the same fields.`
        : 'They are spread across the topic pages of the site, which list the rest of the catalogue in the same fields.',
    },
    {question: 'Can I check these numbers myself?', answer: sourceNote},
  ];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
          {'@type': 'ListItem', position: 2, name: 'Channels', item: `${siteUrl}/channels/`},
          {'@type': 'ListItem', position: 3, name: row.channel, item: url},
        ],
      },
      {
        '@type': 'CollectionPage',
        '@id': `${url}#page`,
        url,
        name: titleOf(row.slug),
        description: descriptionOf(row.slug),
        inLanguage: 'en',
        dateModified: derived.generated,
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: listed.length,
          itemListElement: listed.map((video, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: video.title,
            url: videoPageFor(video, 'en')
              ? `${siteUrl}${videoPageFor(video, 'en')}`
              : video.url,
          })),
        },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        inLanguage: 'en',
        isPartOf: {'@id': `${siteUrl}/#website`},
        mainEntity: faqs.map(item => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {'@type': 'Answer', text: item.answer},
        })),
      },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <EnBreadcrumb items={[['Home', '/'], ['Channels', '/channels/'], [row.channel, '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE CHANNEL</p>
        <h1>{row.channel}</h1>
        <p className="lead">
          {row.videos.length} videos in the dataset · {row.recommended} recommended on Hacker News ·{' '}
          {row.mentions} labeled comments
        </p>
        <p className="fine">
          HackerTube Wiki editorial · Dataset generated {derived.generated} · The recordings stay on
          YouTube
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          <a href="#about">What this channel is</a>
          <a href="#numbers">The numbers</a>
          <a href="#videos">The videos</a>
          <a href="#topics">The topics</a>
          <a href="#faq">Questions</a>
          <a href="#sources">Source</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>
              Hacker News recommends {row.recommended} of the {row.videos.length}{' '}
              {row.channel} videos in the official dataset, and the one it recommends most is{' '}
              <strong>{row.top.title}</strong> with a score of {row.top.score} —{' '}
              <a href={row.top.url} rel="nofollow noopener" target="_blank">
                watch it on YouTube
              </a>
              .
            </p>
          </div>

          <section id="about">
            <h2>What this channel is</h2>
            <p>{row.note.en}</p>
            <p>
              The {row.videos.length} videos below are the {row.channel} recordings that appear in
              the HackerTube dataset. {row.recommended} of them were recommended on Hacker News at
              least once; the rest are in the dataset because another talk of theirs was.
            </p>
          </section>

          <section id="numbers">
            <h2>The numbers</h2>
            <div className="tableScroll">
              <table>
                <caption>What the official dataset records about {row.channel}</caption>
                <thead>
                  <tr>
                    <th scope="col">Field</th>
                    <th scope="col">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Videos in the dataset</th>
                    <td className="num">{row.videos.length}</td>
                  </tr>
                  <tr>
                    <th scope="row">Videos recommended on Hacker News</th>
                    <td className="num">{row.recommended}</td>
                  </tr>
                  <tr>
                    <th scope="row">Labeled Hacker News comments</th>
                    <td className="num">{row.mentions}</td>
                  </tr>
                  <tr>
                    <th scope="row">Recommendation score, added up</th>
                    <td className="num">{row.score}</td>
                  </tr>
                  <tr>
                    <th scope="row">Strongest video</th>
                    <td>
                      {row.top.title}{' '}
                      <span className="fine">(score {row.top.score}, {row.top.mentions} comments)</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Busiest year</th>
                    <td>
                      {row.peak ? `${row.peak.year} (${row.peak.count} videos)` : '—'}
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Years covered</th>
                    <td>
                      {row.years.length
                        ? `${row.years[0].year}–${row.years[row.years.length - 1].year}`
                        : '—'}
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The score is HackerTube&rsquo;s own signal: the number of months a video was
              recommended in, plus half a point for every month with a strong recommendation. It is
              explained in full on <Link href="/dataset/">the dataset page</Link>.
            </p>
          </section>

          <section id="videos">
            <h2>The videos</h2>
            <p>
              The {Math.min(LISTED, row.videos.length)} highest-scoring {row.channel} videos in the
              dataset
              {row.videos.length > LISTED ? `, out of ${row.videos.length} in total` : ''}. Videos
              with a page of their own are written about separately; the rest link straight to
              YouTube.
            </p>
            <VideoTable
              videos={listed}
              caption={`${row.channel} videos, ranked by recommendation score`}
              videoHref={video => videoPageFor(video, 'en')}
            />
          </section>

          {row.topics.length > 0 && (
            <section id="topics">
              <h2>Where they sit</h2>
              <p>
                The {row.channel} videos appear in{' '}
                {row.topics.slice(0, 8).map((topic, index) => (
                  <span key={topic.slug}>
                    {index > 0 ? ', ' : ''}
                    <Link href={`/topics/${topic.slug}/`}>{topic.name}</Link>{' '}
                    <span className="fine">({topic.count})</span>
                  </span>
                ))}
                . Those pages list the rest of the catalogue in the same fields.
              </p>
            </section>
          )}

          <section id="faq">
            <h2>Questions about this channel</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section id="sources" className="editorNote">
            <h2>Source</h2>
            <p>
              The statistics come from HackerTube&rsquo;s official open dataset (ODC-By 1.0),
              generated {derived.generated}, published at{' '}
              <a href={derived.source}>hackertube.org/data</a>. The recordings themselves are
              published by {row.channel} on YouTube and are not republished here.
            </p>
            <p>
              Published by <Link href="/about/">{organization.name}</Link>, an independent
              editorial project that is not affiliated with Andrej Karpathy, HackerTube, YouTube,
              Google or Hacker News. The Chinese edition of this page is at{' '}
              <Link href={`/zh/channels/${row.slug}/`} lang="zh-Hans">
                /zh/channels/{row.slug}/
              </Link>
              .
            </p>
          </section>

          <section>
            <h2>Keep browsing</h2>
            <div className="related">
              <Link href="/channels/">Every channel →</Link>
              <Link href="/videos/">The strongest videos →</Link>
              <Link href="/topics/">Browse by topic →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
