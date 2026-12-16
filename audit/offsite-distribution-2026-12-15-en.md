# Off-site distribution — English round, December 15, 2026

The English edition went live on December 15, 2026 alongside the Chinese one:
`https://hackertube.wiki/topics/` plus 161 topic pages (16 areas, 145 published
categories), each with the official English taxonomy description, the ranked
videos and the original Hacker News recommendation quotes. Every English topic
page is paired with a Chinese twin through `hreflang`, so a link to one edition
helps the other.

The English pages exist because the subject is English. A guide about
"HackerTube" that only exists in Chinese cannot answer a single English query,
and the English queries are the ones with the competition. This round is written
for the English-speaking platforms; the Chinese round is in
`offsite-distribution-2026-12-14.md`.

Nothing here has been published. Posting needs the site owner's accounts, and
every platform has its own rules about self-promotion, external links and
repeated cross-posting — read the notes before submitting.

## Rules that apply everywhere

1. Post in the platform's own language, with the link to the edition in that
   language. English platforms get `hackertube.wiki/topics/...`; Chinese
   platforms get `hackertube.wiki/zh/topics/...`.
2. Disclose the relationship in the first two sentences: this is an independent,
   unofficial wiki, not affiliated with Karpathy, HackerTube, YouTube, Hacker
   News or Y Combinator.
3. One link per post, pointing at the page that matches the post. Use the UTM
   parameters below so the traffic can be told apart from direct visits.
4. Do not repost the same text across platforms on the same day. The drafts are
   deliberately different; keep them that way, and space them a few days apart.
5. If a platform asks for a canonical URL, give the one in the draft, not the
   tracked one.
6. Answer every comment that points at a wrong number. The site states its
   figures with the date they were read; corrections are welcome and visible.
7. Do not re-post when a topic page is updated. The pages carry a "dataset
   dated 2026-10-31" line; when the dataset is reprocessed, edit the post
   rather than adding a second one.

## Link map — English

| Purpose | URL |
| --- | --- |
| English topic index | `https://hackertube.wiki/topics/?utm_source=lobsters&utm_medium=post&utm_campaign=p1` |
| English area page (example) | `https://hackertube.wiki/topics/ai-and-data/?utm_source=lobsters&utm_medium=post&utm_campaign=p1` |
| English topic page (example) | `https://hackertube.wiki/topics/machine-learning/?utm_source=reddit&utm_medium=post&utm_campaign=p1` |
| What HackerTube is | `https://hackertube.wiki/what-is-hackertube/?utm_source=reddit&utm_medium=post&utm_campaign=p1` |
| The open dataset reference | `https://hackertube.wiki/dataset/?utm_source=devto&utm_medium=post&utm_campaign=p1` |
| The leaderboards | `https://hackertube.wiki/rankings/?utm_source=devto&utm_medium=post&utm_campaign=p1` |
| The most recommended list | `https://hackertube.wiki/rankings/most-recommended/?utm_source=reddit&utm_medium=post&utm_campaign=p1` |
| The 72 strongest videos | `https://hackertube.wiki/videos/?utm_source=reddit&utm_medium=post&utm_campaign=p1` |
| One video page (example: Karpathy's micrograd) | `https://hackertube.wiki/videos/VMj-3S1tku0/?utm_source=lobsters&utm_medium=post&utm_campaign=p1` |
| The channels | `https://hackertube.wiki/channels/?utm_source=reddit&utm_medium=post&utm_campaign=p1` |
| One channel page (example: Veritasium) | `https://hackertube.wiki/channels/veritasium/?utm_source=reddit&utm_medium=post&utm_campaign=p1` |
| Chinese edition | `https://hackertube.wiki/zh/` |

Swap `utm_source` for the platform actually used. The campaign stays `p1`.

**Link a single video page, not the index, when the post names a talk.** Each of
the 72 strongest videos has a page of its own: what the talk is, why Hacker News
keeps recommending it, its score and the comment people left. A post that mentions
a specific conference talk can link straight at that page. The famous ones —
Karpathy's micrograd, MIT's *How to Speak*, the 3Blue1Brown linear algebra series,
*Simple Made Easy* — are the easiest links on the site to make someone click.

## Lobsters — the natural home for this

Lobsters rewards a concrete artifact with a working link, and it tolerates
"here is a dataset I turned into pages" posts more than most forums do. This is
the highest-value target in the English round: a single front-page lobsters
submission sends real referrer traffic to the topic pages.

Title:

```
HackerTube topic pages: 161 categories ranked by Hacker News recommendation
strength
```

URL: the topic index above.

Body:

```
HackerTube collects the YouTube videos that Hacker News commenters keep
recommending to each other - at least 3 different people, in at least 3
different months. It publishes its data under ODC-By 1.0, which is more than
most people realize.

I turned that dataset into topic pages: 16 areas, 145 categories, each with the
official taxonomy description, the videos ranked by HackerTube's own score
(rec_months + 0.5 * strong_rec_months), and the original recommendation quotes
quoted verbatim with a link back to the thread.

Facts from the published rows, not from scraping:

- 6,427 unique videos after deduplicating normalized titles (27 duplicates)
- 6,023 evergreen videos; the 404 whose shelf_life is "news" are excluded
- 4,636 videos with at least one recommendation
- 150 categories in the taxonomy, 16 areas; 145 categories have 10+ videos
  and get their own page

Every number is reproducible from the published dataset. There is a Chinese
edition of the same pages, paired with hreflang, and the leaderboards at
hackertube.wiki/rankings/ rank the whole catalogue the same way.

Independent and unofficial - not affiliated with Karpathy, HackerTube, YouTube
or Hacker News.
```

Notes: lobsters asks for the domain to be in the title if it is a new site;
the link above carries the domain, so no extra step is needed. Do not submit
the topic index and an area page as two submissions - one submission, and let
the pages be found from the index. If a comment asks about the embeddings, the
answer is 6454 x 384, bge-small-en-v1.5, L2 normalized, and it is documented in
the dataset reference page.

## Reddit — r/InternetIsBeautiful and r/programming

Reddit's rule is that the post itself must carry the content; the link cannot
be the headline. Both drafts below put the interesting material in the post.

r/InternetIsBeautiful — the "curation by community consensus" idea is the
angle, not the website.

Title:

```
HackerTube is what happens when a community keeps recommending the same
videos for 19 years
```

Body:

```
HackerTube is a video discovery site that collects the YouTube videos Hacker
News commenters keep recommending to each other. The rule is unusual: at least
3 different people, in at least 3 different months, have to link the same video
with real commentary. One spike does not count; spread does.

The archive covers Hacker News years 2007-2026, and it is published as an open
dataset under ODC-By 1.0.

I made a wiki that turns that dataset into readable topic pages - 16 areas and
145 categories, each with the ranked videos and the original recommendation
comments quoted verbatim. It is an independent, unofficial project, not
affiliated with Karpathy or Hacker News.

https://hackertube.wiki/topics/
```

r/programming — the dataset analysis is the post; the site is the footnote.

Title:

```
The selection rule behind HackerTube, and what the open dataset says about it
```

Body:

```
HackerTube's inclusion rule is worth reading closely: a video qualifies only if
at least 3 different people linked it with real commentary, in at least 3
different months. The archive covers HN years 2007-2026 and is published under
ODC-By 1.0, so the whole thing can be checked.

Working through the published rows:

- 6,454 raw rows, 6,427 unique after deduplicating normalized titles (27
  duplicates - the same talk uploaded twice under slightly different titles)
- 404 items are marked shelf_life: "news" and are excluded from the rankings
  as time-sensitive
- 4,636 videos have at least one recommendation
- the ranking signal is score = rec_months + 0.5 * strong_rec_months, so a
  video recommended in twelve separate months beats one that spiked once

I turned this into topic pages: 16 areas, 145 categories, the videos ranked by
that score, and the recommendation comments quoted verbatim. Independent and
unofficial - not affiliated with Karpathy, HackerTube, YouTube or HN.

https://hackertube.wiki/topics/ai-and-data/
```

Notes: keep the link to a category or area page rather than the homepage in
these two posts - the homepage already has links from the other platforms, and
a deeper link is worth more. r/programming removes link-heavy posts; if the
post is caught by the filter, the text is what matters and the link is the
last line, not the first. Do not crosspost the same body to both subreddits on
the same day.

## Dev.to — the technical write-up

Dev.to gives a link a permanent byline and a durable archive, which is what a
reference page needs. Post the dataset mechanics; keep the site as the link.

Title:

```
What is actually inside the HackerTube open dataset
```

Body:

```
HackerTube collects the YouTube videos that Hacker News commenters keep
recommending - at least 3 different people, in at least 3 different months. The
project publishes its data under ODC-By 1.0 at https://hackertube.org/data,
and the archive covers HN years 2007-2026.

Here is what is in it, and the rules that decide what counts:

Files: videos.jsonl (6,454 rows), taxonomy.json (16 areas, 150 categories with
English descriptions), labeled comments (39,834 comments from 15,041 distinct
people), and embeddings.npy (6454 x 384, float16, bge-small-en-v1.5, L2
normalized).

The selection rule: a video needs at least 3 distinct recommenders, each in a
different month. That is why the archive looks nothing like "the most linked
videos" - a video can be linked 50 times in one week and still not qualify.

The ranking signal is score = rec_months + 0.5 * strong_rec_months, so
persistence across months beats a single spike, and the project uses the same
idea for its semantic search over the topic embeddings.

I built a topic-by-topic reader for it - 161 topic pages, each with the
official category description, the videos ranked by that score, and the original
recommendation comments quoted verbatim. Independent and unofficial.

https://hackertube.wiki/dataset/
```

Notes: Dev.to's default canonical is the post itself, which is correct here.
Use the dataset reference page as the link because that is the page the post
describes. A cross-post to Medium or Hashnode is acceptable if the platform
requires it, but change the intro paragraph and the link target; identical
text on three dev.to-style platforms reads as spam.

## Hacker News — Show HN

Post it once, at a quiet time. The backlinks and the archive link are the
point; the topic pages do the work later.

Title:

```
Show HN: Topic pages for HackerTube, built from its public ODC-By dataset
```

Body:

```
HackerTube collects the YouTube videos that Hacker News commenters keep
recommending to each other: at least 3 different people, in at least 3
different months. It publishes its data under ODC-By 1.0, which is more than
most people realize.

I built a topic-by-topic reader for it - 16 areas, 145 categories, each page
with the official taxonomy description, the videos ranked by HackerTube's own
score (rec_months + 0.5 * strong_rec_months), and the original recommendation
comments quoted verbatim. There is a Chinese edition of the same pages, paired
with hreflang.

Everything is reproducible from the published rows:

- 6,427 unique videos after deduplicating normalized titles (27 duplicates)
- 6,023 evergreen videos; the 404 whose shelf_life is "news" are excluded
- 4,636 videos with at least one recommendation

The embeddings are included too (6454 x 384, bge-small-en-v1.5, L2 normalized),
and the pages document the semantic search snippet.

Independent and unofficial - not affiliated with Karpathy, HackerTube, YouTube
or Hacker News.
```

Notes: do not submit the same project twice. If it is not front-page material,
that is fine. Do not reply to the submission with a second link; edit the body
if the numbers change.

## X

One post, English, no link shortener: the topic index URL with the parameters
below. Keep the claim under one sentence per post and do not repeat it. Post
the dataset fact and the link once; a second post can wait for the topic
index to be updated.

```
The HackerTube open dataset (ODC-By) has 6,427 unique videos with the exact
Hacker News recommendation comments. I turned it into 161 topic pages:
https://hackertube.wiki/topics/?utm_source=x&utm_medium=post&utm_campaign=p1
```

## Tracking

Record every submission in a table with the platform, the URL, the post date
and the click count at 7 and 28 days. Referrer data will be visible in the
Cloudflare Pages analytics and in the sitemap's indexed-page count in Search
Console; UTM parameters will not survive a copy-paste that drops the query
string, so keep the platform, not only the URL.

| Platform | URL posted | Date | Clicks 7d | Clicks 28d |
| --- | --- | --- | --- | --- |
| Lobsters | — | — | — | — |
| Reddit r/InternetIsBeautiful | — | — | — | — |
| Reddit r/programming | — | — | — | — |
| Dev.to | — | — | — | — |
| Hacker News | — | — | — | — |
| X | — | — | — | — |

## What is still missing before any of this can be credited properly

- A real author byline. The site currently attributes the organization to the
  public GitHub repository. Inventing a name or a mailbox is not an option.
- A working contact address. `/zh/contact/` and `/contact/` need a mailbox that
  receives mail.
- A Search Console re-submission for the current sitemap. It now lists 351 URLs
  (the December 15 submission covered 189, before the English edition).
- Cloudflare Web Analytics turned on in the dashboard, so the referrer numbers
  in the table above can be read from the site itself.
