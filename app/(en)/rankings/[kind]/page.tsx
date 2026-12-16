import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName} from '../../../../lib/site';
import {derived, rankings} from '../../../../lib/en/topics';
import {rankingBySlug, rankingKinds} from '../../../../lib/en/meta';
import {EnBreadcrumb, QuoteList, VideoTable} from '../../parts';
import {featuredPath} from '../../../../lib/video-pages';
import {channelHref} from '../../../../lib/channels';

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

  /**
   * The questions each list answers about itself, built from the rows on the
   * page, so the answers cannot contradict the table above them.
   */
  const sourceNote = `All of the numbers come from HackerTube's official open dataset (ODC-By 1.0, generated ${derived.generated}). The counting rules are at the end of the page: titles are deduplicated, videos marked shelf_life: news are left out as time-sensitive, and only videos that somebody recommended are counted.`;
  const faqs: {question: string; answer: string}[] = isChannels
    ? [
        {
          question: 'Which YouTube channel has the most videos in HackerTube?',
          answer: `${rankings.topChannels[0].channel} has the most, with ${rankings.topChannels[0].count} videos in the dataset and a total recommendation score of ${rankings.topChannels[0].score}. The score is the sum of the scores of those videos.`,
        },
        {
          question: 'What does the total score of a channel mean?',
          answer: 'It is the sum of the scores of all of that channel\'s videos in the dataset. The score of a video is the number of months it was recommended, plus half a point for every month with a strong recommendation, so the total measures how densely a channel gets recommended rather than how many videos it has.',
        },
        {
          question: 'How are the channels counted?',
          answer: 'By the number of video rows in the dataset, with duplicate titles merged and time-sensitive items removed. A channel with many videos that nobody recommended can therefore sit below a smaller channel with a high total score.',
        },
        {question: 'Can I check these numbers myself?', answer: sourceNote},
      ]
    : isYear
      ? [
          {
            question: 'In which year were the most HackerTube videos first recommended?',
            answer: `${rankings.byYear.reduce((a, b) => (b.count > a.count ? b : a)).year}, with ${rankings.byYear.reduce((a, b) => (b.count > a.count ? b : a)).count} videos. The list runs from ${rankings.byYear[0].year} to ${rankings.byYear[rankings.byYear.length - 1].year}.`,
          },
          {
            question: 'What does first_year mean?',
            answer: 'It is the year a video was first recommended on Hacker News, not the year it was uploaded to YouTube. A talk given years ago and recommended for the first time in 2025 is counted in 2025.',
          },
          {
            question: 'Does HackerTube only collect old videos?',
            answer: 'No. The recent years are well represented, which shows that the catalogue keeps taking in new material rather than being an archive of old talks.',
          },
          {question: 'Can I check these numbers myself?', answer: sourceNote},
        ]
      : kind === 'most-discussed'
        ? [
            {
              question: 'Which HackerTube video has the most Hacker News mentions?',
              answer: `“${list[0].title}” (${list[0].channel}) leads with ${list[0].mentions} labeled comments. The dataset keeps at most 20 mentions per video, so this is the maximum it can record.`,
            },
            {
              question: 'Is being discussed the same as being recommended?',
              answer: 'No. The mentions count includes references, jokes and criticism, not only recommendations. The recommendation leaderboard uses the score field, which counts the months a video was recommended in.',
            },
            {
              question: 'Is the mention count the whole discussion?',
              answer: 'No. The dataset keeps at most 20 labeled comments per video, so the number is a floor on the discussion rather than the full amount of it.',
            },
            {question: 'Can I check these numbers myself?', answer: sourceNote},
          ]
        : kind === 'recent'
          ? [
              {
                question: 'Which recently recommended HackerTube video scores the highest?',
                answer: `“${list[0].title}” (${list[0].channel}), score ${list[0].score}, last recommended in ${list[0].lastYear}.`,
              },
              {
                question: 'What counts as recent on this list?',
                answer: 'A video whose last_year is 2025 or later — that is, one that was still recommended or mentioned on Hacker News within the last two years. The videos themselves are not new.',
              },
              {
                question: 'Why does an old talk still appear here?',
                answer: 'A talk can keep being recommended long after it was published, and HackerTube scores the spread of recommendations across months rather than the age of the video. A talk that keeps coming back is exactly what that signal is meant to find.',
              },
              {question: 'Can I check these numbers myself?', answer: sourceNote},
            ]
          : [
              {
                question: 'Which HackerTube video is the most recommended one?',
                answer: `“${list[0].title}” (${list[0].channel}), with a score of ${list[0].score}: recommended in ${list[0].recMonths} separate months, ${list[0].strongRecs} of them with a strong recommendation, and ${list[0].mentions} labeled Hacker News comments.`,
              },
              {
                question: 'How is the score of a HackerTube video computed?',
                answer: 'score = the number of months the video was recommended + 0.5 × the number of those months with a strong recommendation. A video recommended in 5 different months, 2 of them strong, scores 6. That is HackerTube\'s own signal, not one invented for this wiki.',
              },
              {
                question: 'What is the difference between the score and the mention count?',
                answer: 'The score measures how widely and how persistently a video was recommended; the mention count measures how many labeled comments it has, up to the 20 the dataset keeps per video. A video with few mentions but a high score was recommended in many different months by few people each time.',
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
          {'@type': 'ListItem', position: 2, name: 'Leaderboards', item: `${siteUrl}/rankings/`},
          {'@type': 'ListItem', position: 3, name: page.label, item: url},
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
          <a href="#faq">Questions</a>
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
                    {rankings.topChannels.map(row => {
                      const href = channelHref(row.channel, 'en');
                      return (
                      <tr key={row.channel}>
                        <th scope="row">
                          {href ? <Link href={href}>{row.channel}</Link> : row.channel}
                        </th>
                        <td className="num">{row.count}</td>
                        <td className="num">{row.score}</td>
                      </tr>
                      );
                    })}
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
                  videoHref={video => featuredPath(video.vid, 'en')}
                />
                <QuoteList videos={list} />
              </>
            )}
          </section>

          <section id="faq">
            <h2>Questions about this list</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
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
              <Link href="/videos/">The 72 strongest videos →</Link>
              <Link href="/topics/">Browse by topic →</Link>
              <Link href="/dataset/">How to use the dataset →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
