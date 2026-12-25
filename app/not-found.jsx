import Link from 'next/link';

// Override the site-wide index rule so the 404 page never shows in search results.
export const metadata = {
  title: 'Page not found',
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main id="main-content" className="not-found gutter">
      <h1 className="display">Page not found</h1>
      <p className="lead">This page doesn&rsquo;t exist.</p>
      <Link className="button button--large" href="/">
        Go to the homepage
      </Link>
    </main>
  );
}
