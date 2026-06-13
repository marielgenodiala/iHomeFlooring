import Link from 'next/link';

export default function ResourcesHero() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">→</span>
          <span>Resources</span>
        </div>
        <span className="eyebrow">Guides &amp; inspiration</span>
        <h1 className="mt-s">Everything you need<br />to choose your floor.</h1>
        <p className="lead mt-s" style={{ maxWidth: '60ch' }}>
          Expert guides, care tips, style inspiration and lookbook photography — to help you make the best decision for your home.
        </p>
      </div>
    </section>
  );
}
