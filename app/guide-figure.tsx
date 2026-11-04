import Image from 'next/image';

const figures: Record<number, {file:string;alt:string;caption:string;url:string}> = {
  1: {file:'categories',alt:'HackerTube Categories page with sidebar navigation and subject groups.',caption:'Choose Categories in the sidebar, then pick a subject that matches your question.',url:'https://hackertube.org/categories'},
  2: {file:'search',alt:'Search for database indexes with Filters expanded: upload date, type, duration, features and sorting.',caption:'Search a specific subject, then open Filters to narrow duration, upload date or video type.',url:'https://hackertube.org/'},
  3: {file:'comments',alt:'Video recommendation comments with View on HN links to the original discussions.',caption:'Read the recommendation context, then use View on HN to open the original discussion.',url:'https://hackertube.org/watch/r-A78RgMhZU'},
};

export function GuideFigure({index}:{index:number}) {
  const figure=figures[index];
  if(!figure)return null;
  const src='/guide/'+figure.file+'.webp';
  return <figure className="guideFigure">
    <a href={src} aria-label={'Open full-size screenshot: '+figure.alt}><Image src={src} width={1120} height={760} sizes="(max-width: 760px) 100vw, 740px" alt={figure.alt}/></a>
    <figcaption><strong>{figure.caption}</strong><span>Official HackerTube interface · Captured November 4, 2026. Layout and counts may change.</span><a href={figure.url}>Visit the official page ↗</a><span aria-hidden="true"> · </span><a href={src}>Open full-size screenshot</a></figcaption>
  </figure>;
}

export function GuideSummary() {
  return <section className="guideSummary" aria-labelledby="quick-route"><h2 id="quick-route">Your quick route</h2><ol>
    <li><a href="#section-1">Choose a subject in Categories.</a></li>
    <li><a href="#section-2">Search a question and narrow the results.</a></li>
    <li><a href="#section-3">Check the creator and the HN discussion.</a></li>
    <li><a href="#section-4">Continue at the original video.</a></li>
  </ol><p>Screenshots below show the official site, a separate service from this independent wiki.</p></section>;
}
