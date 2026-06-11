'use client';

import { useState, useEffect } from 'react';
import Image from 'next/image';

const galleryItems = [
  { src: '/assets/design/img-9.jpg', alt: 'Engineered Oak · Mosman', tag: 'Engineered Oak · Mosman' },
  { src: '/assets/design/img-10.jpg', alt: 'Hybrid · Chatswood', tag: 'Hybrid · Chatswood' },
  { src: '/assets/design/img-23.jpg', alt: 'Engineered Timber' },
  { src: '/assets/design/img-13.jpg', alt: 'Hybrid install' },
  { src: '/assets/design/img-14.jpg', alt: 'Laminate install' },
  { src: '/assets/design/img-15.jpg', alt: 'Laminate · Strathfield', tag: 'Laminate · Strathfield' },
  { src: '/assets/design/img-1.jpg', alt: 'Timber install' },
  { src: '/assets/design/about-image3.jpg', alt: 'Bamboo · Lindfield', tag: 'Bamboo · Lindfield' },
];

const gridConfig = [
  { w: 'w3', h: 'h2' },
  { w: 'w3' },
  { w: 'w2' },
  { w: '' },
  { w: '' },
  { w: 'w2' },
  { w: 'w2' },
  { w: 'w2' },
];

export default function GalleryModal() {
  const [modalIdx, setModalIdx] = useState<number | null>(null);

  const openModal = (idx: number) => setModalIdx(idx);
  const closeModal = () => setModalIdx(null);

  const goNext = () => {
    setModalIdx(i => i !== null ? (i + 1) % galleryItems.length : null);
  };

  const goPrev = () => {
    setModalIdx(i => i !== null ? (i - 1 + galleryItems.length) % galleryItems.length : null);
  };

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
    </>
  );
}
