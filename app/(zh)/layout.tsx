import type {Metadata} from 'next';
import Link from 'next/link';
import {BookOpen, ArrowUpRight} from 'lucide-react';
import '../globals.css';
import {siteUrl, siteName, organization, bingVerification, baiduVerification} from '../../lib/site';
import Analytics from '../../components/analytics';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {default: `${siteName} 中文站 — HackerTube 指南与数据榜单`, template: '%s | HackerTube Wiki 中文'},
  description:
    'HackerTube 的独立中文指南：它是什么、怎么用、和 YouTube 有什么区别，以及基于官方 ODC-By 开放数据集整理的主题页与数据榜单。',
  applicationName: siteName,
  category: 'technology',
  other: {
    ...(bingVerification ? {'msvalidate.01': bingVerification} : {}),
    ...(baiduVerification ? {'baidu-site-verification': baiduVerification} : {}),
  },
  alternates: {
    canonical: '/zh/',
    languages: {en: '/', 'zh-Hans': '/zh/', 'x-default': '/zh/'},
    types: {
      'application/rss+xml': [
        {url: '/zh/rss.xml', title: `${siteName} 中文站 — 文章`},
        {url: '/zh/videos/rss.xml', title: `${siteName} 中文站 — 精选视频页`},
        {url: '/zh/channels/rss.xml', title: `${siteName} 中文站 — 频道页`},
      ],
    },
  },
  openGraph: {
    type: 'website',
    siteName,
    url: `${siteUrl}/zh/`,
    locale: 'zh_CN',
    images: [
      {
        url: '/og/zh.png',
        width: 1200,
        height: 630,
        alt: `${siteName} 中文站 — HackerTube 指南与数据榜单`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteName} 中文站 — HackerTube 指南与数据榜单`,
    description:
      'HackerTube 的独立中文指南：使用指南、主题页、数据榜单与开放数据集说明。',
    images: ['/og/zh.png'],
  },
  icons: {icon: '/icon.svg'},
  robots: {index: true, follow: true},
};

const nav = [
  ['概述', '/zh/what-is-hackertube'],
  ['使用指南', '/zh/how-to-use-hackertube'],
  ['主题与榜单', '/zh/topics'],
  ['常见问题', '/zh/faq'],
];
const siteLinks = [
  ['关于本站', '/zh/about'],
  ['编辑方针', '/zh/editorial-policy'],
  ['隐私说明', '/zh/privacy'],
  ['联系我们', '/zh/contact'],
];

const entity = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': siteUrl + '/#website',
      url: siteUrl + '/',
      name: siteName,
      description:
        'An independent, source-backed guide to HackerTube: what it is, how to use it, how it was built with Claude Code, and how it compares to YouTube.',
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
      description:
        'An independent, source-backed guide to HackerTube: what it is, how to use it, how it was built with Claude Code, and how it compares to YouTube.',
      sameAs: organization.sameAs,
      foundingDate: organization.foundingDate,
      knowsAbout: ['HackerTube', 'Hacker News', 'Andrej Karpathy', 'Claude Code', 'video discovery'],
    },
  ],
};

export default function ZhLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="zh-CN">
      <body>
        <Analytics />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(entity).replace(/</g, '\\u003c')}}
        />
        <a className="skip" href="#main">
          跳到主要内容
        </a>
        <header>
          <div className="nav wrap">
            <Link className="brand" href="/zh/">
              <BookOpen size={24} aria-hidden="true" /> HackerTube<span>Wiki 中文</span>
            </Link>
            <nav className="desktop" aria-label="主导航">
              {nav.map(([n, h]) => (
                <Link key={h} href={h}>
                  {n}
                </Link>
              ))}
              <Link href="/" lang="en">
                EN
              </Link>
            </nav>
            <details className="mobile">
              <summary>菜单</summary>
              <nav aria-label="移动端导航">
                {nav.map(([n, h]) => (
                  <Link key={h} href={h}>
                    {n}
                  </Link>
                ))}
                <Link href="/" lang="en">
                  English
                </Link>
              </nav>
            </details>
          </div>
        </header>
        {children}
        <footer>
          <div className="wrap footer">
            <div>
              <Link className="brand" href="/zh/">
                <BookOpen size={24} aria-hidden="true" /> HackerTube<span>Wiki 中文</span>
              </Link>
              <p>HackerTube 的独立中文知识指南。</p>
              <p className="fine">
                非官方、非关联。与 Andrej Karpathy、HackerTube、YouTube、Google
                与 Anthropic 均无关联。
              </p>
            </div>
            <div>
              <strong>中文内容</strong>
              {nav.map(([n, h]) => (
                <Link key={h} href={h}>
                  {n}
                </Link>
              ))}
              <Link href="/zh/dataset/">开放数据集说明</Link>
              <Link href="/zh/videos/">精选视频页</Link>
              <Link href="/zh/channels/">频道页</Link>
            </div>
            <div>
              <strong>本站信息</strong>
              {siteLinks.map(([n, h]) => (
                <Link key={h} href={h}>
                  {n}
                </Link>
              ))}
            </div>
            <div>
              <strong>一手来源</strong>
              <a href="https://hackertube.org/">
                官方 HackerTube <ArrowUpRight size={14} />
              </a>
              <a href="https://hackertube.org/about">
                官方项目背景 <ArrowUpRight size={14} />
              </a>
              <a href="https://hackertube.org/data">
                开放数据集（ODC-By 1.0）<ArrowUpRight size={14} />
              </a>
              <p className="fine">
                编辑版本 · <Link href="/zh/editorial-policy/">编辑方针</Link>
              </p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
