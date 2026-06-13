'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const lookbookItems = [
  { src: '/assets/design/about-image3.jpg',       alt: 'Engineered Oak · Lane Cove', tag: 'Engineered Oak · Lane Cove', cls: 't2' },
  { src: '/assets/design/homepage-hero.jpg',       alt: 'Hybrid · Chatswood' },
  { src: '/assets/design/hero.jpg',                alt: 'Timber install' },
  { src: '/assets/design/about-images/img-11.jpg', alt: 'Hybrid · Chatswood', tag: 'Hybrid · Chatswood', cls: 'c2' },
  { src: '/assets/design/about-images/img-13.jpg', alt: 'Laminate · Strathfield' },
  { src: '/assets/design/about-images/img-14.jpg', alt: 'Engineered Oak install' },
  { src: '/assets/design/img-9.jpg',               alt: 'Bamboo · Roseville', tag: 'Bamboo · Roseville', cls: 't2' },
  { src: '/assets/design/img-10.jpg',              alt: 'Timber floor detail' },
];

export default function LookbookGallery() {
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  const closeModal = () => setModalIdx(null);
  const goNext = () => setModalIdx(i => i !== null ? (i + 1) % lookbookItems.length : null);
  const goPrev = () => setModalIdx(i => i !== null ? (i - 1 + lookbookItems.length) % lookbookItems.length : null);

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
    <section className="section on-cream">
      <div className="wrap">
        <div className="section-head">
          <div className="sh-left">
            <span className="eyebrow">Project lookbook</span>
            <h2 className="h2 mt-s">Floors we&apos;re proud of.</h2>
          </div>
          <Link className="btn btn-ghost" href="/contact">
            Book a free measure <span className="arr">→</span>
          </Link>
        </div>

        <div className="lookbook">
          {lookbookItems.map((item, i) => (
            <div
              key={i}
              className={`lb-cell${item.cls ? ' ' + item.cls : ''} reveal in`}
              onClick={() => setModalIdx(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') setModalIdx(i); }}
            >
              {/* Inline position:relative + height:100% ensures fill Image is always contained */}
              <div style={{ position: 'relative', width: '100%', height: '100%', overflow: 'hidden' }}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width:560px) 100vw, (max-width:860px) 50vw, 25vw"
                  className="object-cover"
                  style={{ transition: 'transform .35s cubic-bezier(.22,.61,.36,1)' }}
                />
              </div>
              {/* zoom overlay */}
              <div className="gal-cell-zoom">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 21l-5.2-5.2" /><circle cx="10" cy="10" r="7" />
                  <line x1="10" y1="7" x2="10" y2="13" /><line x1="7" y1="10" x2="13" y2="10" />
                </svg>
              </div>
              {item.tag && <div className="media-tag">{item.tag}</div>}
            </div>
          ))}
        </div>
      </div>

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
                src={lookbookItems[modalIdx].src}
                alt={lookbookItems[modalIdx].alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <div className="gal-modal-info">
              <p>{lookbookItems[modalIdx].alt}</p>
            </div>
            <button className="gal-nav gal-nav-prev" onClick={goPrev} aria-label="Previous image">&#8249;</button>
            <button className="gal-nav gal-nav-next" onClick={goNext} aria-label="Next image">&#8250;</button>
            <div className="gal-dots">
              {lookbookItems.map((_, i) => (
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
    </section>
  );
}
