# Off-site distribution plan — December 14, 2026

The Chinese edition is live at https://hackertube.wiki/zh/. This file holds the
first round of off-site posts: one draft per target, written to be pasted into
that platform's own editor. Nothing here has been published. Posting needs the
site owner's accounts, and each platform has its own rules about self-promotion,
external links and repeated cross-posting — read the draft's notes before
submitting it.

> Update, December 15, 2026: the English edition went live the same day
> (`https://hackertube.wiki/topics/` and 161 English topic pages). The drafts
> below still stand for the Chinese platforms, but the "Hacker News — Show HN"
> draft at the end of this file has been superseded by the English round in
> `offsite-distribution-2026-12-15-en.md`, which also covers Lobsters, Reddit
> and Dev.to. Post the English round to the English platforms.

## Rules that apply everywhere

1. Post the Chinese edition on Chinese platforms. The English pages are the
   hreflang twin, and the link should point at the edition in the language of
   the post.
2. Disclose the relationship in the first two sentences: this is an independent,
   unofficial wiki, not affiliated with Karpathy, HackerTube, YouTube or
   Hacker News.
3. One link per post, pointing at the page that matches the post. Use the UTM
   parameters below so the traffic can be told apart from direct visits.
4. Do not repost the same text across platforms on the same day. The drafts are
   deliberately different; keep them that way, and space them a few days apart.
5. If a platform asks for a canonical URL, give the one in the draft, not the
   tracked one.
6. Answer every comment that points at a wrong number. The site states its
   figures with the date they were read; corrections are welcome and visible.

## Link map

| Purpose | URL |
| --- | --- |
| Chinese homepage | `https://hackertube.wiki/zh/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| What HackerTube is | `https://hackertube.wiki/zh/what-is-hackertube/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| Topic index | `https://hackertube.wiki/zh/topics/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| Leaderboards | `https://hackertube.wiki/zh/rankings/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| Dataset reference | `https://hackertube.wiki/zh/dataset/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| 精选视频索引 | `https://hackertube.wiki/zh/videos/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| 单个视频页（示例：Karpathy 的 micrograd） | `https://hackertube.wiki/zh/videos/VMj-3S1tku0/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| 频道索引 | `https://hackertube.wiki/zh/channels/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |
| 单个频道页（示例：Veritasium） | `https://hackertube.wiki/zh/channels/veritasium/?utm_source=v2ex&utm_medium=post&utm_campaign=p1` |

Swap `utm_source` for the platform actually used. The campaign stays `p1`.

**用视频页做深链。** 帖子正文里提到某个具体演讲时，直接链到那个视频页（`/zh/videos/<vid>/`），
而不是链到索引页：读者点进来就能看到这场演讲是什么、为什么被推荐、HN 怎么评价，
页面本身也就是那段中文说明。72 个视频页里有《Simple Made Easy》、Karpathy 的 micrograd、
MIT 的 How to Speak 这些知名内容，是最容易让人愿意点进来的链接。

## V2EX — topic in 分享 or 酷工作-free 技术区

Title:

```
分享：HackerTube 的中文数据站，6,427 个视频按 HN 推荐强度排好了
```

Body:

```
 HackerTube 是 @karpathy 提出来的一个视频发现站：把 Hacker News 上被人反复推荐的
YouTube 视频收起来，按社区推荐强度排序。规则很简单也很硬——至少 3 个不同的人、
至少 3 个不同的月份里推荐过同一个视频，才会入选。

它的数据是公开的（ODC-By 1.0）。我把这套数据整理成了一个中文站：

- 6,427 个去重后的视频，其中 6,023 个是常青内容，4,636 个被推荐过
- 16 个领域、150 个分类，每个分类都有独立的页面
- 榜单：推荐强度、讨论度、高产频道、年份分布
- 每个数字都能在官方数据集里查到，不是手工统计的

推荐强度的算法我写在数据集页里了：score = 被推荐的月份数 + 0.5 × 出现强推荐的月份数，
所以「一年里每个月都有人推」比「某天被顶起来一次」得分更高。

地址：https://hackertube.wiki/zh/?utm_source=v2ex&utm_medium=post&utm_campaign=p1

跟官方项目没有任何关系，是一个独立的第三方 wiki。有数据错误或者觉得哪个榜单口径
有问题，直接回复我。

（如果你也在用它的数据集，embeddings.npy 是 6454×384 的 float16，bge-small-en-v1.5 出来的，
语义检索那部分也写在中文数据集页里了。）
```

Notes: V2EX dislikes pure self-promotion. Post it in 分享 (or 问程序员) and
answer follow-ups from the comments rather than editing the body. Do not post a
second topic in the same week.

## 知乎 — 文章（带外链）或回答「HackerTube 是什么」类问题

Answer-first version, for the questions "HackerTube 是什么" / "Hacker News 上推荐的
视频怎么找":

```
先说结论：HackerTube 是 Karpathy 做的一个视频发现站，不是视频托管站。视频全部来自
YouTube，它的价值在于「筛选」——只留下 Hacker News 上被人真正推荐过的视频。

它的入选规则是：至少 3 个不同的人、至少 3 个不同的月份，把同一个 YouTube 视频推荐
给了别人。排名也不看点赞数，看推荐分散在多少个月里。这两条规则加起来基本上
等于「社区共识过滤器」，而不是「热搜榜」。

几个容易被忽略的点：

1. 搜索是语义的，不是关键词匹配。可以搜「讲清楚傅里叶变换」，而不是只能搜标题词。
2. 没有账号，点赞/稍后看/历史都存在你自己浏览器的 localStorage 里。
3. 数据是公开的：6,454 个视频、39,834 条带标注的 HN 评论、150 个分类，还有一组
   384 维的语义向量（bge-small-en-v1.5）。

我自己把这份数据整理了一遍，做了个中文站，把每个分类的视频和推荐语录都列出来了，
推荐强度榜、讨论度榜、频道榜也都能直接看：

https://hackertube.wiki/zh/?utm_source=zhihu&utm_medium=answer&utm_campaign=p1

（第三方站点，跟官方项目无关。数据口径和算法我写在 zh/dataset 那一页里，可以核对。）
```

Article version title:

```
我把 HackerTube 的公开数据集整理了一遍：6,427 个视频、150 个分类，和一套可复现的
推荐强度算法
```

Notes: 知乎 requires the account to have a certain trust level before it can post
links. If the account cannot post external links, post the article body with the
site named in text and put the URL in the last line as plain text — that still
converts. Do not reply to questions you did not read.

## 掘金 — 技术文章（数据与向量检索角度最合适）

Title:

```
用 HackerTube 的公开数据集做语义检索：6454×384 的向量长什么样
```

Body:

```
HackerTube 把支撑它的数据整个公开了，ODC-By 1.0 许可，一共 7 个文件：

- videos.jsonl   6,454 行，每行一个视频
- mentions.jsonl 39,834 条带标注的 HN 评论（rec / strong_rec / reference / joke /
  critical 五种立场）
- taxonomy.json  150 个分类，挂在 16 个领域下
- related.jsonl  3,778 条视频之间的相关关系
- embeddings.npy 6,454 × 384 的 float16 矩阵，已经 L2 归一化

向量来自 BAAI/bge-small-en-v1.5，输入是标题、频道、主题、分类的拼接。检索就是
一句 numpy：

import numpy as np
import json

vecs = np.load('embeddings.npy')          # (6454, 384) float16
ids = json.load(open('embedding_ids.json'))

q = vecs[ids.index('dQw4w9WgXcQ')]        # 取一个视频当查询向量
scores = vecs @ q                        # 余弦相似度（向量已归一化）
top = np.argsort(-scores)[:10]

几个踩过的坑：

1. 视频标题有重复，直接用会出现同一行两次。按标题归一化去重后是 6,427 行。
2. 有些视频的 shelf_life 是 news，是时效内容，默认不该展示。
3. score 不是点赞数，是 HackerTube 自己算的质量分：
   score = rec_months + 0.5 × strong_rec_months。强调「跨月推荐」而不是「单次高峰」。

我把这套数据整理成了一个中文站，每个分类单独一页，榜单和原始推荐语录都挂着：
https://hackertube.wiki/zh/dataset/?utm_source=juejin&utm_medium=post&utm_campaign=p1

（独立第三方站点，与官方项目无关。）
```

Notes: 掘金 rewards concrete code. Keep the Python block, and add the
`embedding_ids.json` mapping note if the section takes questions. Do not
cross-post this body to SegmentFault verbatim.

## SegmentFault — 技术圈短文

Title:

```
HackerTube 的开放数据集：一个可以直接复现的视频推荐榜单
```

Body:

```
把 HackerTube 的公开数据集（ODC-By 1.0）跑了一遍，整理出一个可复现的推荐榜单，
顺手写了个中文对照站。

数据规模：6,454 个视频、39,834 条标注过的 HN 评论、150 个分类、3,778 条相关关系、
一组 6454×384 的语义向量。

榜单口径不是点赞数，是 HackerTube 自己算的 score：
rec_months + 0.5 × strong_rec_months。也就是说，一个视频在一年里的不同月份被
不同的人推荐过，比同一个月被顶很多次得分更高。

我做的事：
- 按归一化标题去重，27 条重复行被合并
- 排除 shelf_life=news 的时效内容（404 条）
- 统计 stance 分布，把 rec / strong_rec 分开算
- 150 个分类里挑出内容够多的 40 个做独立页面

结果页在这里，可以直接对着数据集核：
https://hackertube.wiki/zh/rankings/?utm_source=segmentfault&utm_medium=post&utm_campaign=p1

站点是独立第三方，和官方项目无关；算法和数据说明在中文数据集页。
```

## 少数派 — 工具介绍（注意社区调性，弱化技术细节）

Title:

```
HackerTube：一个只推荐 Hacker News 上真正被推过的视频的网站
```

Body:

```
如果你的信息流总是刷到同一批大 V，这个思路可能有点用。

HackerTube 是 Karpathy 做的视频发现站，它不自己托管视频，只做一件事：从 Hacker News
的讨论里，把被人反复推荐的 YouTube 视频挑出来。一个视频要入选，需要至少 3 个
不同的人、在至少 3 个不同的月份里推荐过它——不只是一次热搜。

用它的时候有几个习惯值得改一下：
- 用语义搜索，而不是关键词。搜「讲清楚傅里叶变换」比搜标题词更容易出结果。
- 分类比首页有用，按主题翻比顺着推荐流刷效率高。
- 快捷键 `?` 可以列出全部快捷键，`/` 搜索，`j`/`k` 上下移动。
- 没有账号，点赞、稍后看和历史都留在你自己的浏览器里，不上传。

我给它做了个中文站，把官方公开数据集整理成了按分类和榜单可以直接看的中文页面，
每条推荐都带原始的 Hacker News 讨论链接：

https://hackertube.wiki/zh/?utm_source=sspai&utm_medium=post&utm_campaign=p1

独立第三方站点，和官方项目没有关联。
```

Notes: 少数派 has a formal submission flow and reviewers reject posts that read
like a link dump. Keep the habit list, drop the dataset statistics unless a
commenter asks.

## ITimo — 中文技术社区

Title:

```
HackerTube 开放数据集整理：6,427 个视频的推荐强度榜
```

Body: use the 掘金 body with the 掘金-specific code block removed and the
ranking link in place of the dataset link:

```
https://hackertube.wiki/zh/rankings/?utm_source=itimo&utm_medium=post&utm_campaign=p1
```

## Hacker News — Show HN (English)

The Chinese audience is the priority, so this one is for the English archive and
for backlinks, not for direct traffic. Post it once, low priority.

Title:

```
Show HN: A Chinese guide to HackerTube, with topic pages built from the
public ODC-By dataset
```

Body:

```
HackerTube collects the YouTube videos that Hacker News commenters keep
recommending to each other: at least 3 different people, in at least 3 different
months. It publishes its data under ODC-By 1.0, which is more than most people
realize.

I built a Chinese edition of the guide at https://hackertube.wiki/zh/ — 56 topic
pages (16 areas, 40 categories), 5 leaderboards and a reference page for the
dataset. Every number on those pages comes from the published rows, so it can
be reproduced:

- score = rec_months + 0.5 * strong_rec_months, HackerTube's own ranking signal
- 6,427 unique videos after deduplicating normalized titles (27 duplicates)
- 6,023 evergreen videos; the 404 videos whose shelf_life is "news" are excluded
- 4,636 videos with at least one recommendation

The embeddings are included too (6454 x 384, bge-small-en-v1.5, L2 normalized),
and the page documents the semantic search snippet.

Independent and unofficial — not affiliated with Karpathy, HackerTube, YouTube
or Hacker News. The English pages are still there, but the Chinese ones are the
ones I keep up to date.
```

Notes: Do not submit the same project twice. If it is not front-page material,
it is fine — the backlinks and the archive link are the point. Post it at a
quiet time; the topic pages do the work later. Superseded on December 15, 2026:
use the English Show HN draft in `offsite-distribution-2026-12-15-en.md`, which
describes the English edition at its current size (161 topic pages per
language, 351 routes in total) instead of the 56 topic pages this draft still
mentions.

## Reddit and X

Reddit: one post only, in a community that fits. `r/selfhosted` does not fit
(a hosted site, not self-hosted). `r/programming` accepts a write-up of a
dataset analysis if the post itself carries the content, so use the 掘金 body
with the link at the end, not as the headline. `r/InternetIsBeautiful` is a
better fit for the "curation by community consensus" idea.

X: post the dataset table with a one-paragraph summary and the link. Keep it
under 240 characters of claim per post, and do not repeat it.

## Tracking

Record every submission in a table with the platform, the URL, the post date and
the click count at 7 and 28 days. Referrer data will be visible in the
Cloudflare Pages analytics and in the sitemap's indexed-page count in Search
Console; UTM parameters will not survive a copy-paste that drops the query
string, so keep the platform, not only the URL.

## What is still missing before any of this can be credited properly

- A real author byline. The site currently attributes the organization to the
  public GitHub repository. Inventing a name or a mailbox is not an option.
- A working contact address. `/zh/contact/` and `/contact/` need a mailbox that
  receives mail.
- A Search Console re-submission. The sitemap now lists 351 URLs instead of 6;
  the December 15 submission covered 189, before the English edition.
