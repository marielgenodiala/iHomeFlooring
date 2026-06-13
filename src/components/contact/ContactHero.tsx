import Link from 'next/link';

const icStyle: React.CSSProperties = {
  width: '42px', height: '42px', flex: 'none', borderRadius: '50%',
  display: 'grid', placeItems: 'center', color: 'var(--gold)',
};

export default function ContactHero() {
  return (
    <section className="page-hero">
      <div className="wrap">
        <div className="breadcrumb">
          <Link href="/">Home</Link>
          <span className="sep">→</span>
          <span>Contact Us</span>
        </div>
        <div className="page-hero-grid">

          {/* LEFT: text */}
          <div>
            <span className="eyebrow">Get in touch</span>
            <h1 className="mt-s">Let&apos;s talk about<br />your floor.</h1>
            <p className="lead mt-s">
              Book a free in-home measure, ask a question or drop into one of our showrooms. We&apos;re here to
              help — no pressure, just honest advice.
            </p>
            <div className="chips mt-m">
              <span className="chip"><span className="dot" />Free in-home measure</span>
              <span className="chip"><span className="dot" />2 Sydney showrooms</span>
              <span className="chip"><span className="dot" />Same-day call-back</span>
            </div>
          </div>

          {/* RIGHT: contact cards */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {/* Call us */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '20px', background: 'var(--cream)', borderRadius: '10px', border: '1px solid var(--line)' }}>
              <div style={{ ...icStyle, background: 'var(--gold-wash)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="19" height="19">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
              </div>
              <div>
                <b style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1rem', display: 'block', marginBottom: '2px', color: 'var(--ink)' }}>Call us</b>
                <a href="tel:0297896686" style={{ color: 'var(--wood)', fontWeight: 600, fontSize: '1.1rem' }}>02 9789 6686</a>
              </div>
            </div>

            {/* Email us */}
            <div style={{ display: 'flex', gap: '16px', alignItems: 'flex-start', padding: '20px', background: 'var(--cream)', borderRadius: '10px', border: '1px solid var(--line)' }}>
              <div style={{ ...icStyle, background: 'var(--gold-wash)' }}>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="19" height="19">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <div>
                <b style={{ fontFamily: 'var(--display)', fontWeight: 600, fontSize: '1rem', display: 'block', marginBottom: '2px', color: 'var(--ink)' }}>Email us</b>
                <a href="mailto:henry@ihomeflooring.com.au" style={{ color: 'var(--wood)', fontWeight: 500, fontSize: '0.96rem' }}>
                  henry@ihomeflooring.com.au
                </a>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
