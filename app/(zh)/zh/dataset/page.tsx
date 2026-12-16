import type {Metadata} from 'next';
import Link from 'next/link';
import {siteUrl, siteName} from '../../../../lib/site';
import {derived} from '../../../../lib/zh/topics';
import {ZhBreadcrumb} from '../parts';

const title = 'HackerTube 开放数据集怎么用：文件结构、字段说明与二次开发';
const description = `HackerTube 官方开放数据集（ODC-By 1.0）的完整中文说明：7 个文件、关键字段、score 排序公式、语义搜索向量，以及官方统计接口。数据截至 ${derived.generated}。`;

export const metadata: Metadata = {
  title,
  description,
  alternates: {
    canonical: '/zh/dataset/',
    languages: {en: '/dataset/', 'zh-Hans': '/zh/dataset/', 'x-default': '/dataset/'},
  },
  openGraph: {
    type: 'website',
    url: '/zh/dataset/',
    title,
    description,
    images: [{url: '/og/zh-dataset.png', width: 1200, height: 630, alt: `${title} — ${siteName}`}],
    siteName,
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/og/zh-dataset.png'],
  },
};

const files = [
  {
    name: 'videos.jsonl',
    rows: '6,454 行，按得分从高到低排列',
    what: '每个视频一行。核心表，其它文件都通过 vid 关联到它。',
  },
  {
    name: 'mentions.jsonl',
    rows: '39,834 行',
    what: '每行是一条带标注的 HN 评论，含立场标签、简短理由和原文摘录。',
  },
  {
    name: 'taxonomy.json',
    rows: '16 个领域 / 150 个分类',
    what: '主题树。分类描述里带同义词，适合直接做搜索匹配。',
  },
  {
    name: 'related.jsonl',
    rows: '3,778 行',
    what: '被同一批 HN 用户同时推荐过的视频，最多 20 个，按共同推荐人数排序。',
  },
  {
    name: 'embeddings.npy',
    rows: '6,454 × 384 的 float16 矩阵',
    what: '每个视频的语义向量，用于做语义检索与“相似视频”推荐。',
  },
  {
    name: 'embedding_ids.json',
    rows: '6,454 个 id',
    what: '向量矩阵的行号与 videos.jsonl 的 vid 对应关系。',
  },
  {
    name: 'DATA.md',
    rows: '—',
    what: '官方写给人和 AI agent 的数据说明文档，本文大部分内容整理自它。',
  },
];

const faqs = [
  {
    question: 'HackerTube 的开放数据集怎么下载？',
    answer: '在 hackertube.org/data 下载整包 hackertube-data.zip（约 17 MB），也可以直接取单个文件，比如 videos.jsonl 或 mentions.jsonl。不需要 API key，许可 ODC-By 1.0，可自由使用和再分发。',
  },
  {
    question: 'score 是什么意思，是怎么算出来的？',
    answer: 'score = 被推荐过的月份数 + 0.5 × 出现过强推荐的月份数。一个视频在 5 个不同月份被推荐、其中 2 个月是强推荐，score 就是 6。这是 HackerTube 自己的排序信号。',
  },
  {
    question: '数据集里有 YouTube 的播放量、点赞数吗？',
    answer: '没有。YouTube 自己的元数据没有随数据集分发，因为 YouTube API 的条款不允许。要拿到这些数据，需要自己申请一个免费的 YouTube Data API key。',
  },
  {
    question: '用这个数据集能做语义搜索吗？',
    answer: '可以。embeddings.npy 是 6,454 × 384 的 float16 矩阵，已做 L2 归一化，来自 BAAI/bge-small-en-v1.5。用同一个模型把查询句编码成向量，点积就是相似度，不需要任何 API key。',
  },
];

export default function ZhDatasetPage() {
  const json = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          {'@type': 'ListItem', position: 1, name: '首页', item: `${siteUrl}/zh/`},
          {'@type': 'ListItem', position: 2, name: '开放数据集', item: `${siteUrl}/zh/dataset/`},
        ],
      },
      {
        '@type': 'FAQPage',
        '@id': `${siteUrl}/zh/dataset/#faq`,
        inLanguage: 'zh-CN',
        isPartOf: {'@id': `${siteUrl}/#website`},
        mainEntity: [
          {
            '@type': 'Question',
            name: 'HackerTube 的开放数据集怎么下载？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '在 hackertube.org/data 下载整包 hackertube-data.zip（约 17 MB），也可以直接取单个文件，比如 videos.jsonl 或 mentions.jsonl。不需要 API key，许可 ODC-By 1.0，可自由使用和再分发。',
            },
          },
          {
            '@type': 'Question',
            name: 'score 是什么意思，是怎么算出来的？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'score = 被推荐过的月份数 + 0.5 × 出现过强推荐的月份数。一个视频在 5 个不同月份被推荐、其中 2 个月是强推荐，score 就是 6。这是 HackerTube 自己的排序信号。',
            },
          },
          {
            '@type': 'Question',
            name: '数据集里有 YouTube 的播放量、点赞数吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '没有。YouTube 自己的元数据没有随数据集分发，因为 YouTube API 的条款不允许。要拿到这些数据，需要自己申请一个免费的 YouTube Data API key。',
            },
          },
          {
            '@type': 'Question',
            name: '用这个数据集能做语义搜索吗？',
            acceptedAnswer: {
              '@type': 'Answer',
              text: '可以。embeddings.npy 是 6,454 × 384 的 float16 矩阵，已做 L2 归一化，来自 BAAI/bge-small-en-v1.5。用同一个模型把查询句编码成向量，点积就是相似度，不需要任何 API key。',
            },
          },
        ],
      },
      {
        '@type': 'TechArticle',
        '@id': `${siteUrl}/zh/dataset/#article`,
        url: `${siteUrl}/zh/dataset/`,
        mainEntityOfPage: {'@type': 'WebPage', '@id': `${siteUrl}/zh/dataset/`},
        headline: title,
        name: title,
        description,
        inLanguage: 'zh-CN',
        datePublished: '2026-11-03',
        dateModified: derived.generated,
        image: {
          '@type': 'ImageObject',
          url: `${siteUrl}/og/zh-dataset.png`,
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
    ],
  };

  return (
    <main id="main" className="wrap article">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(json).replace(/</g, '\\u003c')}}
      />
      <ZhBreadcrumb items={[['首页', '/zh/'], ['开放数据集', '']]} />
      <div className="articleHeader">
        <p className="indexLabel">开放数据集</p>
        <h1>{title}</h1>
        <p className="lead">
          HackerTube 把支撑它的那份数据公开了，采用 ODC-By 1.0 许可，任何人都可以下载、
          复现本 wiki 上的每一个数字，或者拿去做自己的推荐器。
        </p>
        <p className="fine">
          HackerTube Wiki 编辑部 · 数据集生成于 {derived.generated} · 许可 ODC-By 1.0
        </p>
      </div>
      <div className="readingGrid">
        <aside className="toc">
          <strong>本页内容</strong>
          <a href="#download">怎么下载</a>
          <a href="#files">文件结构</a>
          <a href="#score">score 是什么</a>
          <a href="#stance">立场标签</a>
          <a href="#embedding">语义搜索</a>
          <a href="#pitfalls">使用前要知道的事</a>
          <a href="#api">官方统计接口</a>
          <a href="#faq">常见问题</a>
        </aside>
        <article>
          <div className="answerBox">
            <p className="answerLabel">一句话回答</p>
            <p>
              数据集是一个 zip 包，包含 6,454 个视频、39,834 条带标注的 Hacker News 评论、
              150 个主题分类和一组 384 维语义向量。下载不需要 API key，
              按 ODC-By 1.0 许可自由使用，站点地址是{' '}
              <a href={derived.source}>hackertube.org/data</a>。
            </p>
          </div>

          <section id="download">
            <h2>怎么下载</h2>
            <p>
              官方在 <a href={derived.source}>hackertube.org/data</a> 提供整包下载，
              单个文件也可以直接取：
            </p>
            <div className="codeBand">
              <pre>
                <code>{`curl -O https://hackertube.org/download/hackertube-data.zip
curl -O https://hackertube.org/download/videos.jsonl
curl -O https://hackertube.org/download/mentions.jsonl`}</code>
              </pre>
              <p>
                整包约 17 MB，其中 mentions.jsonl 约 35 MB。所有 .jsonl 文件都是 UTF-8、
                一行一个 JSON 对象，可以整份读进内存。
              </p>
            </div>
          </section>

          <section id="files">
            <h2>文件结构</h2>
            <div className="tableScroll">
              <table>
                <caption>7 个文件与它们的用途</caption>
                <thead>
                  <tr>
                    <th scope="col">文件</th>
                    <th scope="col">规模</th>
                    <th scope="col">内容</th>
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
              关联方式很简单：<code>mentions.jsonl</code> 里的 <code>vid</code> 指向{' '}
              <code>videos.jsonl</code> 的 <code>vid</code>；<code>videos.jsonl</code> 里的{' '}
              <code>categories[].id</code> 指向 <code>taxonomy.json</code> 的分类 id；
              向量矩阵的第 i 行对应 <code>embedding_ids.json[i]</code>。
            </p>
          </section>

          <section id="score">
            <h2>score 是什么，为什么它最重要</h2>
            <p>
              <code>score</code> 是 HackerTube 自己的质量分，也是它排序用的信号，公式是：
            </p>
            <p>
              <strong>score = 被推荐过的月份数 + 0.5 × 出现过强推荐的月份数</strong>
            </p>
            <p>
              也就是说，一个视频如果在 5 个不同月份里被不同的人推荐过，其中 2 个月是“强推荐”，
              它的 score 就是 6。想要“最好的”就按 score 排序，想要“有意思的”就从 score 里随机抽样。
              本 wiki 的所有榜单都直接用这个字段，没有另造一套评分。
            </p>
            <p>
              <Link href="/zh/rankings/most-recommended/">查看按推荐强度排序的前 60 名 →</Link>
            </p>
          </section>

          <section id="stance">
            <h2>立场标签：不是所有提及都算推荐</h2>
            <p>数据集给每条 HN 评论打了一个 stance，这是它最有价值的部分之一：</p>
            <div className="tableScroll">
              <table>
                <caption>stance 取值</caption>
                <thead>
                  <tr>
                    <th scope="col">取值</th>
                    <th scope="col">含义</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      <code>strong_rec</code>
                    </th>
                    <td>热情推荐，额外加权计入 score</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>rec</code>
                    </th>
                    <td>指向这个视频，但语气平淡</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>reference</code>
                    </th>
                    <td>只是引用、中性提及，不算推荐</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>joke</code>
                    </th>
                    <td>玩梗或抖包袱</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>critical</code>
                    </th>
                    <td>批评或反驳</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              官方文档提醒：大约 25% 的视频只被引用过、从没被推荐（也就是{' '}
              <code>hn.recommenders == 0</code>），是否展示它们由你决定。本 wiki 的榜单只收推荐过的视频。
            </p>
          </section>

          <section id="embedding">
            <h2>语义搜索：不用 API key 就能做</h2>
            <p>
              <code>embeddings.npy</code> 是 6,454 × 384 的 float16 矩阵，已做 L2 归一化，
              来自 <code>BAAI/bge-small-en-v1.5</code>，输入是视频的标题、频道、主题、分类、
              摘要和 HN 推荐理由。用同一个模型把查询句也编码成向量，点积就是相似度。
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
                官方建议：对前几十个候选再用 cross-encoder 重排，例如{' '}
                <code>jinaai/jina-reranker-v1-turbo-en</code>。
              </p>
            </div>
            <p>
              缩略图也不需要 API：<code>https://i.ytimg.com/vi/&lt;vid&gt;/hqdefault.jpg</code>{' '}
              是作者自定义封面，<code>hq2.jpg</code> 是视频中段自动截取的帧。嵌入播放用{' '}
              <code>https://www.youtube-nocookie.com/embed/&lt;vid&gt;</code>。
            </p>
          </section>

          <section id="pitfalls">
            <h2>使用前要知道的事</h2>
            <ul>
              <li>每个视频最多收录 20 条提及，所以 <code>hn.mentions</code> 上限是 20，是一个下限而非全部讨论量。</li>
              <li>同一场演讲有时会被上传两次，vid 不同、标题几乎一样——需要时按规范化标题去重。本 wiki 的统计已经去重，官方数据集中共发现 {derived.stats.duplicateRows} 组重复。</li>
              <li><code>shelf_life == &quot;news&quot;</code> 标记的是只在某个事件前后有意义的视频，多数界面应该默认隐藏。本 wiki 隐藏了 {derived.stats.news} 个这类视频。</li>
              <li>立场、摘要和分类都是由大模型标注的，质量好但有几个百分点的噪声。</li>
              <li>YouTube 自己的元数据（播放量、点赞数、时长、发布时间、标签）没有随数据集分发，因为 YouTube API 条款不允许；要这些需要自己申请免费的 YouTube Data API key。</li>
              <li><code>mentions.text</code> 被截断到 1,500 字符，其中的链接会被替换成 <code>[VIDEO]</code> 或 <code>[LINK]</code>。</li>
            </ul>
          </section>

          <section id="api">
            <h2>官方统计接口</h2>
            <p>
              除了数据集，官方还提供两个不需要鉴权的只读接口，做监控或页面统计时比下载整包更划算：
            </p>
            <div className="tableScroll">
              <table>
                <caption>公开接口</caption>
                <thead>
                  <tr>
                    <th scope="col">接口</th>
                    <th scope="col">返回</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">
                      <code>hackertube.org/api/stats</code>
                    </th>
                    <td>实时计数：视频数、已标注评论数、独立推荐者数、覆盖年份、领域与分类数量</td>
                  </tr>
                  <tr>
                    <th scope="row">
                      <code>hackertube.org/api/export</code>
                    </th>
                    <td>数据集文件清单：每个文件名、行数、字节数和生成时间</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              计数会随归档重跑而变化，所以引用时必须带上读取日期。本 wiki 的数字统一标注为{' '}
              {derived.generated} 的数据集快照。
            </p>
          </section>

          <section id="faq">
            <h2>关于数据集的常见问题</h2>
            {faqs.map(item => (
              <details className="faq" key={item.question}>
                <summary>{item.question}</summary>
                <p>{item.answer}</p>
              </details>
            ))}
          </section>

          <section id="sources" className="editorNote">
            <h2>数据来源与许可</h2>
            <p>
              本文整理自官方随数据集提供的 DATA.md，链接见{' '}
              <a href={derived.source}>hackertube.org/data</a>。数据集采用 ODC-By 1.0 许可发布，
              可自由使用与再分发。本 wiki 使用的是重新处理后的派生统计，不是原始归档。
            </p>
          </section>

          <section>
            <h2>继续浏览</h2>
            <div className="related">
              <Link href="/zh/rankings/">全部榜单 →</Link>
              <Link href="/zh/topics/">按主题浏览 →</Link>
              <Link href="/zh/">中文首页 →</Link>
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
