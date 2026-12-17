export const updated = '2026-12-14';
export const published = '2026-11-03';
/**
 * The overview page is the one that was rewritten to name the official address
 * (hackertube.org) after the Chinese edition went live, so it carries its own
 * date instead of the shared one.
 */
export const overviewUpdated = '2026-12-16';
/**
 * The English homepage changed on December 15, when the English topic section
 * went live, so it carries its own date as well.
 */
export const homeUpdated = '2026-12-15';
export const official = 'https://hackertube.org/';
export const primary = 'https://hackertube.org/about';
export const dataUrl = 'https://hackertube.org/data';

/**
 * Figures read from the official project's public stats endpoint
 * (https://hackertube.org/api/stats) on 2026-12-14, and from the export listing
 * (https://hackertube.org/api/export), whose dataset was generated 2026-10-31.
 * These counts change whenever the archive is reprocessed, so they are always
 * published with the date they were read.
 */
export const officialStats = {
  videos: 6454,
  comments: 39834,
  recommenders: 15041,
  firstYear: 2007,
  lastYear: 2026,
  areas: 16,
  categories: 150,
  readOn: '2026-12-14',
  exportGenerated: '2026-10-31',
  exportBytes: 17842799,
};

/**
 * One block of a page.
 *
 * `link` is the one clickable thing a section may carry. It exists for the
 * pages that tell a reader where to send something — the contact page, above
 * all. A sentence that says "open an issue on the public repository" without
 * a link is a promise the reader cannot act on.
 */
export type Section = {
  title: string;
  text: string[];
  link?: {label: string; href: string};
};
export type Fact = {label:string; value:string};
export type Article = {
  title:string;
  description:string;
  intro:string;
  answer:string;
  facts:Fact[];
  published:string;
  updated:string;
  sections:Section[];
};

export const articles: Record<string, Article> = {
 'what-is-hackertube': {
  title:'What Is HackerTube?',
  description:'HackerTube (hackertube.org) is a video discovery site built from Hacker News recommendations: 6,454 videos, 39,834 labeled comments and 150 topics, plus how to use it.',
  answer:`HackerTube lives at https://hackertube.org/ and is a video discovery site that collects the YouTube videos Hacker News commenters keep recommending. On ${officialStats.readOn} it indexed ${officialStats.videos.toLocaleString('en-US')} videos and ${officialStats.comments.toLocaleString('en-US')} labeled Hacker News comments from ${officialStats.firstYear}–${officialStats.lastYear}, grouped into ${officialStats.categories} topics across ${officialStats.areas} areas. Every video page shows the original discussions. This wiki is an independent, unofficial guide to that project, not the project itself.`,
  facts:[
   {label:'Videos',value:officialStats.videos.toLocaleString('en-US')},
   {label:'HN comments read',value:officialStats.comments.toLocaleString('en-US')},
   {label:'People recommending',value:officialStats.recommenders.toLocaleString('en-US')},
   {label:'Topics',value:`${officialStats.categories} in ${officialStats.areas} areas`},
   {label:'Years covered',value:`${officialStats.firstYear}–${officialStats.lastYear}`},
   {label:'Cost',value:'Free, no account'},
  ],
  published, updated: overviewUpdated,
  intro:'HackerTube is a video discovery project associated with Andrej Karpathy. Its central idea is to find videos through recommendations shared on Hacker News, rather than start with a general-purpose video feed.',
  sections:[
   {title:'The idea: community recommendations as a starting point',text:['A link in a technical discussion carries context: someone thought a video helped explain a problem or an idea. HackerTube brings this kind of discovery into a dedicated browsing experience. That is a different starting point from searching the entire YouTube catalogue.','Repeated recommendations can be a useful signal, but they are not a guarantee of accuracy. A popular explanation can still be dated, incomplete, or inappropriate for your level. Check the speaker, publication date, and supporting material.']},
   {title:'Andrej Karpathy and the project background',text:['The official About page credits Andrej Karpathy (@karpathy) with prompting the project into existence, and Claude Opus 5.5 working in Claude Code with building the data pipeline, search, recommendations and website.','The same page describes the selection rule: a video qualifies only if at least three different people linked it with real commentary across at least three different months. The official About page puts the surviving catalogue at roughly 7,000 videos; the live counter read '+officialStats.videos.toLocaleString('en-US')+' on '+officialStats.readOn+'. Counts move when the archive is reprocessed.']},
   {title:'What it is useful for',text:['Use HackerTube when you want a different starting point for finding technical talks and explanations. It can introduce material you would not have known to search for by title. Follow a promising discovery back to its original source before relying on it.','It is a discovery layer, not an independent video hosting service. YouTube remains relevant for the underlying videos and its wider catalogue. HackerTube Wiki is a separate editorial website; it does not run either service.']},
   {title:'Who should try it?',text:['Developers, technically curious readers, and people looking for longer explanations may find the community context useful. If you need a specific creator, an exact title, or a broad entertainment catalogue, a direct YouTube search may be a better first step.']}]},
 'how-to-use-hackertube': {
  title:'How to Use HackerTube',
  description:'Use HackerTube well: semantic search, Categories, Claude-curated Playlists, keyboard shortcuts, browser-local watch later, and where the open dataset lives.',
  answer:'Open hackertube.org, browse Categories or start from a Claude-curated Playlist, search with a subject rather than a title, then open the Hacker News discussion on the video page before you commit your time. Press ? for the full shortcut list.',
  facts:[
   {label:'Search',value:'Semantic — topics, not keywords'},
   {label:'Shortcuts',value:'/ search · j / k move · ? help'},
   {label:'Accounts',value:'None — likes stay in your browser'},
   {label:'Playlists',value:'Curated by Claude'},
   {label:'Video pages',value:'Show the real HN comments'},
  ],
  published, updated,
  intro:'Start at the official site, choose a subject you actually want to understand, and evaluate the original video before investing your time. Use Categories, Playlists, Search, and source comments to turn an interesting subject into a useful viewing session.',
  sections:[
   {title:'1. Open the official website',text:['Visit https://hackertube.org/ using the official-site link below. Check the address before interacting with the site. You are currently reading an independent guide at hackertube.wiki.','The published interface and official About page were reviewed. Open Categories to browse subjects or Playlists for ordered selections. Search accepts a subject query; the official explanation describes semantic matching, rather than only exact keywords.']},
   {title:'2. Browse with a question in mind',text:['Pick a concrete question, such as how a database index works, rather than trying to watch everything. Look through the subjects and videos available in the live interface for a match.','Use Categories for topic browsing and the Filters controls to narrow the available results. On a video page, read the Hacker News comments and follow their thread links for context. The About page documents Like, Watch later, and History; likes influence the Home feed and these preferences are stored in your browser.']},
   {title:'Search and narrow the results',text:['Enter a subject in Search. The official About page describes semantic matching, so a query can find related material even without an exact title match. For a first attempt, use a specific subject rather than a broad request.','Open Filters to inspect the available options. The published interface includes duration ranges and sorting choices such as Recently recommended and Upload date. Use duration to match the time you have; use date when the age of the material matters.']},
   {title:'3. Evaluate a candidate video',text:['Read the title and identify the original creator. Consider whether you need an introduction, a demonstration, or a deeper technical talk. Check the publication date for topics where software versions and practices matter.','Recommendations help you discover material; they do not certify it. For a technical claim you plan to use, compare the explanation with current documentation or the cited research.']},
   {title:'4. Continue at the original source',text:['Use the source link offered by the live site when available, or locate the original video on YouTube by title and creator. The original page can provide descriptions, corrections, captions, and links to accompanying material.','If a video is unavailable, it may have been removed or restricted by its host. Try another recommendation rather than assuming the guide can restore access.']},
   {title:'Save a shortlist and return to it',text:['Use Watch later to keep a video for another session. Like a video when you want it to influence your Home recommendations, and use History to revisit items you have opened.','The About page says these preferences are stored in the current browser, without an account. Do not expect them to follow you to another browser or device. Clearing site data may remove your saved list. Press ? on the official site to see its keyboard shortcuts.']},
   {title:'Make discovery deliberate',text:['Keep a short note of what you learned and one question to follow up. When the subject is unfamiliar, sample the opening explanation before committing to a long recording.','For exact titles and creator channels, use YouTube directly. For a different discovery starting point, return to HackerTube. This division makes the two services complementary.']}]},
 'hackertube-claude-code': {
  title:'HackerTube and Claude Code',
  description:'How HackerTube was built with Claude Opus 5.5 in Claude Code, what the public account supports, and what remains unverified — with reusable engineering lessons.',
  answer:'HackerTube was built by Claude Opus 5.5 working in Claude Code and prompted into existence by Andrej Karpathy. The public account covers the pipeline, search, recommendations and site; the source code, prompts and private infrastructure were never published.',
  facts:[
   {label:'Build model',value:'Claude Opus 5.5 in Claude Code'},
   {label:'Labelling',value:'Teams of Claude Sonnet 5.5 agents'},
   {label:'Prompted by',value:'Andrej Karpathy'},
   {label:'Search vectors',value:'bge-small, 384 dimensions'},
   {label:'Published source',value:'Public account and open dataset'},
  ],
  published, updated,
  intro:'HackerTube is an interesting case study in AI-assisted software development. The useful question is how to turn a focused discovery idea into a system that can be checked—not simply how quickly an agent can generate code.',
  sections:[
   {title:'What the public account supports',text:['The official About page credits Claude Opus 5.5, working in Claude Code, with the data pipeline, search, recommendations, and site, and credits @karpathy with initiating the project. It also describes coordinated agents producing comment labels, video cards, and topic assignments. This is the project’s published account, not an independent audit of its development.','We do not reproduce a supposed prompt, claim access to the source code, or infer a framework from the appearance of the site. We focus on the documented workflow rather than a claimed build duration. The personal blog was not accessible during this review.']},
   {title:'Independent analysis: define the selection problem first',text:['The key product decision is the input signal: recommendations from technical discussions. An AI coding tool can help build an interface, but a useful interface still depends on clear rules for collecting and selecting material.','For a similar project, define what counts as a video reference, how repeated references should be treated, and what evidence makes a recommendation useful. These are suggested engineering questions, not a description of HackerTube’s private implementation.']},
   {title:'Independent analysis: validate data before presentation',text:['A discovery pipeline should be checked for duplicate URLs, unavailable videos, misleading titles, and missing metadata. A polished card can hide a broken source. Small manually reviewed samples are a practical way to find mistakes early.','Separate deterministic checks, such as URL normalization, from judgment calls, such as assigning a subject. Keep enough provenance to investigate why an item appeared. This is advice for developers, not a claim that HackerTube uses a particular pipeline.']},
   {title:'Independent analysis: agents still need acceptance criteria',text:['Give an agent observable goals: source links open, empty states make sense, the interface works on a phone, and keyboard users can reach every action. Review the result against those goals rather than trusting a completion message.','Keep credentials out of prompts and repositories. Review deployment configuration, access permissions, and generated dependencies. Delegating implementation does not remove the need to understand what is being deployed.']},
   {title:'What remains unknown',text:['The About page explains the ranking principle: recommendations spread across separate months count more than a single burst of attention. It does not establish a complete source-code implementation. We have not verified the framework, database, deployment topology, or full prompt history.','The transferable lesson is to narrow the product, preserve source evidence, and test the complete experience. These conclusions are our independent analysis, not statements attributed to Karpathy.']}]},
 'hackertube-vs-youtube': {
  title:'HackerTube vs YouTube',
  description:'Compare community-led video discovery with YouTube’s broad catalogue, search and hosting role — and when each one is the better first step.',
  answer:'HackerTube is a discovery layer built on Hacker News recommendations; YouTube is where the videos are published and hosted. Use HackerTube to find what is worth watching, and YouTube to watch it, search by creator, or subscribe.',
  facts:[
   {label:'Catalogue',value:`${officialStats.videos.toLocaleString('en-US')} HN-recommended videos`},
   {label:'Discovery signal',value:'Recommendations across separate months'},
   {label:'Hosting',value:'YouTube privacy-enhanced embed'},
   {label:'Accounts',value:'None on either side'},
   {label:'Data',value:'Open export under ODC-By 1.0'},
  ],
  published, updated,
  intro:'HackerTube and YouTube serve different jobs. HackerTube offers a focused starting point for discovery; YouTube is the broader platform where videos are published and found.',
  sections:[
   {title:'Discovery: community context versus a broad platform',text:['HackerTube’s stated premise centers on videos recommended in Hacker News discussions. This offers a narrower editorial signal than a general video catalogue. It also inherits the interests and blind spots of that community.','YouTube offers search, channels, subscriptions, and recommendations across a much wider range of content. Its recommendation experience varies with the viewer and context; this guide does not claim a fixed formula for that system.']},
   {title:'Video source and ownership',text:['A discovery interface does not become the publisher of the videos it references. HackerTube should be understood as a way to find videos, not a replacement hosting service or a new owner of creators’ work.','Consult the original video page for creator information, descriptions, and availability. A video being recommended does not imply that the creator endorses HackerTube or this independent wiki.']},
   {title:'Which should you use?',text:['Try HackerTube when you want to discover technical material through a community-derived signal. Use YouTube when you know a creator or title, want to explore channels, or need a broader selection.','Neither route guarantees factual quality. Evaluate important claims using primary documentation and current sources. Discovery quality and technical correctness are separate questions.']},
   {title:'Limits of this comparison',text:['This is a comparison of roles, not a benchmark. We have not measured recommendation quality, privacy behavior, video availability, or playback performance. We do not claim HackerTube removes advertisements or offers particular playback controls.']}]}
};

export const faq: Article = {
 title:'HackerTube FAQ',
 description:'Direct answers to the questions people ask most about HackerTube — what it is, how it works, who built it, and whether it is an alternative to YouTube.',
 answer:'Short, sourced answers to the questions people ask most about HackerTube, each linking to the longer guide that goes into detail.',
 facts:[
  {label:'Videos',value:officialStats.videos.toLocaleString('en-US')},
  {label:'Topics',value:`${officialStats.categories} in ${officialStats.areas} areas`},
  {label:'Selection rule',value:'3+ people, 3+ months'},
  {label:'Accounts',value:'None'},
 ],
 published, updated,
 intro:'Practical answers about the project, its official address, and how to approach technical video discovery. Each answer links to a more detailed guide.',
 sections:[]
};

export const faqs = [
 ['What is HackerTube?','A video discovery project centered on videos recommended in Hacker News discussions. It provides another starting point for finding technical material.','what-is-hackertube'],
 ['Who created HackerTube?','The official About page credits Andrej Karpathy (@karpathy) with initiating the project and Claude Code with building the pipeline and site.','hackertube-claude-code'],
 ['Is HackerTube free?','The public interface can be opened without an account, and the About page says there are no accounts. We have not verified a promise of permanent free access. This wiki is free to read.','how-to-use-hackertube'],
 ['Is HackerTube an official YouTube alternative?','It is an independent discovery project, not an official YouTube service or an independent video host. It is best understood as complementary to YouTube.','hackertube-vs-youtube'],
 ['How does HackerTube find videos?','According to its About page, the project scans Hacker News for YouTube links, checks repeated recommendations and comment intent, and ranks videos using recommendations across separate months.','what-is-hackertube'],
 ['How do I use HackerTube?','Visit hackertube.org, explore the available videos, and check the original creator and source. Our guide explains a practical evaluation workflow.','how-to-use-hackertube'],
 ['Was HackerTube built with Claude Code?','Yes. The official About page credits Claude Code for the pipeline, search, recommendations, and site. Our technical article distinguishes that account from independent engineering advice.','hackertube-claude-code'],
 ['Where is the official HackerTube website?','The project address is https://hackertube.org/. HackerTube Wiki at hackertube.wiki is a separate, unofficial editorial guide.','how-to-use-hackertube'],
 ['How many videos does HackerTube have?','The official stats endpoint reported '+officialStats.videos.toLocaleString('en-US')+' videos and '+officialStats.comments.toLocaleString('en-US')+' labeled Hacker News comments when we read it on '+officialStats.readOn+'. The catalogue is reprocessed periodically, so treat these as a dated snapshot.','what-is-hackertube'],
 ['Does HackerTube have an API or open data?','Yes. The official project publishes a downloadable dataset under ODC-By 1.0, including videos, labeled comments, taxonomy and search vectors. Our dataset page explains what is in the archive and what is not.','dataset'],
 ['Do I need an account to use HackerTube?','No. There are no accounts. Likes, Watch later and History are stored in your own browser, so clearing site data or switching devices loses them.','how-to-use-hackertube'],
 ['Is HackerTube built by Anthropic or by Andrej Karpathy?','Both, in sequence. The official About page credits Andrej Karpathy with prompting the project into existence, and Claude Opus 5.5 working in Claude Code with building the pipeline, search, recommendations and site.','hackertube-claude-code'],
 ['How many topics and areas are there?','The official stats endpoint reported '+officialStats.categories+' topic categories across '+officialStats.areas+' areas on '+officialStats.readOn+'.','what-is-hackertube'],
 ['Can I search by topic instead of title?','Yes. The official About page describes search as understanding topics rather than exact keywords, so a subject query can surface videos that never use those words.','how-to-use-hackertube'],
 ['Does HackerTube host the videos itself?','No. It is a discovery layer. Videos play through YouTube’s privacy-enhanced embed, and YouTube’s own metadata is not redistributed in the open dataset.','hackertube-vs-youtube'],
 ['What are the keyboard shortcuts?','Press ? on the official site to list them all. The documented examples are / to search and j and k to move through videos.','how-to-use-hackertube'],
 ['Does HackerTube have ads or a premium tier?','We have not verified a pricing model and make no claim about advertising or paid tiers. The public interface opens without an account.','how-to-use-hackertube'],
 ['Is HackerTube the same as HackerBooks or the other clones?','No. HackerTube is the original project at hackertube.org. Other sites using the same open dataset are independent, unaffiliated reimplementations and directories.','hackertube-vs-youtube'],
 ['Who writes this wiki?','HackerTube Wiki is an independent editorial project that is not affiliated with Karpathy, HackerTube, YouTube, Google or Anthropic. Our editorial policy explains how every claim is sourced and dated.','about']
];
