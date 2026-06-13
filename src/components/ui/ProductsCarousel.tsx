'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

const products = [
  { name: 'Aged Grey Oak',            category: 'Hybrid Flooring',       href: '/products/hybrid-timber-flooring/aged-grey-oak',                              image: '/assets/products/aged-grey-oak.jpg',                    spec: '1220 × 180 mm · 5 mm thick' },
  { name: 'Aged Oak',                 category: 'Hybrid Flooring',       href: '/products/hybrid-timber-flooring/aged-oak',                                   image: '/assets/products/aged-oak.jpg',                         spec: '1800 × 228 mm · 9 mm thick' },
  { name: 'Almond White',             category: 'Hybrid Flooring',       href: '/products/hybrid-timber-flooring/almond-white',                               image: '/assets/products/almond-white.jpg',                     spec: '1500 × 230 mm · 8 mm thick' },
  { name: 'Acorn Brown',              category: 'Engineered Timber',     href: '/products/engineered-timber-flooring/acorn-brown',                            image: '/assets/products/acorn-brown.jpg',                      spec: '600 × 120 mm · 15 mm thick' },
  { name: 'Antique Brown',            category: 'Engineered Timber',     href: '/products/engineered-timber-flooring/antique-brown',                          image: '/assets/products/antique-brown.jpg',                    spec: '1900 × 190 mm · 14 mm thick' },
  { name: 'Antique White',            category: 'Engineered Timber',     href: '/products/engineered-timber-flooring/antique-white',                          image: '/assets/products/antique-white.jpg',                    spec: '1900 × 190 mm · 15 mm thick' },
  { name: 'Acacia',                   category: 'Laminate Flooring',     href: '/products/laminate-timber-flooring/acacia-laminate-flooring',                 image: '/assets/products/acacia-laminate-flooring.jpg',         spec: '1261 × 192 mm · 7 mm thick' },
  { name: 'Authentic Oak Nature',     category: 'Laminate Flooring',     href: '/products/laminate-timber-flooring/authentic-oak-laminate-flooring',          image: '/assets/products/authentic-oak-laminate-flooring.jpg',  spec: '1261 × 192 mm · 7 mm thick' },
  { name: 'Authentic Oak Light Grey', category: 'Laminate Flooring',     href: '/products/laminate-timber-flooring/authentic-oak-light-grey',                 image: '/assets/products/authentic-oak-light-grey.jpg',         spec: '1261 × 192 mm · 7 mm thick' },
];

export default function ProductsCarousel() {
  const outerRef = useRef<HTMLDivElement>(null);

  function scroll(dir: number) {
    const el = outerRef.current;
    if (!el) return;
    const slide = el.querySelector('.pc-slide') as HTMLElement | null;
    if (!slide) return;
    const step = slide.offsetWidth + 20;
    el.scrollBy({ left: dir * step, behavior: 'smooth' });
  }

  return (
    <section className="section on-cream">
      <div className="wrap">
        <div className="section-head">
          <div className="sh-left">
            <span className="eyebrow">What we lay</span>
            <h2 className="h2 mt-s">Nine floors worth falling for.</h2>
          </div>
          <Link className="btn btn-ghost" href="/products">All products <span className="arr">→</span></Link>
        </div>
      </div>

      <div className="pc-wrap">
        <div ref={outerRef} className="pc-outer">
          <div className="pc-track">
            {products.map((p, i) => (
              <Link key={p.name} className="pc-slide" href={p.href}>
                <div className="pc-img-wrap">
                  <Image src={p.image} alt={p.name} fill className="object-cover" priority={i < 3} />
                  <div className="pc-cat-badge">{p.category}</div>
                </div>
                <div className="pc-body">
                  <h3>{p.name}</h3>
                  <span className="pc-btn">Read more</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
        <button className="pc-arr pc-arr-l" onClick={() => scroll(-1)} aria-label="Previous">&#8249;</button>
        <button className="pc-arr pc-arr-r" onClick={() => scroll(1)} aria-label="Next">&#8250;</button>
      </div>
    </section>
  );
}
