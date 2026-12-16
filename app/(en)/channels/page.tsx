import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../lib/site';
import {derived} from '../../../lib/en/topics';
import {channelPath, channelRows} from '../../../lib/channels';
import {EnBreadcrumb} from '../parts';

const title = 'The channels Hacker News recommends most';
const description = `The ${channelRows.length} channels with the most videos in the HackerTube open dataset — how many videos each one has, how many Hacker News comments mention them, and which of their talks score highest. Dataset dated ${derived.generated}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/channels/',
    languages: {en: '/channels/', 'zh-Hans': '/zh/channels/', 'x-default': '/channels/'},
  },
  openGraph: {
    type: 'website',
    url: '/channels/',
    title,
    description,
    images: [{url: '/og/channels.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/channels.png'],
  },
};

export default function EnChannelsIndex() {
  const faqs = [
    {
      question: 'Which channel has the most videos in the HackerTube dataset?',
      answer: `${channelRows[0].channel}, with ${channelRows[0].videos.length} videos. ${
        channelRows[0].recommended
      } of them were recommended on Hacker News, and together they carry ${
        channelRows[0].mentions
      } labeled comments.`,
    },
    {
      question: 'What does a channel page show?',
      answer: 'The videos that channel has in the dataset, ranked by the project’s own recommendation score, with the months each one was recommended in, the labeled Hacker News comments about it, the topics it belongs to and a written note on what the channel is. Videos that rank high enough have a page of their own as well.',
    },
    {
      question: 'Is there a Chinese edition of these pages?',
      answer: 'Yes. Every channel page has a Chinese edition with the same numbers written in Chinese, and the Chinese index is at /zh/channels/. The two editions are linked to each other, so a search engine can tell that they are the same page in two languages.',
    },
    {
      question: 'Why only these channels and not all 1,900?',
      answer: 'A page per channel only earns its place if there is something to write. These are the channels with at least ten videos in the dataset, which is where a list is long enough to be worth reading; the rest of the catalogue is browsable by topic and by year.',
    },
  ];

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
          {'@type': 'ListItem', position: 2, name: 'Channels', item: `${siteUrl}/channels/`},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/channels/#faq`,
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
        '@id': `${siteUrl}/channels/#page`,
        url: `${siteUrl}/channels/`,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        dateModified: derived.generated,
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: channelRows.length,
          itemListElement: channelRows.map((row, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: row.channel,
            url: `${siteUrl}${channelPath(row.slug)}`,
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
      <EnBreadcrumb items={[['Home', '/'], ['Channels', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE CHANNELS</p>
        <h1>The channels Hacker News recommends most</h1>
        <p className="lead">
          One page per channel: what the channel is, which of its videos the Hacker News crowd
          keeps recommending, the score they earned and the topics they sit in. Every number comes
          from the official open dataset.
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
              These are the {channelRows.length} channels that hold at least ten videos in the
              HackerTube dataset. The same <Link href="/rankings/top-channels/">channel
              leaderboard</Link> ranks them by count; these pages add what each channel made and how
              well Hacker News received it.
            </p>
          </div>

          <section id="list">
            <h2>The list</h2>
            <div className="tableScroll">
              <table>
                <caption>Channels with the most videos in the dataset</caption>
                <thead>
                  <tr>
                    <th scope="col">#</th>
                    <th scope="col">Channel</th>
                    <th scope="col">Videos</th>
                    <th scope="col">Recommended</th>
                    <th scope="col">HN comments</th>
                    <th scope="col">Top video</th>
                  </tr>
                </thead>
                <tbody>
                  {channelRows.map((row, i) => (
                    <tr key={row.slug}>
                      <td className="num">{i + 1}</td>
                      <th scope="row">
                        <Link href={channelPath(row.slug)}>{row.channel}</Link>
                      </th>
                      <td className="num">{row.videos.length}</td>
                      <td className="num">{row.recommended}</td>
                      <td className="num">{row.mentions}</td>
                      <td>{row.top.title}</td>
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
              of this index is at <Link href="/zh/channels/" lang="zh-Hans">/zh/channels/</Link>. The
              whole list is also published as a feed:{' '}
              <a href="/channels/rss.xml">/channels/rss.xml</a>.
            </p>
          </section>

          <section>
            <h2>Keep browsing</h2>
            <div className="related">
              <Link href="/rankings/">Every leaderboard →</Link>
              <Link href="/videos/">The strongest videos →</Link>
              <Link href="/topics/">Browse by topic →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
