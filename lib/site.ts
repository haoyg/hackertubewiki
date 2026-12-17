export const siteUrl = 'https://hackertube.wiki';
export const siteName = 'HackerTube Wiki';
export const siteTagline = 'The independent HackerTube knowledge guide';
export const siteDescription =
  'An independent, source-backed guide to HackerTube: what it is, how to use it, how it was built with Claude Code, and how it compares to YouTube.';

/**
 * Public identity anchors. Every value here must be verifiable by a third party.
 * The GitHub repository is the public record of who publishes and edits this site.
 */
export const repoUrl = 'https://github.com/haoyg/hackertubewiki';

export const organization = {
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/icon.svg`,
  sameAs: [repoUrl],
  foundingDate: '2026-11-03',
};

export const editorial = {
  name: 'HackerTube Wiki editorial',
  url: `${siteUrl}/about/`,
  policyUrl: `${siteUrl}/editorial-policy/`,
  contactUrl: `${siteUrl}/contact/`,
};

/** Social card for a route. Falls back to the shared image when a page has no dedicated one. */
export const ogImages = {
  default: {
    url: '/og.png',
    width: 1200,
    height: 630,
    alt: 'HackerTube Wiki — the independent HackerTube knowledge guide',
  },
};

export function ogImage(slug: string) {
  return {
    url: `/og/${slug}.png`,
    width: 1200,
    height: 630,
    alt: `${siteName} — ${slug.replace(/-/g, ' ')}`,
  };
}

/**
 * Optional build-time integrations. Every one of these is off unless the build
 * environment sets the matching variable, so a plain `npm run build` produces a
 * site with no third-party script and no verification tag.
 *
 * - BING_SITE_VERIFICATION: the msvalidate.01 token from Bing Webmaster Tools.
 * - BAIDU_SITE_VERIFICATION: the baidu-site-verification token from 百度搜索资源平台.
 * - CF_WEB_ANALYTICS_TOKEN: the beacon token for Cloudflare Web Analytics.
 * - CF_WEB_ANALYTICS_DASHBOARD: set to 1 when the beacon is injected by the
 *   Cloudflare dashboard instead of by this build. The privacy pages describe
 *   the measurement either way, but only the token puts a script in the page.
 */
export const bingVerification = process.env.BING_SITE_VERIFICATION ?? '';
export const baiduVerification = process.env.BAIDU_SITE_VERIFICATION ?? '';
export const cfAnalyticsToken = process.env.CF_WEB_ANALYTICS_TOKEN ?? '';
export const cfAnalyticsViaDashboard = process.env.CF_WEB_ANALYTICS_DASHBOARD === '1';
export const analyticsEnabled = cfAnalyticsToken !== '' || cfAnalyticsViaDashboard;
