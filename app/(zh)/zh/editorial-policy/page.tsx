import type {Metadata} from 'next';
import {ZhStaticPageView} from '../static-page';
import {zhStaticPages} from '../../../../lib/zh/pages';

const page = zhStaticPages['editorial-policy'];
const image = {
  url: '/og/zh-editorial-policy.png',
  width: 1200,
  height: 630,
  alt: page.title + ' — HackerTube Wiki 中文',
};

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
  alternates: {
    canonical: '/zh/editorial-policy/',
    languages: {en: '/editorial-policy/', 'zh-Hans': '/zh/editorial-policy/', 'x-default': '/zh/editorial-policy/'},
  },
  openGraph: {
    type: 'article',
    title: page.title,
    description: page.description,
    url: '/zh/editorial-policy/',
    images: [image],
    locale: 'zh_CN',
  },
  twitter: {
    card: 'summary_large_image',
    title: page.title,
    description: page.description,
    images: [image.url],
  },
};

export default function Page() {
  return <ZhStaticPageView page={page} path="/zh/editorial-policy/" />;
}
