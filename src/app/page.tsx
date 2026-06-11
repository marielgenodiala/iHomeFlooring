import Link from 'next/link';
import Image from 'next/image';
import TestimonialsSection from '@/components/ui/TestimonialsSection';
import ProductsCarousel from '@/components/ui/ProductsCarousel';
import GalleryModal from '@/components/ui/GalleryModal';

export default function Home() {
  return (
    <>
      {/* HERO — full-viewport parallax */}
      <section className="hero-full">
        <div className="h2-content wrap">
          <span className="eyebrow">No.1 QuickStep Dealer · Sydney · Est. 2004</span>
          <h1 className="h-display">Premium Timber<br />Flooring Specialist.</h1>

          {/* Stats row */}
          <div className="hero-stats">
            <div className="hero-stat">
              <div className="hero-stat-n">20<span>+</span></div>
              <div className="hero-stat-l">Years experience</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-n">2,400<span>+</span></div>
              <div className="hero-stat-l">Floors installed</div>
            </div>
            <div className="hero-stat">
              <div className="hero-stat-n">2</div>
              <div className="hero-stat-l">Sydney showrooms</div>
            </div>
          </div>

          {/* <p className="lead">From first measure to final board, our in-house craftsmen deliver floors built to last a lifetime.</p> */}
          <div className="hero-btns">
            <Link className="btn btn-gold" href="/contact">Book a free measure <span className="arr">→</span></Link>
            <Link className="btn btn-outline-light" href="/products">Explore products</Link>
          </div>
        </div>

        {/* Scroll-down cue */}
        <div className="hero-scroll-cue">
          <span>Scroll</span>
          <svg stroke="currentColor" fill="currentColor" strokeWidth="0" viewBox="0 0 16 16"
            style={{ width: '28px', height: '28px' }}
            xmlns="http://www.w3.org/2000/svg">
            <path fillRule="evenodd" d="M1.646 6.646a.5.5 0 0 1 .708 0L8 12.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
            <path fillRule="evenodd" d="M1.646 2.646a.5.5 0 0 1 .708 0L8 8.293l5.646-5.647a.5.5 0 0 1 .708.708l-6 6a.5.5 0 0 1-.708 0l-6-6a.5.5 0 0 1 0-.708"/>
          </svg>
        </div>
      </section>

      {/* TRUST BAND */}
      <div className="trust">
        <div className="wrap">
          <span className="tlabel">Trusted across Sydney&apos;s North Shore &amp; Inner West</span>
          <div className="tsubs">
            <span>Chatswood</span><span>Mosman</span><span>Lane Cove</span><span>Artarmon</span><span>North Sydney</span><span>Gladesville</span><span>Roseville</span><span>Lindfield</span><span>Killara</span><span>Neutral Bay</span><span>North Ryde</span><span>Willoughby</span><span>Strathfield</span><span>Lidcombe</span><span>Burwood</span><span>Ashfield</span><span>Pymble</span><span>Balmain</span>
          </div>
        </div>
      </div>

      {/* ABOUT */}
      <section className="section">
        <div className="wrap">
          <div className="about-grid">
            <div className="about-media reveal in">
              <div className="am-img">
                <Image src="/assets/design/about-image3.jpg" alt="iHome craftsmen at work" fill className="object-cover" />
              </div>
              <div className="float">
                <div className="stat"><div className="n">2,400<span className="u">+</span></div><div className="l">Floors laid<br />since 2004</div></div>
              </div>
            </div>
            <div className="reveal in">
              <span className="eyebrow">Who we are</span>
              <h2 className="mt-s">Sydney&apos;s trusted timber flooring specialist, since 2004.</h2>
              <p className="lead mt-s">iHome Flooring specialises in a full range of premium options — hardwood, engineered timber, hybrid, laminate and bamboo — designed to match every aesthetic, lifestyle and budget.</p>
              <p className="muted">From subfloor prep to the final coat, every project is handled in-house — no subcontractors, no shortcuts. Visit our Lane Cove or Homebush West showroom and let our experienced consultants guide you from first sample to finished floor, with a workmanship guarantee on every job.</p>
              <div className="about-stats">
                <div className="stat"><div className="n">100<span className="u">%</span></div><div className="l">In-house installers</div></div>
                <div className="stat"><div className="n">25<span className="u">yr</span></div><div className="l">Product warranties</div></div>
              </div>
              <div className="mt-l"><Link className="link-arrow" href="/about">Read our story →</Link></div>
            </div>
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <ProductsCarousel />

      {/* SERVICES */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="sh-left">
              <span className="eyebrow">How we help</span>
              <h2 className="h2 mt-s">Expert flooring services — supply, install, sand &amp; polish.</h2>
            </div>
            {/* <p className="muted" style={{ maxWidth: '34ch', margin: 0 }}>Experience and knowledge across all aspects of timber flooring — coatings, installation, sanding, polishing and supply. One trusted team, start to finish.</p> */}
          </div>
          <div className="serv-grid">
            <div className="serv-item reveal in"><div className="sn">01</div><div><h3>Free in-home measure</h3><p>We come to you across Sydney&apos;s North Shore and Inner West — measuring precisely and recommending the right floor for your space, light and lifestyle.</p></div></div>
            <div className="serv-item reveal in"><div className="sn">02</div><div><h3>Supply &amp; sourcing</h3><p>Premium boards from QuickStep and other leading brands — engineered, hybrid, laminate and bamboo — available in plank, herringbone and chevron patterns.</p></div></div>
            <div className="serv-item reveal in"><div className="sn">03</div><div><h3>Expert installation</h3><p>Our in-house craftsmen handle everything from subfloor prep to final laying and finishing — for both residential and commercial spaces.</p></div></div>
            <div className="serv-item reveal in"><div className="sn">04</div><div><h3>Sanding &amp; polishing</h3><p>Bring tired timber floors back to life with professional sanding, recoating and polishing — restoring warmth and beauty to existing floors.</p></div></div>
            <div className="serv-item reveal in"><div className="sn">05</div><div><h3>Staircases &amp; detail</h3><p>Stair treads, trims, scotia and transitions finished to match your floor — because the details are what set a great job apart.</p></div></div>
            <div className="serv-item reveal in"><div className="sn">06</div><div><h3>Aftercare &amp; warranty</h3><p>Full care guidance plus manufacturer warranties (up to 25 years on selected ranges) and our own workmanship guarantee for lasting peace of mind.</p></div></div>
          </div>
        </div>
      </section>

      {/* STATEMENT */}
      <section className="section on-dark statement">
        <div className="wrap reveal in">
          <span className="eyebrow no-rule" style={{ display: 'block', marginBottom: '28px' }}>Our promise</span>
          <p className="big">We believe the right floor transforms a space — combining beauty, performance and lasting quality. That&apos;s the standard we&apos;ve held for over two decades, and the promise we make with <em>every</em> install.</p>
          <div className="sig">
            <b>Henry &amp; the iHome team</b>
            <span>Founder · iHome Flooring · Sydney</span>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="sh-left">
              <span className="eyebrow">Recent work</span>
              <h2 className="h2 mt-s">A few floors we&apos;re proud of.</h2>
            </div>
            <Link className="btn btn-ghost" href="/resources">View the lookbook <span className="arr">→</span></Link>
          </div>
          <GalleryModal />
        </div>
      </section>

      {/* REVIEWS */}
      <TestimonialsSection />

      {/* CTA */}
      <section className="cta-band">
        <div className="wrap">
          <h2>Ready to transform your space with beautiful floors?</h2>
          <div className="cta-r">
            <p style={{ margin: 0, maxWidth: '40ch', fontWeight: 500 }}>Visit our Lane Cove or Homebush West showroom, or book a free in-home measure. Honest advice, expert installation — from Sydney&apos;s trusted flooring specialist since 2004.</p>
            <div style={{ display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Link className="btn btn-primary" href="/contact">Book free measure <span className="arr">→</span></Link>
              <a className="btn btn-ghost" href="tel:0297896686" style={{ borderColor: 'rgba(26,22,19,.3)' }}>02 9789 6686</a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
