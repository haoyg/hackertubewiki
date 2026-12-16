import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName, organization} from '../../../lib/site';
import {derived} from '../../../lib/en/topics';
import {EnBreadcrumb} from '../parts';

const title = 'The HackerTube open dataset: files, fields and how to build on it';
const description = `A plain-English guide to HackerTube's open dataset (ODC-By 1.0): the 7 files, the score formula, the stance labels, the semantic search vectors and the official stats endpoints. Data dated ${derived.generated}.`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/dataset/',
    languages: {en: '/dataset/', 'zh-Hans': '/zh/dataset/', 'x-default': '/dataset/'},
  },
  openGraph: {
    type: 'website',
    url: '/dataset/',
    title,
    description,
    images: [{url: '/og/dataset.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'en_US',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/dataset.png'],
  },
};

const files = [
  {
    name: 'videos.jsonl',
    rows: '6,454 rows, ordered by score from high to low',
    what: 'One row per video. The core table — every other file joins to it through the video id.',
  },
  {
    name: 'mentions.jsonl',
    rows: '39,834 rows',
    what: 'One labeled Hacker News comment per row, with a stance label, a short reason and an excerpt of the original text.',
  },
  {
    name: 'taxonomy.json',
    rows: '16 areas / 150 categories',
    what: 'The topic tree. Category descriptions carry synonyms, which makes them usable directly for search matching.',
  },
  {
    name: 'related.jsonl',
    rows: '3,778 rows',
    what: 'Videos that the same set of Hacker News users recommended together, at most 20 per row, ordered by how many people recommended both.',
  },
  {
    name: 'embeddings.npy',
    rows: '6,454 × 384 float16 matrix',
    what: 'One semantic vector per video, for semantic retrieval and “similar video” recommendations.',
  },
  {
    name: 'embedding_ids.json',
    rows: '6,454 ids',
    what: 'The mapping from row numbers in the vector matrix to the video ids in videos.jsonl.',
  },
  {
    name: 'DATA.md',
    rows: '—',
    what: 'The documentation the project ships for people and for AI agents. Most of this page is drawn from it, and checked against the published rows.',
  },
];

const faqs = [
  {
    question: 'How do I download the HackerTube dataset?',
    answer: 'Download the whole archive as hackertube-data.zip (about 17 MB) from hackertube.org/data, or fetch a single file such as videos.jsonl or mentions.jsonl directly. No API key is needed, and the license is ODC-By 1.0, so it can be used and redistributed freely.',
  },
  {
    question: 'What does the score mean and how is it computed?',
    answer: 'score = the number of months the video was recommended + 0.5 × the number of those months with a strong recommendation. A video recommended in 5 separate months, 2 of them strong, scores 6. This is HackerTube’s own ranking signal.',
  },
  {
    question: 'Does the dataset include YouTube view counts and likes?',
    answer: 'No. YouTube’s own metadata is not redistributed with the dataset, because the YouTube API terms do not allow it. Getting those numbers means applying for a free YouTube Data API key yourself.',
  },
  {
    question: 'Can I build semantic search on this dataset?',
    answer: 'Yes. embeddings.npy is a 6,454 × 384 float16 matrix, L2-normalized, produced with BAAI/bge-small-en-v1.5. Encode your query with the same model and the dot product is the similarity. No API key is involved.',
  },
];

export default function EnDatasetPage() {
  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: 'Home', item: `${siteUrl}/`},
          {'@type': 'ListItem', position: 2, name: 'Open dataset', item: `${siteUrl}/dataset/`},
        ],
      },
      {
        '@type': 'TechArticle',
        '@id': `${siteUrl}/dataset/#article`,
        url: `${siteUrl}/dataset/`,
        mainEntityOfPage: {'@type': 'WebPage', '@id': `${siteUrl}/dataset/`},
        headline: title,
        name: title,
        description,
        inLanguage: 'en',
        datePublished: '2026-11-03',
        dateModified: derived.generated,
        image: {
          '@type': 'ImageObject',
          url: `${siteUrl}/og/dataset.png`,
          width: 1200,
          height: 630,
        },
        author: {'@type': 'Organization', name: siteName, url: `${siteUrl}/about/`},
        publisher: {'@id': `${siteUrl}/#organization`},
        isPartOf: {'@id': `${siteUrl}/#website`},
        about: {'@type': 'Thing', name: 'HackerTube open dataset'},
        citation: [
          {
            '@type': 'CreativeWork',
            name: 'HackerTube open dataset (ODC-By 1.0)',
            url: derived.source,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/dataset/#faq`,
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
        '@id': `${siteUrl}/dataset/`,
        url: `${siteUrl}/dataset/`,
        name: title,
        description,
        inLanguage: 'en',
        dateModified: derived.generated,
        isPartOf: {'@id': `${siteUrl}/#website`},
        about: {'@id': `${siteUrl}/#organization`},
        publisher: {'@id': `${siteUrl}/#organization`},
        mainEntity: {'@id': `${siteUrl}/dataset/#article`},
      },
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <EnBreadcrumb items={[['Home', '/'], ['Open dataset', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">THE OPEN DATASET</p>
        <h1>{title}</h1>
        <p className="lead">
          HackerTube publishes the data behind it. The archive is released under ODC-By 1.0, so
          anyone can download it, reproduce every number on this wiki, or build a recommender of
          their own.
        </p>
        <p className="fine">
          HackerTube Wiki editorial · Dataset generated {derived.generated} · License ODC-By 1.0
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>On this page</strong>
          <a href="#download">Downloading it</a>
          <a href="#files">The seven files</a>
          <a href="#score">What score means</a>
          <a href="#stance">Stance labels</a>
          <a href="#embedding">Semantic search</a>
          <a href="#pitfalls">Before you use it</a>
          <a href="#api">Official stats endpoints</a>
          <a href="#faq">Questions</a>
          <a href="#sources">Source and license</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">THE SHORT ANSWER</p>
            <p>
              The dataset is one zip archive containing 6,454 videos, 39,834 labeled Hacker News
              comments, 150 topic categories and a set of 384-dimensional semantic vectors. No API
              key is needed to download it, it is free to use under ODC-By 1.0, and the download
              page is <a href={derived.source}>hackertube.org/data</a>.
            </p>
          </div>

          <section id="download">
            <h2>Downloading it</h2>
            <p>
              The whole archive is available from <a href={derived.source}>hackertube.org/data</a>,
              and individual files can be fetched directly:
            </p>
            <div className="codeBand">
              <pre>
                <code>{`curl -O https://hackertube.org/download/hackertube-data.zip
curl -O https://hackertube.org/download/videos.jsonl
curl -O https://hackertube.org/download/mentions.jsonl`}</code>
              </pre>
              <p>
                The full archive is about 17 MB, of which mentions.jsonl is about 35 MB uncompressed.
                Every .jsonl file is UTF-8 with one JSON object per line, so it can be read into
                memory as a whole.
              </p>
            </div>
          </section>

          <section id="files">
            <h2>The seven files</h2>
            <div className="tableScroll">
              <table>
                <caption>The archive and what each file is for</caption>
                <thead>
                  <tr>
                    <th scope="col">File</th>
                    <th scope="col">Size</th>
                    <th scope="col">Contents</th>
                  </tr>
                </thead>
                <tbody>
                  {files.map(file => (
                    <tr key={file.name}>
                      <th scope="row">
                        <code>{file.name}</code>
                      </th>
                      <td>{file.rows}</td>
                      <td>{file.what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p>
              The joins are simple: the <code>vid</code> in <code>mentions.jsonl</code> points at
              the <code>vid</code> in <code>videos.jsonl</code>; <code>categories[].id</code> in{' '}
              <code>videos.jsonl</code> points at a category id in <code>taxonomy.json</code>; and
              row <i>i</i> of the vector matrix corresponds to <code>embedding_ids.json[i]</code>.
            </p>
          </section>

          <section id="score">
            <h2>What score means, and why it is the important field</h2>
            <p>
              <code>score</code> is HackerTube&rsquo;s own quality score and the signal it sorts
              by. The formula is:
            </p>
            <p>
              <strong>
                score = the number of months it was recommended + 0.5 × the number of months with a
                strong recommendation
              </strong>
            </p>
            <p>
              In other words, a video recommended by different people in 5 separate months, 2 of them
              with a strong recommendation, scores 6. Sort by score to get &ldquo;the best&rdquo;;
              sample from score to get &ldquo;something interesting&rdquo;. Every leaderboard on
              this wiki uses this field — no second scoring scheme was invented for the site.
            </p>
            <p>
              <Link href="/topics/">Browse the topic pages, ranked by score →</Link>
            </p>
          </section>

          <section id="stance">
            <h2>Stance labels: not every mention is a recommendation</h2>
            <p>
              The dataset gives each Hacker News comment a stance. This is one of its most useful
              parts:
            </p>
            <div className="tableScroll">
              <table>
                <caption>stance values</caption>
                <thead>
                  <tr>
                    <th scope="col">Value</th>
                    <th scope="col">Meaning</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      <code>strong_rec</code>
                    </th>
                    <td>An enthusiastic recommendation; it counts extra weight towards the score</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>rec</code>
                    </th>
                    <td>Points at the video, but in a flat tone</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>reference</code>
                    </th>
                    <td>A neutral mention or a citation — not a recommendation</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>joke</code>
                    </th>
                    <td>A joke or a punchline</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>critical</code>
                    </th>
                    <td>Criticism or a rebuttal</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The official documentation notes that roughly a quarter of the videos were only ever
              referenced and never recommended (<code>hn.recommenders == 0</code>), and that whether
              to show them is your decision. The leaderboards on this wiki count recommended videos
              only.
            </p>
          </section>

          <section id="embedding">
            <h2>Semantic search without an API key</h2>
            <p>
              <code>embeddings.npy</code> is a 6,454 × 384 float16 matrix, L2-normalized, produced
              with <code>BAAI/bge-small-en-v1.5</code> from each video&rsquo;s title, channel,
              topic, categories, summary and Hacker News recommendation reasons. Encode a query
              with the same model and the dot product is the similarity.
            </p>
            <div className="codeBand">
              <pre>
                <code>{`import json, numpy as np
emb = np.load("embeddings.npy").astype(np.float32)
ids = json.load(open("embedding_ids.json"))
row = {v: i for i, v in enumerate(ids)}
sims = emb @ emb[row["SxdOUGdseq4"]]
print([ids[i] for i in np.argsort(-sims)[1:6]])`}</code>
              </pre>
              <p>
                The official advice is to re-rank the top candidates with a cross-encoder, for
                example <code>jinaai/jina-reranker-v1-turbo-en</code>.
              </p>
            </div>
            <p>
              Thumbnails need no API either: <code>https://i.ytimg.com/vi/&lt;vid&gt;/hqdefault.jpg</code>{' '}
              is the author&rsquo;s own cover, and <code>hq2.jpg</code> is a frame taken from the
              middle of the video. For embedding the player, use{' '}
              <code>https://www.youtube-nocookie.com/embed/&lt;vid&gt;</code>.
            </p>
          </section>

          <section id="pitfalls">
            <h2>Before you use it</h2>
            <ul>
              <li>
                At most 20 mentions are kept per video, so <code>hn.mentions</code> is capped at 20.
                It is a floor on the discussion volume, not the whole of it.
              </li>
              <li>
                The same talk is sometimes uploaded twice under different video ids with nearly
                identical titles — deduplicate on a normalized title if you need to. The statistics
                on this wiki are already deduplicated; {derived.stats.duplicateRows} such groups
                were found in the published rows.
              </li>
              <li>
                <code>shelf_life == &quot;news&quot;</code> marks videos that only matter around a
                particular event; most interfaces should hide them by default. This wiki hides{' '}
                {derived.stats.news} of them.
              </li>
              <li>
                Stance, summaries and categories are all model-labeled. The quality is good, but
                there is a few percent of noise.
              </li>
              <li>
                YouTube&rsquo;s own metadata — view count, likes, duration, upload date, tags — is
                not redistributed with the dataset, because the YouTube API terms do not allow it.
                Getting those means applying for a free YouTube Data API key yourself.
              </li>
              <li>
                <code>mentions.text</code> is truncated to 1,500 characters, and links inside it are
                replaced with <code>[VIDEO]</code> or <code>[LINK]</code>.
              </li>
            </ul>
          </section>

          <section id="api">
            <h2>The official stats endpoints</h2>
            <p>
              Besides the archive, the project publishes two read-only endpoints that need no
              authentication. For monitoring or for page statistics they are cheaper than
              downloading the whole archive:
            </p>
            <div className="tableScroll">
              <table>
                <caption>Public endpoints</caption>
                <thead>
                  <tr>
                    <th scope="col">Endpoint</th>
                    <th scope="col">Returns</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      <code>hackertube.org/api/stats</code>
                    </th>
                    <td>
                      Live counts: videos, labeled comments, distinct recommenders, years covered,
                      areas and categories
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>hackertube.org/api/export</code>
                    </th>
                    <td>The file manifest: each file name, its row count, its byte size and when it
                      was generated
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              The counts move when the archive is re-run, so any figure you quote needs the date
              you read it. Every number on this wiki is labelled as the{' '}
              {derived.generated} snapshot of the dataset.
            </p>
          </section>

          <section id="faq">
            <h2>Questions about the dataset</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section id="sources" className="editorNote">
            <h2>Source and license</h2>
            <p>
              This page is drawn from DATA.md, the document the project ships with the dataset; the
              link is <a href={derived.source}>hackertube.org/data</a>. The dataset is published
              under ODC-By 1.0 and may be used and redistributed freely. What this wiki publishes
              are derived statistics computed from it, not the original archive.
            </p>
            <p>
              This page is published by <Link href="/about/">{organization.name}</Link>, an
              independent editorial project that is not affiliated with Andrej Karpathy,
              HackerTube, YouTube, Google, Anthropic, Hacker News or Y Combinator. The Chinese
              edition of this page is at <Link href="/zh/dataset/" lang="zh-Hans">/zh/dataset/</Link>.
            </p>
          </section>

          <section>
            <h2>Keep browsing</h2>
            <div className="related">
              <Link href="/topics/">Every topic →</Link>
              <Link href="/faq/">Frequently asked questions →</Link>
              <Link href="/">Home →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
