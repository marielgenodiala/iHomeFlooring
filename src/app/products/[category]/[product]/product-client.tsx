'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect, useCallback, useRef } from 'react';

const imageMap: Record<string, string[]> = {
  'aged-grey-oak': ['/assets/products/aged-grey-oak.jpg', '/assets/products/aged-grey-oak-2.jpg'],
  'aged-oak': ['/assets/products/aged-oak.jpg', '/assets/products/aged-oak-2.jpg'],
  'almond-white': ['/assets/products/almond-white.jpg', '/assets/products/almond-white-2.jpg'],
  'acacia-laminate-flooring': ['/assets/products/acacia-laminate-flooring.jpg'],
  'authentic-oak-laminate-flooring': ['/assets/products/authentic-oak-laminate-flooring.jpg'],
  'authentic-oak-light-grey': ['/assets/products/authentic-oak-light-grey.jpg'],
  'acorn-brown': ['/assets/products/acorn-brown.jpg', '/assets/products/acorn-brown-2.jpg', '/assets/products/acorn-brown-3.jpg'],
  'antique-brown': ['/assets/products/antique-brown.jpg', '/assets/products/antique-brown-2.jpg'],
  'antique-white': ['/assets/products/antique-white.jpg', '/assets/products/antique-white-2.jpg', '/assets/products/antique-white-3.jpg', '/assets/products/antique-white-4.jpg'],
  'arctic-white-timber-flooring': ['/assets/products/arctic-white-timber-flooring.jpg', '/assets/products/arctic-white-timber-flooring-2.jpg'],
  'alpine-grey-ash-hybrid-flooring': ['/assets/products/alpine-grey-ash-hybrid-flooring.jpg', '/assets/products/alpine-grey-ash-hybrid-flooring-2.jpg'],
  'authentic-oak-light-grey-laminate-flooring': ['/assets/products/authentic-oak-light-grey-laminate-flooring.jpg'],
};

interface ProductPageClientProps {
  categoryData: any;
  productData: any;
  productId: string;
  category: string;
  relatedProducts: any[];
}

export function ProductPageClient({
  categoryData,
  productData,
  productId,
  category,
  relatedProducts,
}: ProductPageClientProps) {
  const productImages = imageMap[productId] || ['/assets/design/img-1.jpg'];
  const [currentImageIdx, setCurrentImageIdx] = useState(0);
  const [carouselOffset, setCarouselOffset] = useState(0);
  const cardRef = useRef<HTMLAnchorElement>(null);
  const [zoomed, setZoomed] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });

  const nextImage = useCallback(() => {
    setCurrentImageIdx((prev) => (prev + 1) % productImages.length);
    setZoomed(false);
  }, [productImages.length]);

  const prevImage = useCallback(() => {
    setCurrentImageIdx((prev) => (prev - 1 + productImages.length) % productImages.length);
    setZoomed(false);
  }, [productImages.length]);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  }, []);

  const getCardWidth = () => cardRef.current?.offsetWidth ?? 0;

  useEffect(() => {
    const onResize = () => setCarouselOffset(0);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const nextCarousel = () => {
    const w = getCardWidth();
    const max = w * relatedProducts.length;
    setCarouselOffset((prev) => Math.min(prev + w, max - w));
  };

  const prevCarousel = () => {
    const w = getCardWidth();
    setCarouselOffset((prev) => Math.max(prev - w, 0));
  };

  const mainImage = productImages[currentImageIdx];

  return (
    <>
      <style>{`
        :root {
          --black: #15140f;
          --accent: #f8b11e;
          --line: #e4e1da;
          --bg: #ffffff;
          --muted: #8a8780;
        }

        .product-page-wrap {
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 48px;
        }


        .product-main {
          display: grid;
          grid-template-columns: 64px 1fr 460px;
          gap: 40px;
          padding: 40px 0 60px;
          border-bottom: 1px solid var(--line);
        }

        .thumbs {
          display: flex;
          flex-direction: column;
          gap: 10px;
        }

        .thumbs .t {
          width: 64px;
          height: 64px;
          border: 1px solid var(--line);
          cursor: pointer;
          transition: all 0.2s;
          background-size: cover;
          background-position: center;
        }

        .thumbs .t:hover {
          border-color: var(--black);
        }

        .gallery {
          position: relative;
        }

        .gallery .main {
          width: 100%;
          aspect-ratio: 1 / 1.05;
          background: #f5f0e8;
          position: relative;
          overflow: hidden;
          margin-bottom: 16px;
          cursor: crosshair;
        }

        .gallery .main .zoom-img {
          position: absolute;
          inset: 0;
        }

        .gallery .main .zoom-img img {
          object-fit: cover !important;
        }

        .gallery .controls {
          position: absolute;
          bottom: 16px;
          left: 0;
          right: 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          padding: 0 16px;
          z-index: 10;
        }

        .gallery .counter {
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.1em;
          background: rgba(255, 255, 255, 0.95);
          padding: 8px 12px;
        }

        .gallery .nav-buttons {
          display: flex;
          gap: 8px;
        }

        .gallery .nav-btn {
          width: 36px;
          height: 36px;
          border: 1px solid var(--black);
          background: rgba(255, 255, 255, 0.95);
          cursor: pointer;
          font-size: 14px;
          font-weight: 700;
          transition: all 0.2s;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .gallery .nav-btn:hover:not(:disabled) {
          background: var(--black);
          color: #fff;
        }

        .gallery .nav-btn:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .gallery .zoom-hint {
          position: absolute;
          top: 14px;
          right: 14px;
          width: 32px;
          height: 32px;
          background: rgba(255,255,255,0.9);
          border: 1px solid rgba(0,0,0,0.12);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          z-index: 10;
          pointer-events: none;
          opacity: 1;
          transition: opacity 0.2s;
        }

        .gallery .main:hover .zoom-hint {
          opacity: 0;
        }

        .gallery .zoom-hint svg {
          width: 14px;
          height: 14px;
          color: #333;
        }

        .info .cat {
          font-size: 11px;
          letter-spacing: 0.15em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 800;
          margin-bottom: 12px;
        }

        .info h1 {
          font-size: 42px;
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 6px;
          line-height: 1.1;
        }

        .info .collection {
          font-size: 13px;
          color: var(--muted);
          margin-bottom: 24px;
        }

        .info .collection a {
          color: var(--black);
          font-weight: 700;
          text-decoration: none;
          border-bottom: 1px solid var(--accent);
        }

        .specs .row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          padding: 12px 0;
          border-bottom: 1px solid var(--line);
        }

        .specs .row:first-child {
          border-top: 1px solid var(--black);
        }

        .specs .row:last-child {
          border-bottom: 1px solid var(--black);
        }

        .specs .row .k {
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 800;
          color: var(--muted);
        }

        .specs .row .v {
          font-size: 13px;
          font-weight: 600;
        }

        .note {
          font-size: 12px;
          line-height: 1.6;
          color: var(--muted);
          padding: 16px 0;
          border-top: 1px solid var(--line);
          margin-bottom: 24px;
        }

        .cta-row {
          display: flex;
          gap: 10px;
          margin-top: 24px;
        }

        .btn-product {
          flex: 1;
          padding: 14px;
          text-align: center;
          font-size: 11px;
          font-weight: 800;
          letter-spacing: 0.1em;
          text-transform: uppercase;
          text-decoration: none;
          border: 1px solid var(--black);
          transition: all 0.2s;
          display: block;
          cursor: pointer;
        }

        .btn-primary-product {
          background: var(--black);
          color: #fff;
        }

        .btn-primary-product:hover {
          background: #2a2420;
        }

        .btn-secondary-product {
          background: transparent;
          color: var(--black);
        }

        .btn-secondary-product:hover {
          background: #f5f5f5;
        }

        .series {
          padding: 60px 0 80px;
        }

        .series-head {
          text-align: center;
          margin-bottom: 40px;
        }

        .series-head h2 {
          font-size: 32px;
          font-weight: 800;
          letter-spacing: -0.01em;
          margin: 0;
          color: var(--black);
        }

        .series-carousel {
          position: relative;
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .series-carousel .nav-arrow {
          display: none;
        }

        @media (max-width: 1100px) {
          .series-carousel .nav-arrow {
            flex-shrink: 0;
            width: 40px;
            height: 40px;
            border: 1px solid var(--line);
            background: #fff;
            cursor: pointer;
            font-size: 18px;
            font-weight: 700;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.2s;
            color: var(--muted);
          }

          .series-carousel .nav-arrow:hover {
            border-color: var(--black);
            color: var(--black);
          }
        }


        .carousel-track {
          flex: 1;
          overflow: hidden;
        }

        @media (min-width: 1101px) {
          .carousel-track {
            overflow: visible;
          }
          .carousel-inner {
            transform: none !important;
          }
        }

        .carousel-inner {
          display: flex;
          gap: 0;
          transition: transform 0.4s ease;
        }

        .product-card {
          flex: 0 0 33.333%;
          padding: 0 10px;
          border: none;
          background: transparent;
          text-decoration: none;
          box-sizing: border-box;
        }

        .product-card-inner {
          border: 1px solid var(--line);
          background: #fff;
          transition: all 0.2s;
          height: 100%;
        }

        .product-card-inner:hover {
          transform: translateY(-2px);
          border-color: var(--black);
        }

        .product-card .pc-img {
          width: 100%;
          aspect-ratio: 1/1;
          background: linear-gradient(135deg, #e8ddc9, #d7c6a8);
          background-size: cover;
          background-position: center;
        }

        .product-card .pc-body {
          padding: 20px;
        }

        .product-card .pc-cat {
          font-size: 10px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: var(--accent);
          font-weight: 800;
          margin-bottom: 8px;
        }

        .product-card .pc-name {
          font-size: 14px;
          font-weight: 800;
          color: var(--black);
          margin-bottom: 8px;
          line-height: 1.2;
        }

        .product-card .pc-desc {
          font-size: 12px;
          color: var(--muted);
          margin-bottom: 0;
          line-height: 1.5;
        }

        @media (max-width: 1100px) {
          .product-main {
            grid-template-columns: 1fr;
          }
          .thumbs {
            flex-direction: row;
            order: 2;
          }
          .gallery {
            order: 1;
          }
          .info {
            order: 3;
            padding-top: 24px;
            border-top: 1px solid var(--line);
          }
          .product-card {
            flex: 0 0 50%;
          }
        }

        @media (max-width: 640px) {
          .product-page-wrap {
            padding: 0 20px;
          }
          .page-hero .wrap {
            padding: 0 20px;
          }
          .info h1 {
            font-size: 28px;
          }
          .product-card {
            flex: 0 0 100%;
          }
          .crumb-hide-mobile {
            display: none;
          }
        }
      `}</style>

      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/" className="crumb-hide-mobile">Home</Link>
            <span className="sep crumb-hide-mobile">→</span>
            <Link href="/products" className="crumb-hide-mobile">Products</Link>
            <span className="sep crumb-hide-mobile">→</span>
            <Link href={`/products/${category}`}>{categoryData.name}</Link>
            <span className="sep">→</span>
            <span>{productData.name}</span>
          </div>
        </div>
      </section>

      <div className="product-page-wrap">
        <div className="product-main">
          <div className="thumbs">
            {productImages.map((img, idx) => (
              <div
                key={idx}
                className="t"
                style={{
                  backgroundImage: `url(${img})`,
                  border: currentImageIdx === idx ? '2px solid var(--black)' : '1px solid var(--line)',
                }}
                onClick={() => setCurrentImageIdx(idx)}
              />
            ))}
          </div>

          <div className="gallery">
            <div
              className="main"
              onMouseEnter={() => setZoomed(true)}
              onMouseMove={handleMouseMove}
              onMouseLeave={() => { setZoomed(false); setZoomOrigin({ x: 50, y: 50 }); }}
            >
              <div
                className="zoom-img"
                style={{
                  transform: zoomed ? 'scale(2.2)' : 'scale(1)',
                  transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                  transition: zoomed ? 'transform-origin 0s, transform 0.08s ease-out' : 'transform 0.3s ease',
                }}
              >
                <Image
                  src={mainImage}
                  alt={productData.name}
                  fill
                  priority
                  quality={100}
                  sizes="(max-width: 1100px) 100vw, 55vw"
                  style={{ objectFit: 'cover' }}
                />
              </div>
              {/* Zoom hint icon — top right */}
              <div className="zoom-hint">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="11" cy="11" r="7" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  <line x1="11" y1="8" x2="11" y2="14" />
                  <line x1="8" y1="11" x2="14" y2="11" />
                </svg>
              </div>
              <div className="controls">
                <div className="counter">
                  {String(currentImageIdx + 1).padStart(2, '0')} / {String(productImages.length).padStart(2, '0')}
                </div>
                {productImages.length > 1 && (
                  <div className="nav-buttons">
                    <button className="nav-btn" onClick={(e) => { e.stopPropagation(); prevImage(); }}>←</button>
                    <button className="nav-btn" onClick={(e) => { e.stopPropagation(); nextImage(); }}>→</button>
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="info">
            <div className="cat">{categoryData.name}</div>
            <h1>{productData.name}</h1>
            <div className="collection">
              From the <Link href={`/products/${category}`}>{categoryData.name} Collection</Link>
            </div>

            <div className="specs">
              {Object.entries(productData.specs).map(([key, value]) => (
                <div key={key} className="row">
                  <div className="k">{key}</div>
                  <div className="v">{String(value)}</div>
                </div>
              ))}
            </div>

            {productData.disclaimer && <p className="note">{productData.disclaimer}</p>}

            <div className="cta-row">
              <Link href="/contact" className="btn-product btn-primary-product">
                Book a Free Measure
              </Link>
              <a href="tel:0297896686" className="btn-product btn-secondary-product">
                Call 02 9789 6686
              </a>
            </div>
          </div>
        </div>

        {/* MORE FROM THIS COLLECTION */}
        {relatedProducts.length > 0 && (
          <section className="series">
            <div className="series-head">
              <h2>More From This Collection</h2>
            </div>

            <div className="series-carousel">
              <button className="nav-arrow" onClick={prevCarousel}>
                ←
              </button>

              <div className="carousel-track">
                <div
                  className="carousel-inner"
                  style={{
                    transform: `translateX(-${carouselOffset}px)`,
                  }}
                >
                  {relatedProducts.map((prod, idx) => {
                    const prodImages = imageMap[prod.id] || [];
                    const bgImage = prodImages.length > 0 ? `url(${prodImages[0]})` : undefined;
                    return (
                      <Link
                        key={prod.id}
                        href={`/products/${category}/${prod.id}`}
                        className="product-card"
                        ref={idx === 0 ? cardRef : undefined}
                      >
                        <div className="product-card-inner">
                          <div className="pc-img" style={{ backgroundImage: bgImage }} />
                          <div className="pc-body">
                            <div className="pc-cat">{categoryData.name}</div>
                            <div className="pc-name">{prod.name}</div>
                            <div className="pc-desc">{prod.description.split('\n')[0].substring(0, 60)}...</div>
                          </div>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <button className="nav-arrow" onClick={nextCarousel}>
                →
              </button>
            </div>
          </section>
        )}
      </div>
    </>
  );
}
