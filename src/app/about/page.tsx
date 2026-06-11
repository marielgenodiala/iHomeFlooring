import Link from 'next/link';
import Image from 'next/image';

export const metadata = {
  title: 'About Us — iHome Flooring Sydney',
  description: 'Family-run Sydney flooring specialists with 20+ years of experience. Learn about our story, values and team.',
};

export default function About() {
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
          <div className="page-hero-grid">
            <div>
              <span className="eyebrow">Our story</span>
              <h1 className="mt-s">Built on craft,<br />driven by&nbsp;people.</h1>
              <p className="lead mt-s">For over two decades, iHome Flooring has transformed Sydney homes with floors that are beautiful, durable and worth every cent. We&apos;re a family business, and we act like it.</p>
            </div>
            <div className="reveal">
              <div style={{ width: '100%', height: '380px', borderRadius: '6px', overflow: 'hidden', position: 'relative', background: 'var(--cream)' }}>
                <Image src="/assets/design/about-image3.jpg" alt="iHome Flooring showroom" fill className="object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="section">
        <div className="wrap">
          <div className="prose-2">
            <div className="p-sticky reveal">
              <span className="eyebrow">How it started</span>
              <h2 className="h2 mt-s">Twenty years of getting it right.</h2>
              <div className="mt-l"><Link className="link-arrow" href="/contact">Come visit us →</Link></div>
            </div>
            <div className="reveal">
              <p>iHome Flooring began in 2004 from a single passion: a belief that great floors don&apos;t just look good — they change the way a home feels. What started as a small supply-and-install operation in Sydney&apos;s North Shore has grown into one of the city&apos;s most trusted flooring businesses, with two showrooms and a team of expert craftsmen who care deeply about every project they touch.</p>
              <p className="muted">We&apos;ve always done things differently. Where others subcontract installation, we keep everything in-house. Where others push product, we guide — spending as much time as needed to understand your space, your lifestyle and your budget before recommending a single board. That hands-on, honest approach has earned us thousands of happy clients and a reputation we&apos;re genuinely proud of.</p>
              <p className="muted">Today, iHome supplies and installs Timber, Hybrid, Laminate and Bamboo flooring across Sydney&apos;s North Shore and Inner West — from first measure to final polish, with a workmanship guarantee on every job.</p>
              <div className="about-stats mt-l">
                <div className="stat"><div className="n">20<span className="u">+</span></div><div className="l">Years in business</div></div>
                <div className="stat"><div className="n">2,400<span className="u">+</span></div><div className="l">Projects completed</div></div>
                <div className="stat"><div className="n">2</div><div className="l">Sydney showrooms</div></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MISSION / VALUES */}
      <section className="section on-cream">
        <div className="wrap">
          <div className="section-head">
            <div className="sh-left">
              <span className="eyebrow">What we stand for</span>
              <h2 className="h2 mt-s">Values that guide every project.</h2>
            </div>
          </div>
          <div className="mission-grid reveal">
            <div className="mission-card c1">
              <h3>Our Mission</h3>
              <p>To deliver floors Sydney homeowners love — with expert guidance, honest pricing and craftsman-level installation, every time.</p>
            </div>
            <div className="mission-card c2">
              <h3>Our Vision</h3>
              <p>To be Sydney&apos;s most trusted flooring partner — known for quality, sustainability and the genuine care we bring to every home.</p>
            </div>
            <div className="mission-card c3">
              <h3>Our Promise</h3>
              <p>One team. No subcontractors. A workmanship guarantee on every floor we lay, and advice you can actually trust.</p>
            </div>
          </div>
        </div>
      </section>

      {/* STATS BAND */}
      <div className="stats-band">
        <div className="wrap">
          <div className="stat reveal"><div className="n">2004</div><div className="l">Year established</div></div>
          <div className="stat reveal"><div className="n">2,400+</div><div className="l">Floors installed</div></div>
          <div className="stat reveal"><div className="n">4.9★</div><div className="l">Google rating</div></div>
          <div className="stat reveal"><div className="n">25yr</div><div className="l">Max product warranty</div></div>
        </div>
      </div>

      {/* WHAT MAKES US DIFFERENT */}
      <section className="section">
        <div className="wrap">
          <div className="section-head">
            <div className="sh-left">
              <span className="eyebrow">Why iHome</span>
              <h2 className="h2 mt-s">What makes us different.</h2>
            </div>
          </div>
          <div className="feat-grid">
            <div className="feat-card reveal">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/></svg>
              </div>
              <h3>In-house craftsmen</h3>
              <p>No subcontractors, ever. Our own trained team handles every install — which means consistent quality and direct accountability on every job.</p>
            </div>
            <div className="feat-card reveal">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>
              </div>
              <h3>Free in-home measure</h3>
              <p>We come to you. Our specialists measure your space, assess the subfloor and recommend the right product — with no cost and no pressure.</p>
            </div>
            <div className="feat-card reveal">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              </div>
              <h3>Workmanship guarantee</h3>
              <p>Every floor we install carries our own workmanship warranty alongside the manufacturer&apos;s, so your investment is protected for the long term.</p>
            </div>
            <div className="feat-card reveal">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"/><polyline points="12,6 12,12 16,14"/></svg>
              </div>
              <h3>On time, every time</h3>
              <p>We respect your home and your schedule. Clear timelines, tidy worksites and a consistent record of finishing on the day we promised.</p>
            </div>
            <div className="feat-card reveal">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>
              </div>
              <h3>Transparent pricing</h3>
              <p>Detailed written quotes with no hidden extras. If something changes on-site, we tell you before we act — not after.</p>
            </div>
            <div className="feat-card reveal">
              <div className="fic">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"/><path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
              </div>
              <h3>Eco-conscious range</h3>
              <p>From FSC-certified timber to our sustainable bamboo collection, we offer options that are as kind to the planet as they are to your home.</p>
            </div>
          </div>
        </div>
      </section>

      {/* SHOWROOMS */}
      <section className="section on-cream">
        <div className="wrap">
          <div className="split reveal">
            <div className="split-media" style={{ height: 'min(56vh, 520px)' }}>
              <Image src="/assets/design/img-13.jpg" alt="iHome Flooring showroom interior" fill className="object-cover" />
            </div>
            <div>
              <span className="eyebrow">Come see us</span>
              <h2 className="h2 mt-s">Two showrooms, one team.</h2>
              <p className="lead mt-s" style={{ marginBottom: '20px' }}>Touch and feel hundreds of floor samples in person. Our consultants are here to help — no appointment needed.</p>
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
            <p style={{ margin: 0, maxWidth: '40ch', fontWeight: 500 }}>Book a free in-home measure and quote — we&apos;ll come to you, assess your space and give you honest advice with no pressure.</p>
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
