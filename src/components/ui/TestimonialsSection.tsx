'use client';

import { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';

const testimonials = [
  {
    quote: "Henry's team installed engineered oak through our whole ground floor. The finish is flawless and they were spotless and on time every day. Couldn't recommend them more.",
    name: 'Sarah M.',
    image: '/assets/design/img-9.jpg',
  },
  {
    quote: "From the showroom visit to the final clean-up, the service was first class. The hybrid flooring looks amazing and has survived the kids and the dog beautifully.",
    name: 'David T.',
    image: '/assets/design/img-1.jpg',
  },
  {
    quote: "Great honest advice that actually saved us money, and the installation team were true craftsmen. Our floors completely transformed the house. Thank you iHome!",
    name: 'Priya L.',
    image: '/assets/design/img-10.jpg',
  },
  {
    quote: "We used iHome for the entire upstairs renovation — three bedrooms and a hallway. Faultless from start to finish. The laminate looks as good as solid timber at half the price.",
    name: 'James W.',
    image: '/assets/design/img-15.jpg',
  },
];

const N = testimonials.length;

export default function TestimonialsSection() {
  const [idx, setIdx]         = useState(0);
  const [version, setVersion] = useState(0);
  const idxRef                = useRef(0);
  idxRef.current              = idx;

  useEffect(() => {
    const t = setInterval(() => setIdx(i => (i + 1) % N), 5000);
    return () => clearInterval(t);
  }, [version]);

  function navigate(dir: number) {
    setIdx(i => (i + dir + N) % N);
    setVersion(v => v + 1);
  }

  function goTo(i: number) {
    if (i === idxRef.current) return;
    setIdx(i);
    setVersion(v => v + 1);
  }

  const t = testimonials[idx];

  return (
    <section className="section on-cream">
      <div className="wrap">
        <div className="section-head">
          <div className="sh-left">
            <span className="eyebrow">Kind words</span>
            <h2 className="h2 mt-s">Loved by Sydney homeowners.</h2>
          </div>
          <div className="stat">
            <div className="n">4.9<span className="u">★</span></div>
            <div className="l">From 180+ reviews</div>
          </div>
        </div>

        <div className="tm-row">
          <button className="tm-arrow" onClick={() => navigate(-1)} aria-label="Previous">&#8249;</button>

          <div className="tm-card">
            {/* Left text panel — key forces CSS @keyframes fade-in on text only */}
            <div className="tm-card-left">
              <div key={idx} className="tm-text-fade">
                <div className="tm-stars">★★★★★</div>
                <blockquote className="tm-quote">&ldquo;{t.quote}&rdquo;</blockquote>
                <p className="tm-who">&mdash; {t.name}</p>
              </div>
            </div>

            {/* Right image panel — ALL images stay in DOM, only opacity transitions */}
            <div className="tm-card-img">
              {testimonials.map((item, i) => (
                <div
                  key={item.image}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    opacity: i === idx ? 1 : 0,
                    transition: 'opacity 0.55s ease',
                    zIndex: i === idx ? 1 : 0,
                  }}
                >
                  <Image src={item.image} alt={item.name} fill className="object-cover" />
                </div>
              ))}
              {/* Dots above image layers */}
              <div className="tm-img-dots">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    className={`tm-dot${i === idx ? ' on' : ''}`}
                    onClick={() => goTo(i)}
                    aria-label={`Go to testimonial ${i + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          <button className="tm-arrow" onClick={() => navigate(1)} aria-label="Next">&#8250;</button>
        </div>

        <div className="tm-cta">
          <p>Browse our flooring options to find a style you love. With multiple ranges and over 50 products, we&apos;re sure to have a floor for you.</p>
          <Link href="/products" className="btn btn-primary">Shop all products <span className="arr">→</span></Link>
        </div>
      </div>
    </section>
  );
}
