import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../lib/site';
import {derived, publishedCategories, rankings} from '../../../lib/zh/topics';
import {channelHref} from '../../../lib/channels';
import {articles, zhUpdated} from '../../../lib/zh/content';

const title = 'HackerTube 是什么：中文指南、数据榜单与开放数据集';
const description = `HackerTube 是一个由 Hacker News 推荐驱动的视频发现站点，收录 ${derived.stats.evergreen.toLocaleString('en-US')} 个常青视频、${derived.stats.categories} 个主题分类。本中文站提供完整使用指南、基于官方 ODC-By 数据集的榜单与主题页。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/zh/',
    languages: {en: '/', 'zh-Hans': '/zh/', 'x-default': '/zh/'},
  },
  openGraph: {
    type: 'website',
    url: '/zh/',
    title,
    description,
    images: [{url: '/og/zh.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/zh.png'],
  },
};

export default function ZhHome() {
  const topTopics = publishedCategories.slice(0, 12);
  const topChannels = rankings.topChannels.slice(0, 8);

  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${siteUrl}/zh/#page`,
        url: `${siteUrl}/zh/`,
        name: title,
        description,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        publisher: {'@id': `${siteUrl}/#organization`},
        dateModified: zhUpdated,
      },
      {
        '@type': 'ItemList',
        '@id': `${siteUrl}/zh/#topics`,
        name: '热门主题',
        numberOfItems: topTopics.length,
        itemListElement: topTopics.map((topic, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: topic.nameZh ?? topic.name,
          url: `${siteUrl}/zh/topics/${topic.slug}/`,
        })),
      },
    ],
  };

  return (
    <main id="main">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <section className="hero">
        <div className="wrap heroGrid">
          <div>
            <p className="heroEyebrow">HackerTube 中文指南 · 数据榜单 · 开放数据集</p>
            <h1>
              HackerTube 是什么
              <span>一个由 Hacker News 推荐驱动的视频发现站</span>
            </h1>
            <p className="lead">
              HackerTube 把 Hacker News 上被反复推荐的 YouTube 视频收集起来，按社区推荐强度排序，
              并分成 {derived.stats.areas} 个领域、{derived.stats.categories} 个主题分类。
              本站是它的独立中文指南：把官方开放数据集（ODC-By 1.0）整理成可以直接查的榜单和主题页。
            </p>
            <div className="answerBox">
              <p className="answerLabel">一句话回答</p>
              <p>
                HackerTube 是一个视频发现站点，不是视频托管站：视频来自 YouTube，
                入选依据是至少 3 位不同的人在至少 3 个不同月份里把它推荐给过别人。
                截至 2026-12-14，官方统计接口记录了 6,454 个视频和 39,834 条带标注的评论。
              </p>
            </div>
            <div className="actions">
              <a className="button" href="https://hackertube.org/">打开官方 HackerTube ↗</a>
              <Link className="button secondary" href="/zh/what-is-hackertube/">
                先读这一篇
              </Link>
            </div>
            <dl className="factGrid">
              <div>
                <dt>常青视频</dt>
                <dd>{derived.stats.evergreen.toLocaleString('en-US')}</dd>
              </div>
              <div>
                <dt>被推荐过</dt>
                <dd>{derived.stats.recommended.toLocaleString('en-US')}</dd>
              </div>
              <div>
                <dt>主题分类</dt>
                <dd>{derived.stats.categories}</dd>
              </div>
              <div>
                <dt>覆盖年份</dt>
                <dd>2007–2026</dd>
              </div>
            </dl>
            <p className="fine">
              数字来自官方统计接口，读取于 2026-12-14；数据集生成于 {derived.generated}。
              本页数字会随归档重建变化，请当作带日期的快照。
            </p>
          </div>
          <aside className="heroAside">
            <p className="indexLabel">本站提供什么</p>
            <h2 className="large">中文指南 + 可复现的数据榜单</h2>
            <div className="related" style={{marginTop: '20px'}}>
              <Link href="/zh/what-is-hackertube/">HackerTube 是什么 →</Link>
              <Link href="/zh/how-to-use-hackertube/">怎么用：搜索、分类、快捷键 →</Link>
              <Link href="/zh/hackertube-claude-code/">它是怎么用 Claude Code 搭的 →</Link>
              <Link href="/zh/hackertube-vs-youtube/">和 YouTube 有什么区别 →</Link>
              <Link href="/zh/videos/">最强的 72 个视频 →</Link>
              <Link href="/zh/channels/">最常被推荐的频道 →</Link>
              <Link href="/zh/faq/">常见问题（{24} 条）→</Link>
            </div>
            <p className="fine" style={{marginTop: '20px'}}>
              HackerTube Wiki 是独立、非官方的编辑型站点，与 Andrej Karpathy、HackerTube、YouTube、
              Google 和 Anthropic 均无关联。
            </p>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sectionTop">
            <h2>按主题浏览</h2>
            <Link className="textLink" href="/zh/topics/">
              全部 {derived.stats.areas} 个领域与 {derived.stats.categories} 个分类 →
            </Link>
          </div>
          <p style={{maxWidth: '760px'}}>
            下面的主题页不是标签云，而是带原始 Hacker News 推荐语录的完整清单，
            每一条数字都可以在官方数据集里查到。
          </p>
          <div className="cards">
            {topTopics.map(topic => (
              <div className="card" key={topic.id}>
                <h3>
                  <Link href={`/zh/topics/${topic.slug}/`}>{topic.nameZh ?? topic.name}</Link>
                </h3>
                <p>
                  收录 {topic.videoCount} 个视频，其中 {topic.recommendedCount} 个被推荐过。
                  属于「{topic.areaNameZh ?? topic.areaName}」领域。
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{background: '#f7f9fc'}}>
        <div className="wrap">
          <div className="sectionTop">
            <h2>数据榜单</h2>
            <Link className="textLink" href="/zh/rankings/">
              全部榜单 →
            </Link>
          </div>
          <div className="split" style={{padding: '30px 0 40px'}}>
            <div>
              <p className="indexLabel">推荐强度前 5</p>
              <h3 style={{marginTop: '14px'}}>被 HN 推荐最多的视频</h3>
              <p className="fine">
                score = 被推荐的月份数 + 0.5 × 出现强推荐的月份数
              </p>
              <ol className="related" style={{marginTop: '16px'}}>
                {rankings.mostRecommended.slice(0, 5).map(video => (
                  <li key={video.vid}>
                    <a href={video.url} rel="nofollow noopener" target="_blank">
                      {video.title}
                    </a>
                    <span className="fine"> · {video.channel} · score {video.score}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div>
              <p className="indexLabel">高产频道前 8</p>
              <h3 style={{marginTop: '14px'}}>哪些频道被推荐得最多</h3>
              <div className="tableScroll">
                <table>
                  <caption>HackerTube 收录数量最多的频道</caption>
                  <thead>
                    <tr>
                      <th scope="col">频道</th>
                      <th scope="col">收录数</th>
                      <th scope="col">推荐分</th>
                    </tr>
                  </thead>
                  <tbody>
                    {topChannels.map(row => {
                      const href = channelHref(row.channel, 'zh');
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
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="sectionTop">
            <h2>开放数据集</h2>
            <Link className="textLink" href="/zh/dataset/">
              文件结构与用法 →
            </Link>
          </div>
          <p style={{maxWidth: '760px'}}>
            HackerTube 把支撑它的数据公开了，采用 ODC-By 1.0 许可：6,454 个视频、
            39,834 条带标注的 Hacker News 评论、150 个主题分类，以及一组 384 维语义向量。
            本站上的每一个数字都来自这份数据，任何人都能下载并复现。
          </p>
          <div className="actions">
            <a className="button" href="https://hackertube.org/data">
              下载官方数据集 ↗
            </a>
            <a className="button secondary" href="https://hackertube.org/api/stats">
              官方统计接口 ↗
            </a>
          </div>
        </div>
      </section>

      <section className="section" style={{background: '#f7f9fc'}}>
        <div className="wrap">
          <h2>从这几篇开始</h2>
          <div className="cards" style={{marginTop: '30px'}}>
            {Object.entries(articles).map(([slug, article]) => (
              <div className="card" key={slug}>
                <h3>
                  <Link href={`/zh/${slug}/`}>{article.title}</Link>
                </h3>
                <p>{article.description}</p>
              </div>
            ))}
          </div>
          <p className="fine" style={{marginTop: '32px'}}>
            英文版内容同样可读：
            <Link href="/" lang="en">
              English version
            </Link>
            。本 wiki 与官方项目无关联，全部结论都标注了出处与日期。
          </p>
        </div>
      </section>
    </main>
  );
}
