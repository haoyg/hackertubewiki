import type {Metadata} from 'next';
import {StaticPageView} from '../static-page';
import {staticPages} from '../../../lib/pages';

const page = staticPages.contact;
const image = {url: '/og/contact.png', width: 1200, height: 630, alt: page.title + ' — HackerTube Wiki'};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: '/contact/',
    languages: {en: '/contact/', 'zh-Hans': '/zh/contact/', 'x-default': '/contact/'},
  },
  openGraph: {type: 'article', title: page.title, description: page.description, url: '/contact/', images: [image]},
  twitter: {card: 'summary_large_image', title: page.title, description: page.description, images: [image.url]},
};

export default function Page() {
  return <StaticPageView page={page} path="/contact/"/>;
}
