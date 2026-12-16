import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../lib/site';
import {derived} from '../../../lib/en/topics';
import {featuredVideos, videoPath} from '../../../lib/video-pages';
import {EnBreadcrumb} from '../parts';

const title = 'The 72 strongest HackerTube videos, one page each';
const description = `A page for each of the 72 highest-scoring videos in the HackerTube open dataset: what the talk is, why Hacker News recommends it, its score and the comments people left. Dataset dated ${derived.generated}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/videos/',
    languages: {en: '/videos/', 'zh-Hans': '/zh/videos/', 'x-default': '/videos/'},
  },
  openGraph: {
    type: 'website',
    url: '/videos/',
    title,
    description,
    images: [{url: '/og/videos.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/videos.png'],
  },
};

export default function EnVideosIndex() {
  const faqs = [
    {
      question: 'What is the most recommended HackerTube video?',
      answer: `“${featuredVideos[0].title}” by ${featuredVideos[0].channel}, with a score of ${featuredVideos[0].score}: recommended in ${featuredVideos[0].recMonths} separate months, ${featuredVideos[0].strongRecs} of them strong, and ${featuredVideos[0].mentions} labeled Hacker News comments.`,
    },
    {
      question: 'What is a HackerTube video page?',
      answer: 'Each page collects what the official open dataset says about one recording: what the talk is, why Hacker News recommends it, its score, the months it was recommended in, and one of the comments people left about it. The recording itself stays on YouTube — the pages here are editorial notes built from the public dataset.',
    },
    {
      question: 'Is there a Chinese edition of these pages?',
      answer: 'Yes. Every video page has a Chinese edition with the same numbers written in Chinese, and the Chinese edition of this index is at /zh/videos/. The two are linked to each other so a search engine can tell they are the same page in two languages.',
    },
    {
      question: 'Why only 72 videos and not all 6,000?',
      answer: 'These are the 72 videos the project ranks highest — the ones Hacker News recommends most strongly, plus the ones it discusses most. The rest of the catalogue is browsable by topic, and the leaderboards rank it by discussion, channel and year.',
    },
  ];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
          {'@type': 'ListItem', position: 2, name: 'Videos', item: `${siteUrl}/videos/`},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/videos/#faq`,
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
        '@id': `${siteUrl}/videos/#page`,
        url: `${siteUrl}/videos/`,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        dateModified: derived.generated,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: featuredVideos.length,
          itemListElement: featuredVideos.map((video, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: video.title,
            url: `${siteUrl}${videoPath(video.vid)}`,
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
      <EnBreadcrumb items={[['Home', '/'], ['Videos', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE VIDEOS</p>
        <h1>The 72 strongest videos</h1>
        <p className="lead">
          One page per video: what the talk is, why Hacker News keeps recommending it, the score it
          earned and the comments people left. Every page is written from the official open
          dataset, so the numbers can be checked by anyone.
        </p>
        <p className="fine">
          HackerTube Wiki editorial · Dataset generated {derived.generated} · The recordings stay on
          YouTube
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          <a href="#list">The list</a>
          <a href="#faq">Questions</a>
          <a href="#sources">Source</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>
              These are the 72 videos Hacker News recommends most strongly or discusses most, in
              the order the project&rsquo;s own score puts them. The score counts the months a video was
              recommended in and gives strong recommendations extra weight — the same signal that
              powers the <Link href="/rankings/most-recommended/">leaderboard</Link>.
            </p>
          </div>

          <section id="list">
            <h2>The list</h2>
            <div className="tableScroll">
              <table>
                <caption>The 72 highest-scoring videos in the dataset</caption>
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Video</th>
                    <th scope="col">Channel</th>
                    <th scope="col">Year</th>
                    <th scope="col">Score</th>
                    <th scope="col">HN comments</th>
                  </tr>
                </thead>
                <tbody>
                  {featuredVideos.map((video, i) => (
                    <tr key={video.vid}>
                      <td className="num">{i + 1}</td>
                      <th scope="row">
                        <Link href={videoPath(video.vid)}>{video.title}</Link>
                      </th>
                      <td>{video.channel}</td>
                      <td>{video.year ?? '—'}</td>
                      <td className="num">{video.score}</td>
                      <td className="num">{video.mentions}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section id="faq">
            <h2>Questions about these pages</h2>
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
              HackerTube&rsquo;s official open dataset (ODC-By 1.0), generated {derived.generated},
              published at <a href={derived.source}>hackertube.org/data</a>. How to read it is
              explained on the <Link href="/dataset/">open dataset page</Link>. The Chinese edition
              of this index is at <Link href="/zh/videos/" lang="zh-Hans">/zh/videos/</Link>. The
              whole list is also published as a feed:{' '}
              <a href="/videos/rss.xml">/videos/rss.xml</a>.
            </p>
          </section>

          <section>
            <h2>Keep browsing</h2>
            <div className="related">
              <Link href="/channels/">Browse by channel →</Link>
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
