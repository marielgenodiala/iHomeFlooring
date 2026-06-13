'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const articles = [
  { cat: 'guide',   catLabel: 'Buying guide',        title: 'How to choose the right flooring for each room',          desc: "Different rooms have different demands. Here's our room-by-room guide to picking the right floor.",    img: '/assets/design/img-10.jpg' },
  { cat: 'care',    catLabel: 'Care & maintenance',   title: 'How to clean and maintain your timber floor',              desc: 'Keep your timber floor looking pristine for decades with these simple care habits.',                img: '/assets/design/img-14.jpg' },
  { cat: 'style',   catLabel: 'Style inspiration',    title: 'Herringbone flooring: a timeless pattern for modern homes', desc: "Why herringbone is having a renaissance — and how to use it well in your interior.",                 img: '/assets/design/img-15.jpg' },
  { cat: 'install', catLabel: 'Installation',         title: 'Subfloor preparation: why it matters more than the floor itself', desc: "A great floor starts below the surface. Here's what our team checks before laying a single board.", img: '/assets/design/img-13.jpg' },
  { cat: 'guide',   catLabel: 'Buying guide',         title: 'What does hybrid flooring actually cost in Sydney?',       desc: 'A transparent breakdown of supply, installation and preparation costs — and what affects pricing.',    img: '/assets/design/img-23.jpg' },
  { cat: 'care',    catLabel: 'Care & maintenance',   title: 'When to sand — and when to replace — your timber floor',   desc: "Most timber floors can be sanded multiple times. Here's how to tell when it's time.",                img: '/assets/design/img-1.jpg' },
];

const filters = [
  { key: 'all',     label: 'All' },
  { key: 'guide',   label: 'Buying guides' },
  { key: 'care',    label: 'Care & maintenance' },
  { key: 'install', label: 'Installation' },
  { key: 'style',   label: 'Style inspiration' },
];

export default function ArticlesSection() {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? articles : articles.filter(a => a.cat === active);

  return (
    <section className="section">
      <div className="wrap">

        {/* Featured article */}
        <div className="featured-article reveal in">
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
          {/* Explicit position:relative + height so Next.js fill Image is always constrained */}
          <div style={{ position: 'relative', width: '100%', height: '320px', overflow: 'hidden', borderRadius: '6px' }}>
            <Image
              src="/assets/design/img-9.jpg"
              alt="Timber vs Hybrid flooring guide"
              fill
              sizes="(max-width:780px) 100vw, 40vw"
              className="object-cover"
            />
          </div>
        </div>

        {/* Filter tabs */}
        <div className="filter-tabs">
          {filters.map(f => (
            <button
              key={f.key}
              className={active === f.key ? 'on' : ''}
              onClick={() => setActive(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Articles grid */}
        <div className="art-grid">
          {visible.map((article, idx) => (
            <Link key={idx} className="art-card reveal in" href="#">
              {/* Inline styles ensure containment regardless of CSS class loading */}
              <div style={{ position: 'relative', width: '100%', height: '200px', overflow: 'hidden' }}>
                <Image
                  src={article.img}
                  alt={article.title}
                  fill
                  sizes="(max-width:560px) 100vw, (max-width:900px) 50vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="ac-body">
                <div className="ac-cat">{article.catLabel}</div>
                <h3>{article.title}</h3>
                <p>{article.desc}</p>
                <span className="ac-link">Read more <span>→</span></span>
              </div>
            </Link>
          ))}
        </div>

      </div>
    </section>
  );
}
