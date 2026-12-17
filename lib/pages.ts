import type {Section} from './content.ts';
import {officialStats, updated} from './content.ts';
import {analyticsEnabled, repoUrl} from './site.ts';

export type StaticPage = {
  title: string;
  description: string;
  answer: string;
  updated: string;
  sections: Section[];
};

/**
 * Trust and policy pages. These exist because a young, unaffiliated site has to
 * prove who publishes it, how claims are checked, and what it does with data.
 */
export const staticPages: Record<string, StaticPage> = {
  about: {
    title: 'About HackerTube Wiki',
    description:
      'Who publishes HackerTube Wiki, what it covers, what it deliberately leaves out, and how the site is funded and kept independent.',
    answer:
      'HackerTube Wiki is an independent editorial guide to the HackerTube project. It is written and published by a small editorial team, funded by nothing but its own hosting costs, and affiliated with nobody.',
    updated,
    sections: [
      {
        title: 'What this site is',
        text: [
          'HackerTube Wiki is a secondary source about a primary source. The primary source is the HackerTube project at hackertube.org, created after Andrej Karpathy prompted it into existence. This wiki explains what that project is, how it works, and how it differs from YouTube.',
          'Every guide here is written for someone who has heard of HackerTube and wants to decide whether it is worth their time. We do not mirror the official site, we do not host video, and we do not run a service of any kind.',
        ],
      },
      {
        title: 'What this site is not',
        text: [
          'HackerTube Wiki is not affiliated with, endorsed by, or operated by Andrej Karpathy, HackerTube, YouTube, Google, Anthropic, Hacker News or Y Combinator. The HackerTube name and the Hacker News name belong to their respective owners; they are used here descriptively to refer to a public project.',
          'We are also not the official site. If you want the real thing, it is hackertube.org, and everything we write is designed to point you there.',
        ],
      },
      {
        title: 'How it is funded',
        text: [
          'The site is free to read and carries no advertising, no paid placements and no affiliate links. Running costs are limited to static hosting and a domain registration, and they are covered by the editorial team.',
          'If a future change to that model ever happens, it will be disclosed on this page before it happens, not afterwards.',
        ],
      },
      {
        title: 'How it is produced',
        text: [
          'Guides are written against the official project’s own published material: the About page, the public interface, and the official documentation bundled with the open dataset. Screenshots are captured from the live interface and dated at the time of capture.',
          'Our editorial policy describes the sourcing rules in full, including which claims we refuse to make and what happens when the official site changes.',
        ],
      },
      {
        title: 'Corrections',
        text: [
          'Errors get corrected, and the correction history is recorded on the editorial policy page rather than quietly rewritten. The catalogue counts quoted on this site are dated snapshots, because the official counters move as the archive is reprocessed.',
        ],
      },
    ],
  },
  'editorial-policy': {
    title: 'Editorial Policy',
    description:
      'How every claim on HackerTube Wiki is sourced and dated, what we refuse to assert, and how to report an error or request a correction.',
    answer:
      'Every claim here is traced to a primary source and dated. Where the official project does not publish something, we say so instead of filling the gap.',
    updated: '2026-12-17',
    sections: [
      {
        title: 'Sourcing rules',
        text: [
          'We prefer primary sources: the official About page, the live interface, the public dataset and its documentation. Where a secondary source is the only available record, we name it and link to it.',
          'Figures quoted on this site carry the date they were read. The catalogue counts on these pages come from the official project’s public stats endpoint and were read on ' +
            officialStats.readOn +
            '. The dataset behind them was generated on ' +
            officialStats.exportGenerated +
            '.',
        ],
      },
      {
        title: 'What we deliberately do not claim',
        text: [
          'We do not reproduce or reconstruct unpublished prompts. We do not claim access to the project’s source code, database, prompts or deployment topology. We do not assert a development duration, and we do not quote a build speed as a benchmark for AI-assisted engineering.',
          'We also do not assert that a permanently free price point is guaranteed, and we do not assert features we have not seen in the published interface.',
        ],
      },
      {
        title: 'Independence',
        text: [
          'Every recommendation here is editorial analysis, clearly separated from the project’s own published account. Where we quote the official account, we say so; where we add our own engineering opinion, we label it as such.',
        ],
      },
      {
        title: 'How to report an error',
        text: [
          'If a page states something that is wrong or now outdated, tell us. The fastest route is an issue on the public repository at github.com/haoyg/hackertubewiki, and the same address works for a correction request, a source you think we missed, or a question about a claim.',
        ],
        link: {
          label: 'Open an issue on GitHub',
          href: repoUrl + '/issues/new',
        },
      },
    ],
  },
  privacy: {
    title: 'Privacy',
    description: analyticsEnabled
      ? 'HackerTube Wiki has no accounts, no cookies and no advertising. This page says exactly what is collected when you read it, including the cookie-free aggregate traffic measurement the site uses.'
      : 'HackerTube Wiki has no accounts, no cookies, no advertising and no third-party analytics. Here is exactly what is collected when you read it.',
    answer: analyticsEnabled
      ? 'No accounts, no cookies, no advertising and no cross-site tracking. The site counts visits in aggregate with a cookie-free beacon, and reading it does not create a profile of you.'
      : 'No accounts, no cookies, no advertising, no third-party analytics and no cross-site tracking. Reading this site does not create a profile of you.',
    updated,
    sections: [
      {
        title: 'What we collect',
        text: [
          analyticsEnabled
            ? 'Nothing that identifies you. We set no tracking cookie, embed no advertising tracker and do not build audiences from your reading behaviour. The one measurement we take is aggregate and cookie-free, and it is described in its own section below.'
            : 'Nothing that identifies you. We do not run analytics scripts, do not set tracking cookies, do not embed third-party trackers and do not build audiences from your reading behaviour.',
          'The pages are static files served as plain HTML and CSS. There is no login, no newsletter and no comment system.',
        ],
      },
      {
        title: 'Who serves the files',
        text: [
          'The site is hosted as static assets on Cloudflare Pages. Like any web host, Cloudflare processes request information such as IP address and user agent in order to deliver files and to apply abuse and security controls. We do not use those logs to build an audience, to profile readers, or for advertising, and we do not sell or share them.',
          'Images from the official project that appear in our guides are local copies stored with the site. We do not embed trackers, and we do not load third-party scripts or fonts.',
        ],
      },
      ...(analyticsEnabled
        ? [
            {
              title: 'Aggregate traffic measurement',
              text: [
                'This site counts visits with Cloudflare Web Analytics, the measurement service run by the same company that serves these files. It sets no cookie, creates no profile, and does not follow you from one page to another. What it records is the page path, the referring site and the country the request came from, with the IP address truncated.',
                'Cloudflare keeps those measurements for roughly a year in aggregated form. We use them only to see which pages get read, whether the Chinese edition is being reached at all, and whether the site stays available.',
              ],
            } satisfies Section,
          ]
        : []),
      {
        title: 'External links',
        text: [
          'Guides link to the official project, to video pages on YouTube and to original Hacker News discussions. Once you follow one of those links, that site applies its own privacy policy and its own rules, which we do not control and do not see.',
        ],
      },
      {
        title: 'Your controls',
        text: [
          'Because there is nothing to opt out of, most privacy settings need no action. If you want to read the official project without being identified there either, note that HackerTube stores likes, Watch later and History in your browser only, and that videos play through YouTube’s privacy-enhanced embed.',
        ],
      },
    ],
  },
  contact: {
    title: 'Contact',
    description:
      'How to reach the HackerTube Wiki editors: report an error, request a correction, suggest a topic, or ask about a claim.',
    answer:
      'Corrections, source suggestions and topic requests all go to the same public address: the issue tracker of the repository that holds this site. Everything we publish is editable in the open, and we answer the people who point out what is wrong.',
    updated: '2026-12-17',
    sections: [
      {
        title: 'Report an error or request a correction',
        text: [
          'Open an issue on the public repository at github.com/haoyg/hackertubewiki. A short note with the page URL and the exact sentence in question is enough to start. If a claim is out of date because the official project changed, say what it says now and we will date-stamp the update.',
        ],
        link: {
          label: 'Open an issue on GitHub',
          href: repoUrl + '/issues/new',
        },
      },
      {
        title: 'Suggest a topic or a source',
        text: [
          'If you know a Hacker News thread, a talk or a dataset that belongs in one of the guides, we want it. Sources that are older than the latest official release are especially useful, because the archive the project was built on runs from ' +
            officialStats.firstYear +
            ' to ' +
            officialStats.lastYear +
            '.',
        ],
      },
      {
        title: 'What we cannot help with',
        text: [
          'We do not operate the official project, host any video, or provide accounts, API keys or support for the HackerTube service itself. Questions about the product itself are answered by the project itself.',
          'We also do not accept anonymous submissions of material that would need to be reviewed for accuracy by someone else.',
        ],
      },
      {
        title: 'The short version',
        text: [
          'Everything is published in the open and maintained in a public repository, so corrections and additions are welcome there. The official project, its dataset and its documentation are linked throughout the site.',
        ],
        link: {
          label: 'Read the repository',
          href: repoUrl,
        },
      },
    ],
  },
};

export const staticPageLinks = Object.entries(staticPages).map(([slug, page]) => ({slug, page}));
