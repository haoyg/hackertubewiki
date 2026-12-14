import type {Metadata} from 'next';
import {StaticPageView} from '../static-page';
import {staticPages} from '../../../lib/pages';

const page = staticPages.privacy;
const image = {url: '/og/privacy.png', width: 1200, height: 630, alt: page.title + ' — HackerTube Wiki'};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: '/privacy/',
    languages: {en: '/privacy/', 'zh-Hans': '/zh/privacy/', 'x-default': '/privacy/'},
  },
  openGraph: {type: 'article', title: page.title, description: page.description, url: '/privacy/', images: [image]},
  twitter: {card: 'summary_large_image', title: page.title, description: page.description, images: [image.url]},
};

export default function Page() {
  return <StaticPageView page={page} path="/privacy/"/>;
}
