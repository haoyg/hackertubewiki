import type {Metadata} from 'next';
import Link from 'next/link';
import {notFound} from 'next/navigation';
import {siteUrl, siteName, organization} from '../../../../lib/site';
import {derived, contentTypeLabel, levelLabel} from '../../../../lib/en/topics';
import {
  featuredByVid,
  featuredVideos,
  relatedVideos,
  videoCategories,
  videoPath,
} from '../../../../lib/video-pages';
import {channelHref} from '../../../../lib/channels';

import {EnBreadcrumb} from '../../parts';

export const dynamicParams = false;

export function generateStaticParams() {
  return featuredVideos.map(video => ({vid: video.vid}));
}

const titleOf = (video: (typeof featuredVideos)[number]) =>
  `${video.title} — HackerTube video notes and discussion`;

const descriptionOf = (video: (typeof featuredVideos)[number]) =>
  `Why Hacker News recommends “${video.title}”: score ${video.score}, recommended in ${
    video.recMonths
  } separate months, ${video.mentions} labeled comments. ${video.channel}${
    video.year ? `, ${video.year}` : ''
  }.`;

export async function generateMetadata({
  params,
}: {
  params: Promise<{vid: string}>;
}): Promise<Metadata> {
  const {vid} = await params;
  const video = featuredByVid.get(vid);
  if (!video) return {title: 'Video'};
  const title = titleOf(video);
  const description = descriptionOf(video);
  const image = {
    url: `/og/video-${video.vid}.png`,
    width: 1200,
    height: 630,
    alt: `${video.title} — ${siteName}`,
  };
  return {
    title,
    description,
    alternates: {
      canonical: videoPath(video.vid),
      languages: {
        en: videoPath(video.vid),
        'zh-Hans': `/zh/videos/${video.vid}/`,
        'x-default': videoPath(video.vid),
      },
    },
    openGraph: {
      type: 'article',
      url: videoPath(video.vid),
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

export default async function EnVideoPage({params}: {params: Promise<{vid: string}>}) {
  const {vid} = await params;
  const video = featuredByVid.get(vid);
  if (!video) notFound();

  const url = `${siteUrl}${videoPath(video.vid)}`;
  const categories = videoCategories(video);
  const related = relatedVideos(video);
  const why = video.why ?? 'Hacker News keeps recommending this video.';
  const channelUrl = channelHref(video.channel, 'en');
  const sourceNote = `The numbers come from HackerTube's official open dataset (ODC-By 1.0, generated ${derived.generated}). The counting rules are the same as on the leaderboards: titles are deduplicated, videos marked shelf_life: news are left out as time-sensitive, and only videos that somebody recommended are counted.`;

  const faqs: {question: string; answer: string}[] = [
    {
      question: `What is “${video.title}” about?`,
      answer: `${why} It is published by ${video.channel}${
        video.year ? ` and was first recommended on Hacker News in ${video.year}` : ''
      }. The recording is on YouTube, and this page collects what the official open dataset says about it: the recommendation score, the months it was recommended in, and the comments people left.`,
    },
    {
      question: `Why is “${video.title}” on the HackerTube leaderboards?`,
      answer: `It scores ${video.score}, which means it was recommended in ${video.recMonths} separate months and ${video.strongRecs} of those months carried a strong recommendation. ${video.mentions} labeled Hacker News comments mention it, and ${video.recommenders} different people recommended it.`,
    },
    {
      question: `Who made “${video.title}”?`,
      answer: `The channel is ${video.channel}${
        video.year ? `, and the video dates from ${video.year}` : ''
      }. ${video.contentType ? `It is filed as ${contentTypeLabel[video.contentType]?.toLowerCase() ?? video.contentType}` : ''}${
        video.level ? ` at the ${levelLabel[video.level]?.toLowerCase() ?? video.level} level` : ''
      }. The video itself is on YouTube; this wiki publishes the statistics around it, not the recording.`,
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
          {'@type': 'ListItem', position: 2, name: 'Videos', item: `${siteUrl}/videos/`},
          {'@type': 'ListItem', position: 3, name: video.title, item: url},
        ],
      },
      {
        '@type': 'VideoObject',
        '@id': `${url}#video`,
        name: video.title,
        description: why,
        thumbnailUrl: [`https://i.ytimg.com/vi/${video.vid}/hqdefault.jpg`],
        uploadDate: video.year ? `${video.year}` : undefined,
        embedUrl: `https://www.youtube-nocookie.com/embed/${video.vid}`,
        contentUrl: video.url,
        url,
        inLanguage: 'en',
        publisher: {'@id': `${siteUrl}/#organization`},
        creator: {'@type': 'Organization', name: video.channel},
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
      {
        '@type': 'WebPage',
        '@id': `${url}#page`,
        url,
        name: titleOf(video),
        description: descriptionOf(video),
        inLanguage: 'en',
        dateModified: derived.generated,
        isPartOf: {'@id': `${siteUrl}/#website`},
        about: {'@id': `${url}#video`},
        publisher: {'@id': `${siteUrl}/#organization`},
      },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <EnBreadcrumb items={[['Home', '/'], ['Videos', '/videos/'], [video.title, '']]} />
      <div className="articleHeader">
        <p className="indexLabel">HACKERTUBE VIDEO</p>
        <h1>{video.title}</h1>
        <p className="lead">
          {channelUrl ? <Link href={channelUrl}>{video.channel}</Link> : video.channel}
          {video.year ? ` · ${video.year}` : ''} ·{' '}
          {video.contentType ? (contentTypeLabel[video.contentType] ?? video.contentType) : 'video'}
          {video.level ? ` · ${levelLabel[video.level] ?? video.level}` : ''}
        </p>
        <p className="fine">
          HackerTube Wiki editorial · Dataset generated {derived.generated} · The recording is on
          YouTube
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          <a href="#what">What it is</a>
          <a href="#numbers">The numbers</a>
          <a href="#why">Why it is recommended</a>
          <a href="#quote">What people said</a>
          <a href="#fit">Where it fits</a>
          <a href="#faq">Questions</a>
          <a href="#sources">Source</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>
              {why} It scores {video.score} on HackerTube&rsquo;s own scale, which puts it{' '}
              {featuredByVid.size > 1 ? 'in the top of the catalogue' : 'on the leaderboards'} —{' '}
              <a href={video.url} rel="nofollow noopener" target="_blank">
                watch it on YouTube
              </a>
              .
            </p>
          </div>

          <section id="what">
            <h2>What it is</h2>
            <p>
              <strong>{video.title}</strong> is a{' '}
              {video.contentType ? (contentTypeLabel[video.contentType] ?? video.contentType) : 'video'}{' '}
              published by{' '}
              {video.channel}
              {video.year ? ` in ${video.year}` : ''}.{' '}
              {video.primaryTopic
                ? `Its subject on HackerTube is ${video.primaryTopic}.`
                : ''}{' '}
              {video.shelfLife === 'evergreen'
                ? 'It is filed as evergreen material, which is the project\'s way of saying that it still matters outside the news cycle.'
                : video.shelfLife === 'news'
                  ? 'It is filed as time-sensitive material.'
                  : ''}
            </p>
            <p>
              <a href={video.url} rel="nofollow noopener" target="_blank">
                Watch “{video.title}” on YouTube →
              </a>
            </p>
          </section>

          <section id="numbers">
            <h2>The numbers</h2>
            <div className="tableScroll">
              <table>
                <caption>What the official dataset records about this video</caption>
                <thead>
                  <tr>
                    <th scope="col">Field</th>
                    <th scope="col">Value</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Recommendation score</th>
                    <td className="num">{video.score}</td>
                  </tr>
                  <tr>
                    <th scope="row">Months it was recommended in</th>
                    <td className="num">{video.recMonths}</td>
                  </tr>
                  <tr>
                    <th scope="row">Months with a strong recommendation</th>
                    <td className="num">{video.strongRecs}</td>
                  </tr>
                  <tr>
                    <th scope="row">Labeled Hacker News comments</th>
                    <td className="num">{video.mentions}</td>
                  </tr>
                  <tr>
                    <th scope="row">People who recommended it</th>
                    <td className="num">{video.recommenders}</td>
                  </tr>
                  <tr>
                    <th scope="row">First recommended</th>
                    <td>{video.year ?? '—'}</td>
                  </tr>
                  <tr>
                    <th scope="row">Last recommended</th>
                    <td>{video.lastYear ?? '—'}</td>
                  </tr>
                  <tr>
                    <th scope="row">Strong / plain / reference mentions</th>
                    <td className="num">
                      {video.stances.strong_rec ?? 0} / {video.stances.rec ?? 0} /{' '}
                      {video.stances.reference ?? 0}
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

          <section id="why">
            <h2>Why it is recommended</h2>
            <p>{why}</p>
            <p>
              That pattern is what the score measures. A video that is recommended once by one
              enthusiastic person gets a small number; this one was recommended in {video.recMonths}{' '}
              separate months by {video.recommenders} different people, and the archive keeps up to
              20 labeled comments per video, of which {video.mentions} are recorded here.
            </p>
          </section>

          {video.quote && (
            <section id="quote">
              <h2>What people said</h2>
              <ul className="quoteList">
                <li>
                  <blockquote>“{video.quote.text}”</blockquote>
                  <p className="fine">
                    — Hacker News comment
                    {video.quote.url && (
                      <>
                        {' '}
                        <a href={video.quote.url} rel="nofollow noopener" target="_blank">
                          {video.quote.commentId}
                        </a>
                      </>
                    )}
                    , {video.quote.year}
                  </p>
                </li>
              </ul>
            </section>
          )}

          <section id="fit">
            <h2>Where it fits</h2>
            <p>
              This video sits in{' '}
              {categories.map((category, index) => (
                <span key={category.slug}>
                  {index > 0 ? ', ' : ''}
                  <Link href={`/topics/${category.slug}/`}>{category.name}</Link>
                </span>
              ))}
              . Those pages list the rest of the catalogue in the same fields.
            </p>
            {related.length > 0 && (
              <>
                <p>Featured videos in the same fields:</p>
                <ul>
                  {related.map(item => (
                    <li key={item.vid}>
                      <Link href={videoPath(item.vid)}>{item.title}</Link>{' '}
                      <span className="fine">
                        — {item.channel}, score {item.score}
                      </span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>

          <section id="faq">
            <h2>Questions about this video</h2>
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
              <a href={derived.source}>hackertube.org/data</a>. The video itself is published by{' '}
              {video.channel} on YouTube and is not republished here — this page is an editorial
              note about it, written from the public dataset.
            </p>
            <p>
              Published by <Link href="/about/">{organization.name}</Link>, an independent
              editorial project that is not affiliated with Andrej Karpathy, HackerTube, YouTube,
              Google or Hacker News. The Chinese edition of this page is at{' '}
              <Link href={`/zh/videos/${video.vid}/`} lang="zh-Hans">
                /zh/videos/{video.vid}/
              </Link>
              .
            </p>
          </section>

          <section>
            <h2>Keep browsing</h2>
            <div className="related">
              <Link href="/videos/">Every featured video →</Link>
              <Link href="/rankings/most-recommended/">The recommendation leaderboard →</Link>
              <Link href="/topics/">Browse by topic →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
