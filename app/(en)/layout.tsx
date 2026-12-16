import type {Metadata} from 'next';
import Link from 'next/link';
import {BookOpen, ArrowUpRight} from 'lucide-react';
import '../globals.css';
import {siteUrl, siteName, siteDescription, organization, bingVerification, baiduVerification} from '../../lib/site';
import Analytics from '../../components/analytics';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {default: `${siteName} — The Unofficial Guide`, template: '%s | HackerTube Wiki'},
  description: siteDescription,
  applicationName: siteName,
  category: 'technology',
  other: {
    ...(bingVerification ? {'msvalidate.01': bingVerification} : {}),
    ...(baiduVerification ? {'baidu-site-verification': baiduVerification} : {}),
  },
  alternates: {
    canonical: '/',
    languages: {en: '/', 'zh-Hans': '/zh/', 'x-default': '/'},
    types: {
      'application/rss+xml': [
        {url: '/rss.xml', title: `${siteName} — articles`},
        {url: '/videos/rss.xml', title: `${siteName} — video pages`},
        {url: '/channels/rss.xml', title: `${siteName} — channel pages`},
      ],
    },
  },
  openGraph: {
    type: 'website',
    siteName,
    url: siteUrl,
    images: [{url: '/og.png', width: 1200, height: 630, alt: `${siteName} — the independent HackerTube knowledge guide`}],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} — The Unofficial Guide`,
    description: siteDescription,
    images: ['/og.png'],
  },
  icons: {icon: '/icon.svg'},
  robots: {index: true, follow: true},
};

const nav = [['Overview', '/what-is-hackertube'], ['Guides', '/how-to-use-hackertube'], ['Topics', '/topics'], ['Dataset', '/dataset'], ['Claude Code', '/hackertube-claude-code'], ['FAQ', '/faq']];
const siteLinks = [['About this wiki', '/about'], ['Editorial policy', '/editorial-policy'], ['Privacy', '/privacy'], ['Contact', '/contact']];

const entity = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': siteUrl + '/#website',
      url: siteUrl + '/',
      name: siteName,
      description: siteDescription,
      inLanguage: 'en',
      publisher: {'@id': siteUrl + '/#organization'},
    },
    {
      '@type': 'Organization',
      '@id': siteUrl + '/#organization',
      name: organization.name,
      url: organization.url + '/',
      logo: {
        '@type': 'ImageObject',
        '@id': organization.logo,
        url: organization.logo,
        contentUrl: organization.logo,
        width: 512,
        height: 512,
        caption: siteName,
      },
      description: siteDescription,
      sameAs: organization.sameAs,
      foundingDate: organization.foundingDate,
      knowsAbout: ['HackerTube', 'Hacker News', 'Andrej Karpathy', 'Claude Code', 'video discovery'],
    },
  ],
};

export default function Layout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>
        <Analytics />
        <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(entity).replace(/</g, '\\u003c')}}/>
        <a className="skip" href="#main">Skip to content</a>
        <header>
          <div className="nav wrap">
            <Link className="brand" href="/"><BookOpen size={24} aria-hidden="true"/> HackerTube<span>Wiki</span></Link>
            <nav className="desktop" aria-label="Main navigation">
              {nav.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}
              <Link href="/zh/" lang="zh-Hans">中文</Link>
            </nav>
            <details className="mobile"><summary>Menu</summary><nav aria-label="Mobile navigation">{nav.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}<Link href="/zh/" lang="zh-Hans">中文</Link></nav></details>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap footer">
            <div>
              <Link className="brand" href="/"><BookOpen size={24} aria-hidden="true"/> HackerTube<span>Wiki</span></Link>
              <p>The independent HackerTube knowledge guide.</p>
              <p className="fine">Unofficial and independent. Not affiliated with Andrej Karpathy,<br/> HackerTube, YouTube, Google, or Anthropic.</p>
            </div>
            <div>
              <strong>Keep exploring</strong>
              {nav.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}
              <Link href="/hackertube-vs-youtube">HackerTube vs YouTube</Link>
              <Link href="/rankings">Leaderboards</Link>
              <Link href="/videos">Video pages</Link>
              <Link href="/channels">Channel pages</Link>
              <Link href="/dataset">Open dataset guide</Link>
              <Link href="/zh/" lang="zh-Hans">中文版</Link>
            </div>
            <div>
              <strong>This wiki</strong>
              {siteLinks.map(([n, h]) => <Link key={h} href={h}>{n}</Link>)}
            </div>
            <div>
              <strong>Original sources</strong>
              <a href="https://hackertube.org/">Official HackerTube <ArrowUpRight size={14}/></a>
              <a href="https://hackertube.org/about">Official project background <ArrowUpRight size={14}/></a>
              <a href="https://hackertube.org/data">Open dataset (ODC-By 1.0) <ArrowUpRight size={14}/></a>
              <p className="fine">Editorial edition · <Link href="/editorial-policy/">Editorial policy</Link></p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
