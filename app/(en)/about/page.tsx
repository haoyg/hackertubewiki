import type {Metadata} from 'next';
import {StaticPageView} from '../static-page';
import {staticPages} from '../../../lib/pages';

const page = staticPages.about;
const image = {url: '/og/about.png', width: 1200, height: 630, alt: page.title + ' — HackerTube Wiki'};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: '/about/',
    languages: {en: '/about/', 'zh-Hans': '/zh/about/', 'x-default': '/about/'},
  },
  openGraph: {type: 'article', title: page.title, description: page.description, url: '/about/', images: [image]},
  twitter: {card: 'summary_large_image', title: page.title, description: page.description, images: [image.url]},
};

export default function Page() {
  return <StaticPageView page={page} path="/about/"/>;
}
