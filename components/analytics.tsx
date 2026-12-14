import Script from 'next/script';
import {cfAnalyticsToken} from '../lib/site';

/**
 * Optional Cloudflare Web Analytics beacon.
 *
 * The site ships without any third-party script. When the build sets
 * CF_WEB_ANALYTICS_TOKEN, the first-party Cloudflare beacon is added; the
 * privacy page reads the same flag and describes it, so the disclosure and the
 * script cannot disagree.
 *
 * Note: Cloudflare can also inject this beacon by itself when Web Analytics is
 * enabled for the Pages project. Use one method or the other, never both, or
 * every request is counted twice.
 */
export default function Analytics() {
  if (!cfAnalyticsToken) return null;
  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({token: cfAnalyticsToken})}
    />
  );
}
