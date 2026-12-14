import Link from 'next/link';
import './globals.css';

export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body>
        <main id="main" className="wrap missing">
          <p>404 / PAGE NOT FOUND</p>
          <h1>
            A different path
            <br />
            starts here.
          </h1>
          <p>
            This page does not exist. 找不到这个页面。
            <br />
            Try the <Link href="/">English homepage</Link> or the <Link href="/zh/">中文首页</Link>.
          </p>
        </main>
      </body>
    </html>
  );
}
