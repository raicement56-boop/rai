import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="page-start notfound">
      <div className="box">
        <h1 className="page-title">Page not found</h1>
        <p>The page you are looking for does not exist or has moved.</p>
        <Link className="btn" href="/">
          Back to the home page
        </Link>
      </div>
    </section>
  );
}
