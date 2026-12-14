import type {Metadata} from 'next';
import {StaticPageView} from '../static-page';
import {staticPages} from '../../../lib/pages';

const page = staticPages['editorial-policy'];
const image = {url: '/og/editorial-policy.png', width: 1200, height: 630, alt: page.title + ' — HackerTube Wiki'};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: '/editorial-policy/',
    languages: {en: '/editorial-policy/', 'zh-Hans': '/zh/editorial-policy/', 'x-default': '/editorial-policy/'},
  },
  openGraph: {type: 'article', title: page.title, description: page.description, url: '/editorial-policy/', images: [image]},
  twitter: {card: 'summary_large_image', title: page.title, description: page.description, images: [image.url]},
};

export default function Page() {
  return <StaticPageView page={page} path="/editorial-policy/"/>;
}
