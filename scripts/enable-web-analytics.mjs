/**
 * Turns on Cloudflare Web Analytics for this site.
 *
 * The dashboard toggle is the easy way to do this, but it needs a browser
 * session. This script does the same thing over the API for whoever holds an
 * account-scoped token, which is also the only way to do it from a terminal
 * that has no dashboard access.
 *
 *   CF_API_TOKEN=<token> CF_ACCOUNT_ID=<account id> node scripts/enable-web-analytics.mjs
 *
 * The token needs the Account Analytics Read permission (the wrangler OAuth
 * token that ships with this repository's deploy setup does not have it, and
 * the API answers 10001 "Unable to authenticate request" for it).
 *
 * The script prints the site token that Cloudflare generates. That token is
 * the beacon token: build the site with CF_WEB_ANALYTICS_TOKEN=<token> to
 * inject the beacon, or leave the beacon to Cloudflare's own injection and
 * build with CF_WEB_ANALYTICS_DASHBOARD=1 so the privacy pages describe the
 * same measurement without the site shipping a script. Use one or the other,
 * never both, or every request is counted twice.
 *
 * Nothing here is written to the repository: the token stays in the
 * environment and in the Cloudflare account.
 */

const token = process.env.CF_API_TOKEN ?? '';
const accountId = process.env.CF_ACCOUNT_ID ?? '';
const siteName = process.env.CF_WEB_ANALYTICS_SITE ?? 'hackertube.wiki';
const domain = process.env.CF_WEB_ANALYTICS_DOMAIN ?? 'hackertube.wiki';

if (!token || !accountId) {
  console.error('CF_API_TOKEN and CF_ACCOUNT_ID are required.');
  console.error('  CF_API_TOKEN=<account token with Account Analytics Read>');
  console.error('  CF_ACCOUNT_ID=<account id>');
  process.exit(1);
}

const endpoint = `https://api.cloudflare.com/client/v4/accounts/${accountId}/rum/v2/sites`;

const response = await fetch(endpoint, {
  method: 'POST',
  headers: {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({name: siteName, domain: [domain]}),
});

const body = await response.text();
let parsed;
try {
  parsed = JSON.parse(body);
} catch {
  parsed = {success: false, errors: [{code: response.status, message: body.slice(0, 400)}]};
}

if (!parsed.success) {
  console.error(`Cloudflare refused the request (HTTP ${response.status}):`);
  for (const error of parsed.errors ?? []) {
    console.error(`  ${error.code}: ${error.message}`);
  }
  console.error('');
  console.error('If the code is 10001 ("Unable to authenticate request"), the token has no');
  console.error('Account Analytics scope. Create a token with that permission and try again,');
  console.error('or turn Web Analytics on in the dashboard: Workers & Pages -> hackertube-wiki');
  console.error('-> Metrics -> Web Analytics.');
  process.exit(1);
}

const site = parsed.result;
console.log(`Web Analytics enabled for ${site?.name ?? siteName}.`);
console.log(`Site token (the beacon token): ${site?.site_token ?? '(not returned)'}`);
console.log('');
console.log('Build the site with one of:');
console.log(`  CF_WEB_ANALYTICS_TOKEN=${site?.site_token ?? '<site token>'} npm run build`);
console.log('  CF_WEB_ANALYTICS_DASHBOARD=1 npm run build   # if Cloudflare injects the beacon itself');
