'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';

const galleryItems = [
  { src: '/assets/design/about-images/img-13.jpg', alt: 'iHome Flooring showroom', tag: 'Our showroom' },
  { src: '/assets/design/about-images/img-14.jpg', alt: 'Floor installation detail', tag: 'Installation' },
  { src: '/assets/design/about-images/img-11 (1).jpg', alt: 'Timber flooring samples' },
  { src: '/assets/design/about-images/img-11.jpg', alt: 'Wood grain close-up' },
];

const gridConfig = [
  { w: 'w3', h: 'h2' },
  { w: '' },
  { w: 'w2' },
  { w: 'w2' },
];

export default function About() {
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  const openModal = (idx: number) => setModalIdx(idx);
  const closeModal = () => setModalIdx(null);
  const goNext = () => setModalIdx(i => i !== null ? (i + 1) % galleryItems.length : null);
  const goPrev = () => setModalIdx(i => i !== null ? (i - 1 + galleryItems.length) % galleryItems.length : null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (modalIdx === null) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'Escape') closeModal();
    };
    if (modalIdx !== null) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [modalIdx]);

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">→</span>
            <span>About Us</span>
          </div>
          <h1>About Us</h1>
          <p className="lead">Experience flooring that combines beauty with performance – experience iHome Flooring.</p>
        </div>
      </section>

      {/* GALLERY */}
      <section style={{ paddingBlock: '64px 48px' }} className="on-cream">
        <div className="wrap">
          <div className="gal-grid">
            {galleryItems.map((item, i) => (
              <div
                key={i}
                className={`gal-cell${gridConfig[i].w ? ' ' + gridConfig[i].w : ''}${gridConfig[i].h ? ' ' + gridConfig[i].h : ''} reveal in`}
                onClick={() => openModal(i)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') openModal(i);
                }}
              >
                <div className="gal-cell-img">
                  <Image src={item.src} alt={item.alt} fill className="object-cover" />
                </div>
                <div className="gal-cell-zoom">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 21l-5.2-5.2"/><circle cx="10" cy="10" r="7"/><line x1="10" y1="7" x2="10" y2="13"/><line x1="7" y1="10" x2="13" y2="10"/>
                  </svg>
                </div>
                {item.tag && <div className="media-tag">{item.tag}</div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODAL */}
      {modalIdx !== null && (
        <>
          <div className="gal-overlay" onClick={closeModal} aria-hidden="true" />
          <div className="gal-modal" role="dialog" aria-modal="true">
            <button className="gal-close" onClick={closeModal} aria-label="Close gallery">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>

            <div className="gal-modal-img">
              <Image
                src={galleryItems[modalIdx].src}
                alt={galleryItems[modalIdx].alt}
                fill
                className="object-contain"
                priority
              />
            </div>

            <div className="gal-modal-info">
              <p>{galleryItems[modalIdx].alt}</p>
            </div>

            <button className="gal-nav gal-nav-prev" onClick={goPrev} aria-label="Previous image">
              &#8249;
            </button>
            <button className="gal-nav gal-nav-next" onClick={goNext} aria-label="Next image">
              &#8250;
            </button>

            <div className="gal-dots">
              {galleryItems.map((_, i) => (
                <button
                  key={i}
                  className={`gal-dot${i === modalIdx ? ' on' : ''}`}
                  onClick={() => setModalIdx(i)}
                  aria-label={`Go to image ${i + 1}`}
                />
              ))}
            </div>
          </div>
        </>
      )}

      {/* MISSION / VALUES */}
      <section style={{ paddingBlock: '64px' }} className="on-cream">
        <div className="wrap">
          <h2 className="h2" style={{ marginBottom: '56px', marginTop: 0 }}>Values that guide every project.</h2>
          <div className="mission-vision-grid">
            <div className="reveal in" style={{ paddingBlock: '32px', borderTop: '2px solid var(--gold)' }}>
              <h3 style={{ marginBottom: '18px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink)' }}>Our Mission</h3>
              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--ink-soft)' }}>To provide high-quality, durable, and stylish flooring solutions that enhance the beauty and functionality of every home. We are committed to delivering exceptional service, expert guidance, and personalized solutions tailored to our customers&apos; unique needs, ensuring a seamless experience from selection to installation.</p>
            </div>
            <div className="reveal in" style={{ paddingBlock: '32px', borderTop: '2px solid var(--gold)' }}>
              <h3 style={{ marginBottom: '18px', fontSize: '1.15rem', fontWeight: 700, color: 'var(--ink)' }}>Our Vision</h3>
              <p style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.7, color: 'var(--ink-soft)' }}>To become the leading flooring provider, recognized for our dedication to quality, innovation, and sustainable practices. We strive to create spaces that inspire and endure, empowering homeowners to achieve their dream interiors with flooring solutions that stand the test of time.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT CONTENT */}
      <section className="section">
        <div className="wrap">
          <div className="prose-2">
            <div className="p-sticky reveal in" style={{ marginTop: 0 }}>
              <h2 className="h2 mt-s">Flooring that transforms homes.</h2>
            </div>
            <div className="reveal in">
              <p>At iHome Flooring, we believe that the right flooring can transform a house into a home. With years of expertise in Timber, Bamboo, Laminate, and Hybrid flooring, our team is dedicated to bringing your vision to life with products that balance beauty, durability, and affordability.</p>
              <p className="muted">We pride ourselves on our hands-on approach, guiding you through each step of the flooring journey — from selection to installation — to ensure a result that meets your highest expectations. By combining premium materials with skilled craftsmanship and personalized service, iHome Flooring is here to help you create a space that reflects your unique style and stands up to daily life.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="sh-left">
              <span className="eyebrow">What we offer</span>
              <h2 className="h2 mt-s">Premium flooring solutions tailored to you.</h2>
            </div>
          </div>
          <div className="feat-grid">
            <div className="feat-card reveal in">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v18"/></svg>
              </div>
              <h3>Diverse flooring range</h3>
              <p>Hardwood, engineered timber, bamboo, laminate, and hybrid flooring — each selected for durability, beauty, and style to match every aesthetic and functional need.</p>
            </div>
            <div className="feat-card reveal in">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>
              </div>
              <h3>Expert guidance</h3>
              <p>Our experienced flooring experts guide you through every step — from selecting the ideal flooring to professional installation, ensuring you find the perfect solution.</p>
            </div>
            <div className="feat-card reveal in">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8M21 3v7h-7M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16M3 21v-7h7"/></svg>
              </div>
              <h3>Complete services</h3>
              <p>Experience in all aspects of timber flooring including coatings, installation, sanding, polishing and finishing — from residential to commercial spaces.</p>
            </div>
            <div className="feat-card reveal in">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><polyline points="13 2 13 9 20 9"/></svg>
              </div>
              <h3>Quality craftsmanship</h3>
              <p>With a focus on quality craftsmanship and customer satisfaction, we bring warmth, elegance, and longevity to your home with expert precision.</p>
            </div>
            <div className="feat-card reveal in">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>
              </div>
              <h3>Premium options</h3>
              <p>Best prices with a variety of high-quality options, including different wood species, finishes, and plank sizes in plank, herringbone, and chevron patterns.</p>
            </div>
            <div className="feat-card reveal in">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
              </div>
              <h3>Local expertise</h3>
              <p>Most experienced timber flooring consultant team serving Sydney&apos;s North Shore and Inner West. No.1 QuickStep dealers in Sydney.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWROOMS */}
      <section className="section on-cream">
        <div className="wrap">
          <div className="split reveal in">
            <div className="split-media" style={{ height: 'min(56vh, 520px)' }}>
              <Image src="/assets/design/img-13.jpg" alt="iHome Flooring showroom" fill className="object-cover" />
            </div>
            <div>
              <span className="eyebrow">Visit us</span>
              <h2 className="h2 mt-s">Two showrooms, one team.</h2>
              <p className="lead mt-s" style={{ marginBottom: '20px' }}>Come to our showrooms with the most experienced timber flooring consultant team. Touch and feel hundreds of floor samples in person.</p>
              <div className="steps" style={{ marginTop: '10px' }}>
                <div className="step" style={{ padding: '22px 0' }}>
                  <div className="s-num">01</div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem' }}>Lane Cove Showroom</h3>
                    <p>Serving Chatswood, Mosman, Artarmon, North Sydney, Gladesville and North Ryde.</p>
                  </div>
                </div>
                <div className="step" style={{ padding: '22px 0' }}>
                  <div className="s-num">02</div>
                  <div>
                    <h3 style={{ fontSize: '1.2rem' }}>Homebush West Showroom</h3>
                    <p>Serving Lidcombe, Burwood, Strathfield and Ashfield.</p>
                  </div>
                </div>
              </div>
              <div className="chips mt-m">
                <span className="chip">Mon – Fri: 9am – 5pm</span>
                <span className="chip">Saturday: 9am – 4pm</span>
              </div>
              <div className="mt-l">
                <Link className="btn btn-primary" href="/contact">Get directions <span className="arr">→</span></Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap">
          <h2>Ready to start your flooring project?</h2>
          <div className="cta-r">
            <p style={{ margin: 0, maxWidth: '40ch', fontWeight: 500 }}>Experience flooring that combines beauty with performance. Book a free in-home measure today.</p>
            <div className="cta-buttons">
              <Link className="btn btn-primary" href="/contact">Book free measure <span className="arr">→</span></Link>
              <a className="btn btn-ghost" href="tel:0297896686" style={{ borderColor: 'rgba(26,22,19,.3)' }}>02 9789 6686</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
