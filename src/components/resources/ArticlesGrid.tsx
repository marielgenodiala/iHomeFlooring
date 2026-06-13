'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

const articles = [
  {
    cat: 'guide',
    catLabel: 'Buying guide',
    title: 'How to choose the right flooring for each room',
    desc: "Different rooms have different demands. Here's our room-by-room guide to picking the right floor.",
    img: '/assets/design/img-10.jpg',
  },
  {
    cat: 'care',
    catLabel: 'Care & maintenance',
    title: 'How to clean and maintain your timber floor',
    desc: 'Keep your timber floor looking pristine for decades with these simple care habits.',
    img: '/assets/design/img-14.jpg',
  },
  {
    cat: 'style',
    catLabel: 'Style inspiration',
    title: 'Herringbone flooring: a timeless pattern for modern homes',
    desc: "Why herringbone is having a renaissance — and how to use it well in your interior.",
    img: '/assets/design/img-15.jpg',
  },
  {
    cat: 'install',
    catLabel: 'Installation',
    title: 'Subfloor preparation: why it matters more than the floor itself',
    desc: "A great floor starts below the surface. Here's what our team checks before laying a single board.",
    img: '/assets/design/img-13.jpg',
  },
  {
    cat: 'guide',
    catLabel: 'Buying guide',
    title: 'What does hybrid flooring actually cost in Sydney?',
    desc: 'A transparent breakdown of supply, installation and preparation costs — and what affects pricing.',
    img: '/assets/design/img-23.jpg',
  },
  {
    cat: 'care',
    catLabel: 'Care & maintenance',
    title: 'When to sand — and when to replace — your timber floor',
    desc: "Most timber floors can be sanded multiple times. Here's how to tell when it's time.",
    img: '/assets/design/img-1.jpg',
  },
];

const filters = [
  { key: 'all', label: 'All' },
  { key: 'guide', label: 'Buying guides' },
  { key: 'care', label: 'Care & maintenance' },
  { key: 'install', label: 'Installation' },
  { key: 'style', label: 'Style inspiration' },
];

export default function ArticlesGrid() {
  const [active, setActive] = useState('all');
  const visible = active === 'all' ? articles : articles.filter(a => a.cat === active);

  return (
    <section className="section">
      <div className="wrap">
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
        <div className="art-grid">
          {visible.map((article, idx) => (
            <Link key={idx} className="art-card reveal" href="#">
              <div className="art-card-img">
                <Image src={article.img} alt={article.title} fill className="object-cover" />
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
