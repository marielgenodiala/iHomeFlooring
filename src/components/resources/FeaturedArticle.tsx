import Link from 'next/link';
import Image from 'next/image';

export default function FeaturedArticle() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="featured-article reveal">
          <div>
            <span className="eyebrow">Featured guide</span>
            <h2 className="mt-s">Timber vs Hybrid: which floor is right for your home?</h2>
            <p className="mt-s">
              The most common question we answer. We break down the differences — cost, durability, appearance and
              suitability — so you can decide with confidence.
            </p>
            <Link className="btn btn-gold mt-m" href="#">
              Read the guide <span className="arr">→</span>
            </Link>
          </div>
          <div style={{ position: 'relative', width: '100%', height: '320px' }}>
            <Image
              src="/assets/design/img-9.jpg"
              alt="Timber vs Hybrid flooring guide"
              fill
              className="object-cover"
              style={{ borderRadius: '6px' }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
