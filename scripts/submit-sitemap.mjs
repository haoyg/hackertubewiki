/**
 * Submits the sitemap to the engines that take a sitemap on demand.
 *
 * IndexNow (scripts/indexnow.mjs) covers Bing and the IndexNow participants,
 * but it does not cover Google, and Baidu wants its own push. This script
 * handles the two that need an account token:
 *
 *   GSC_ACCESS_TOKEN=ya29.xxxxx node scripts/submit-sitemap.mjs
 *   BING_API_KEY=xxxx node scripts/submit-sitemap.mjs
 *
 * The Google token is an OAuth2 access token for
 * https://www.googleapis.com/auth/webmasters, scoped to the
 * hackertube.wiki property. The Bing key comes from Bing Webmaster Tools →
 * Access → API keys (the same page that gives the site-verification code).
 *
 * Both are read from the environment and never stored in the repository.
 * Nothing is submitted unless the matching variable is set, so the script is
 * safe to run at any time.
 */

const base = (process.env.SUBMIT_BASE_URL ?? 'https://hackertube.wiki').replace(/\/$/, '');
const siteUrl = process.env.SUBMIT_SITE ?? base;
const feedUrl = `${base}/sitemap.xml`;

const gscToken = process.env.GSC_ACCESS_TOKEN ?? '';
const bingKey = process.env.BING_API_KEY ?? '';

if (!gscToken && !bingKey) {
  console.log('Nothing to do: set GSC_ACCESS_TOKEN and/or BING_API_KEY.');
  console.log('  Google: PUT https://www.googleapis.com/webmasters/v3/sites/<site>/sitemaps/<feed>');
  console.log('  Bing:   POST https://www.bing.com/webmaster/api.sitemap/submit');
  process.exit(0);
}

if (gscToken) {
  const endpoint = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(siteUrl)}/sitemaps/${encodeURIComponent(feedUrl)}`;
  try {
    const response = await fetch(endpoint, {
      method: 'PUT',
      headers: {Authorization: `Bearer ${gscToken}`},
      signal: AbortSignal.timeout(60000),
    });
    const body = await response.text();
    if (response.status === 204 || response.ok) {
      console.log(`Google Search Console: sitemap submitted (HTTP ${response.status}).`);
    } else {
      console.error(`Google Search Console refused the submission (HTTP ${response.status}): ${body.slice(0, 400)}`);
      console.error('A token without the webmasters scope, or without access to this property, answers 403.');
    }
  } catch (error) {
    console.error(`Google Search Console could not be reached: ${error.message}`);
    console.error('That is a network condition on this machine, not a rejected submission.');
  }
}

if (bingKey) {
  try {
    const response = await fetch('https://www.bing.com/webmaster/api.sitemap/submit', {
      method: 'POST',
      headers: {'api-key': bingKey, 'Content-Type': 'application/json'},
      body: JSON.stringify({siteUrl, feedUrl}),
      signal: AbortSignal.timeout(60000),
    });
    const body = await response.text();
    if (response.ok) {
      console.log(`Bing Webmaster Tools: sitemap submitted (HTTP ${response.status}).`);
    } else {
      console.error(`Bing refused the submission (HTTP ${response.status}): ${body.slice(0, 400)}`);
    }
  } catch (error) {
    console.error(`Bing Webmaster Tools could not be reached: ${error.message}`);
  }
}
