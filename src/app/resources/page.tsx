'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Resources() {
  const [subscribed, setSubscribed] = useState(false);
  return (
    <>
      <section className="section wrap">
        <span className="eyebrow">Guides & inspiration</span>
        <h1 className="font-display text-5xl font-bold mt-4">Everything you need to choose your floor.</h1>
        <p className="lead mt-6 max-w-3xl">
          Expert guides, care tips, style inspiration and lookbook photography — to help you make the best decision
          for your home.
        </p>
      </section>

      <section className="section wrap">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 p-8 rounded-none" style={{ background: 'var(--ink)', color: 'white' }}>
          <div>
            <span className="eyebrow text-gold mb-4 block">Featured guide</span>
            <h2 className="font-display text-3xl font-bold mb-4">Timber vs Hybrid: which floor is right for your home?</h2>
            <p className="text-cream mb-6">
              The most common question we answer. We break down the differences — cost, durability, appearance and
              suitability — so you can decide with confidence.
            </p>
            <Link href="#" className="btn btn-primary" style={{ background: 'var(--gold)', color: 'var(--ink)' }}>
              Read the guide →
            </Link>
          </div>
          <div className="relative h-64">
            <Image src="/assets/design/about-image3.jpg" alt="Featured article" fill className="object-cover" />
          </div>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="font-display text-3xl font-bold mb-8">Articles & guides</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { cat: 'Buying guide', title: 'How to choose the right flooring for each room', desc: 'Different rooms, different demands.' },
            { cat: 'Care & maintenance', title: 'How to clean and maintain your timber floor', desc: 'Keep it pristine for decades.' },
            { cat: 'Style inspiration', title: 'Herringbone flooring: a timeless pattern', desc: 'Why herringbone is having a renaissance.' },
            { cat: 'Installation', title: 'Subfloor preparation: why it matters', desc: 'A great floor starts below the surface.' },
            { cat: 'Buying guide', title: 'What does hybrid flooring actually cost in Sydney?', desc: 'A transparent breakdown of pricing.' },
            { cat: 'Care & maintenance', title: 'When to sand — and when to replace', desc: 'Most timber floors can be sanded multiple times.' },
          ].map((article, idx) => (
            <Link href="#" key={idx} className="group">
              <div className="relative h-48 rounded-none overflow-hidden mb-4 bg-cream">
                <Image
                  src={`/assets/design/img-${1 + (idx % 9)}.jpg`}
                  alt={article.title}
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>
              <div className="text-xs font-bold uppercase text-gold tracking-wider mb-2">{article.cat}</div>
              <h3 className="font-display text-lg font-bold mb-2 group-hover:text-gold transition">{article.title}</h3>
              <p className="text-sm text-muted">{article.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="section on-cream">
        <div className="wrap">
          <span className="eyebrow">Project lookbook</span>
          <h2 className="font-display text-3xl font-bold mt-4 mb-12">Floors we're proud of.</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[1, 2, 3, 4, 5, 6, 7, 8].map((idx) => (
              <div key={idx} className="relative h-48 rounded-none overflow-hidden group bg-cream">
                <Image
                  src={`/assets/design/img-${9 + idx}.jpg`}
                  alt={`Project ${idx}`}
                  fill
                  className="object-cover group-hover:scale-105 transition"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ background: 'var(--gold)', color: 'var(--ink)' }}>
        <div className="wrap">
          <h2 className="font-display text-3xl font-bold mb-4">Get flooring tips in your inbox.</h2>
          <p className="mb-8 max-w-xs">New guides, care tips, before/after project photos and seasonal advice — a few times a year, no spam.</p>
          {!subscribed ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSubscribed(true);
              }}
              className="flex gap-4 max-w-sm"
            >
              <input type="email" placeholder="Your email address" required className="flex-1 px-4 py-3 rounded-none border-none" />
              <button type="submit" className="btn btn-primary" style={{ background: 'var(--ink)', color: 'white' }}>
                Subscribe →
              </button>
            </form>
          ) : (
            <p className="text-ink font-bold">Thanks! You're on the list. 🎉</p>
          )}
          <p className="text-xs mt-4 opacity-65">No spam. Unsubscribe any time.</p>
        </div>
      </section>

      <section className="section wrap">
        <h2 className="font-display text-3xl font-bold mb-6">Ready to go from inspiration to installation?</h2>
        <p className="text-muted max-w-xs mb-8">
          Book a free in-home measure and our team will bring the samples to you — no showroom trip required.
        </p>
        <div className="flex gap-4 flex-wrap">
          <Link href="/contact" className="btn btn-primary" style={{ background: 'var(--gold)', color: 'var(--ink)' }}>
            Book free measure →
          </Link>
          <Link href="/products" className="btn btn-ghost">
            Explore products
          </Link>
        </div>
      </section>
    </>
  );
}
