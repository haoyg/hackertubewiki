import {articles,updated} from '../lib/content';
export default function sitemap(){return ['',...Object.keys(articles),'faq'].map(s=>({url:'https://hackertube.wiki/'+(s?s+'/':''),lastModified:updated}));}

export const dynamic = 'force-static';
