import Link from 'next/link';
import ResourcesHero from '@/components/resources/ResourcesHero';
import ArticlesSection from '@/components/resources/ArticlesSection';
import LookbookGallery from '@/components/resources/LookbookGallery';

export default function Resources() {
  return (
    <>
      <ResourcesHero />
      <ArticlesSection />
      <LookbookGallery />

      <section className="cta-band">
        <div className="wrap">
          <h2>Ready to start your flooring project?</h2>
          <div className="cta-r">
            <p style={{ margin: 0, maxWidth: '40ch', fontWeight: 500 }}>
              Visit our Lane Cove or Homebush West showroom, or book a free in-home measure. Honest advice, expert
              installation — from Sydney&apos;s trusted flooring specialist since 2004.
            </p>
            <div className="cta-buttons">
              <Link className="btn btn-primary" href="/contact">Book free measure <span className="arr">→</span></Link>
              <a className="btn btn-ghost" href="tel:0297896686" style={{ borderColor: 'rgba(26,22,19,.3)' }}>
                02 9789 6686
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
