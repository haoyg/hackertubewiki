import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="wrap missing">
      <p>404 / 页面不存在</p>
      <h1>
        这个地址
        <br />
        没有对应的内容
      </h1>
      <p>你访问的页面不存在。可以从中文首页出发，或直接查看主题与榜单。</p>
      <Link className="button" href="/zh/">
        回到中文首页 →
      </Link>
    </main>
  );
}
