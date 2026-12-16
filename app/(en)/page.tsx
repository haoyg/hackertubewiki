import type {Metadata} from 'next';
import Link from 'next/link';
import {ArrowRight, ArrowUpRight, Compass, MessageSquare, Code2} from 'lucide-react';
import {faqs, officialStats, homeUpdated} from '../../lib/content';
import {siteUrl, siteName} from '../../lib/site';
import {derived, publishedCategories} from '../../lib/en/topics';

const topTopics = publishedCategories.slice(0, 12);

export const metadata: Metadata = {
  title: 'What Is HackerTube? How to Use It and How It Differs from YouTube',
  description: `HackerTube is a video discovery site built from Hacker News recommendations — ${officialStats.videos.toLocaleString('en-US')} videos, ${officialStats.comments.toLocaleString('en-US')} labeled comments and ${officialStats.categories} topics. An independent, source-backed guide to using it and comparing it with YouTube.`,
  alternates: {
    canonical: '/',
    languages: {en: '/', 'zh-Hans': '/zh/', 'x-default': '/'},
  },
  openGraph: {
    type: 'website',
    url: '/',
    title: 'HackerTube Wiki — The Unofficial Guide to HackerTube',
    description: `What HackerTube is, how to use it, and how it differs from YouTube. ${officialStats.videos.toLocaleString('en-US')} videos across ${officialStats.categories} topics, read from Hacker News recommendations.`,
    images: [{url: '/og.png', width: 1200, height: 630, alt: `${siteName} — the independent HackerTube knowledge guide`}],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'HackerTube Wiki — The Unofficial Guide to HackerTube',
    description: `What HackerTube is, how to use it, and how it differs from YouTube. ${officialStats.videos.toLocaleString('en-US')} videos across ${officialStats.categories} topics.`,
    images: ['/og.png'],
  },
};

export default function Home() {
  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': siteUrl + '/#webpage',
        url: siteUrl + '/',
        name: 'HackerTube Wiki — The Unofficial Guide to HackerTube',
        description: 'An independent, source-backed guide to HackerTube: what it is, how to use it, and how it compares to YouTube.',
        dateModified: homeUpdated,
        inLanguage: 'en',
        isPartOf: {'@id': siteUrl + '/#website'},
        publisher: {'@id': siteUrl + '/#organization'},
      },
      {
        '@type': 'FAQPage',
        '@id': siteUrl + '/#faq',
        mainEntity: faqs.slice(0, 4).map(([q, a]) => ({
          '@type': 'Question',
          name: q,
          acceptedAnswer: {'@type': 'Answer', text: a},
        })),
      },
    ],
  };

  return (
    <main id="main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}/>
      <section className="hero">
        <div className="wrap heroGrid">
          <div>
            <p className="indexLabel heroEyebrow">THE INDEPENDENT KNOWLEDGE GUIDE</p>
            <h1>HackerTube <span className="wikiWord">Wiki</span></h1>
            <p className="heroSubtitle">Understand the project.<br/>Find your next step.</p>
            <div className="answerBox">
              <p className="answerLabel">THE SHORT ANSWER</p>
              <p>
                HackerTube is a video discovery site that collects the YouTube videos Hacker News commenters keep
                recommending — <strong>{officialStats.videos.toLocaleString('en-US')} videos</strong> and
                <strong> {officialStats.comments.toLocaleString('en-US')} labeled Hacker News comments</strong> from
                {officialStats.firstYear}–{officialStats.lastYear}, grouped into {officialStats.categories} topics.
                This wiki explains what it is, how to use it, and where YouTube is still the better tool.
              </p>
            </div>
            <div className="actions">
              <Link className="button" href="/how-to-use-hackertube">Explore the Wiki <ArrowRight size={18}/></Link>
              <a className="button secondary" href="https://hackertube.org/">Visit Official HackerTube <ArrowUpRight size={18}/></a>
            </div>
            <dl className="factGrid">
              <div><dt>Videos</dt><dd>{officialStats.videos.toLocaleString('en-US')}</dd></div>
              <div><dt>HN comments</dt><dd>{officialStats.comments.toLocaleString('en-US')}</dd></div>
              <div><dt>Topics</dt><dd>{officialStats.categories}</dd></div>
              <div><dt>Accounts</dt><dd>None</dd></div>
            </dl>
            <p className="fine">An independent guide. No affiliation or endorsement. Figures read {officialStats.readOn}.</p>
          </div>
          <aside className="heroAside quickStart" aria-label="Choose a guide">
            <span className="indexLabel">EXPLORE THE WIKI</span>
            <h2>Find the answer you need.</h2>
            <Link href="/how-to-use-hackertube"><span><strong>Find a video worth watching</strong><small>Topics, search, and source comments</small></span><ArrowRight size={18}/></Link>
            <Link href="/hackertube-vs-youtube"><span><strong>Decide when to use it</strong><small>HackerTube and YouTube compared</small></span><ArrowRight size={18}/></Link>
            <Link href="/hackertube-claude-code"><span><strong>Understand the AI-assisted build</strong><small>Public facts and engineering lessons</small></span><ArrowRight size={18}/></Link>
            <Link href="/dataset"><span><strong>Work with the open dataset</strong><small>The files, the score formula, semantic search</small></span><ArrowRight size={18}/></Link>
            <Link href="/videos"><span><strong>Read the strongest videos</strong><small>The 72 strongest talks, one page each</small></span><ArrowRight size={18}/></Link>
            <Link href="/channels"><span><strong>Browse the channels</strong><small>What Hacker News recommends, by publisher</small></span><ArrowRight size={18}/></Link>
          </aside>
        </div>
      </section>
      <div className="wrap">
        <section className="facts" aria-label="Project context">
          <div><strong>{officialStats.videos.toLocaleString('en-US')}</strong><span>Videos, kept only when HN returns to them</span></div>
          <div><strong>{officialStats.comments.toLocaleString('en-US')}</strong><span>Hacker News comments read and labeled</span></div>
          <div><strong>{officialStats.areas}</strong><span>Topic areas covering {officialStats.firstYear}–{officialStats.lastYear}</span></div>
        </section>
        <p className="sourceLine">
          Source reference: <a href="https://hackertube.org/about">HackerTube’s official About page ↗</a> and its public stats
          endpoint, read {officialStats.readOn}. The published dataset was generated {officialStats.exportGenerated}; counts
          change when the archive is reprocessed.
        </p>
        <section className="split">
          <div><span className="indexLabel">01 / THE OVERVIEW</span><h2>What is HackerTube?</h2></div>
          <div>
            <p className="large">A different signal for your next technical video.</p>
            <p>HackerTube’s premise is to surface videos recommended in Hacker News discussions. Instead of starting with a vast general feed, start with material that people have shared in a technical community.</p>
            <p>It is a way to discover videos, not a new video hosting service. This wiki helps you understand that distinction and find your next step.</p>
            <Link className="textLink" href="/what-is-hackertube">Explore the project background <ArrowRight size={16}/></Link>
          </div>
        </section>
        <section className="guideBand">
          <span className="indexLabel">02 / GET STARTED</span><h2>How to use HackerTube</h2>
          <div className="steps">
            {[
              ['01', 'Choose a topic', 'Open the official site. Use Categories to browse a subject, or Playlists for an ordered selection.'],
              ['02', 'Search for an idea', 'Try a subject such as distributed systems. The official site describes semantic search, beyond exact keywords.'],
              ['03', 'Read the discussion', 'Open a video’s Hacker News comments and follow the thread links. Check the creator and date before relying on a claim.'],
            ].map(([n, t, p]) => <div key={n}><span className="stepNumber">{n}</span><h3>{t}</h3><p>{p}</p></div>)}
          </div>
          <Link className="textLink" href="/how-to-use-hackertube">Read the practical guide <ArrowRight size={16}/></Link>
        </section>
        <section className="section">
          <span className="indexLabel">03 / UNDERSTAND THE FEATURES</span><h2>What the Wiki helps you understand</h2>
          <div className="cards">
            {[
              [Compass, 'Browse topics and playlists', 'Explore Categories by subject or choose a Playlist with videos arranged in a deliberate order.'],
              [MessageSquare, 'See why it was recommended', 'Video pages include Hacker News comments and links to the original threads, so you can examine the context.'],
              [Code2, 'Keep a personal shortlist', 'Like videos or use Watch later and History. The official About page says preferences stay in your browser, without an account.'],
            ].map(([Icon, t, p]) => {
              const I = Icon as typeof Compass;
              return <div className="card" key={String(t)}><I size={24}/><h3>{String(t)}</h3><p>{String(p)}</p></div>;
            })}
          </div>
        </section>
        <section className="codeBand">
          <div>
            <span className="indexLabel">04 / BEHIND THE BUILD</span><h2>How Karpathy built it<br/>with Claude Code</h2>
            <p>What can developers learn from a focused AI-assisted project? Start with the evidence, then examine the engineering decisions that still need human judgment.</p>
            <Link className="textLink" href="/hackertube-claude-code">Read the technical analysis <ArrowRight size={16}/></Link>
          </div>
          <div className="principles">
            <p><span>01</span> Define the discovery signal</p>
            <p><span>02</span> Validate the underlying data</p>
            <p><span>03</span> Test the whole experience</p>
            <small>Independent analysis · not a reconstruction of source code</small>
          </div>
        </section>
        <section className="section">
          <div className="sectionTop">
            <h2>Browse by topic</h2>
            <Link className="textLink" href="/topics/">
              All {derived.stats.areas} areas and {derived.stats.categories} categories →
            </Link>
          </div>
          <p style={{maxWidth: '760px'}}>
            The topic pages are not a tag cloud. Each one is a full list with the original Hacker News
            recommendation quotes, and every number on it can be traced back to the official dataset.
          </p>
          <div className="cards">
            {topTopics.map(topic => (
              <div className="card" key={topic.id}>
                <h3>
                  <Link href={`/topics/${topic.slug}/`}>{topic.name}</Link>
                </h3>
                <p>
                  {topic.videoCount} videos collected, {topic.recommendedCount} of them recommended on
                  Hacker News. Part of the “{topic.areaName}” area.
                </p>
              </div>
            ))}
          </div>
        </section>
        <section className="section">
          <div className="sectionTop"><h2>Popular questions</h2><Link className="textLink" href="/faq">All questions <ArrowRight size={16}/></Link></div>
          {faqs.slice(0, 4).map(([q, a, s]) => <details className="faq" key={q}><summary>{q}</summary><p>{a} <Link href={'/' + s}>Read more →</Link></p></details>)}
        </section>
        <section className="editorNote">
          <h3>A Wiki grounded in sources</h3>
          <p>
            Last updated: {homeUpdated}. The official About page, the live interface and the public stats endpoint were
            reviewed for this edition. The dataset behind the counters is published under ODC-By 1.0. Development duration
            and pricing terms are not asserted, and the separate personal blog could not be retrieved.
          </p>
          <Link href="/hackertube-vs-youtube">Compare HackerTube and YouTube →</Link>
        </section>
      </div>
    </main>
  );
}
