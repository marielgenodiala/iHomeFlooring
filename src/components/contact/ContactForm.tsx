'use client';

import { useState } from 'react';

const icStyle: React.CSSProperties = {
  width: '42px', height: '42px', flex: 'none', borderRadius: '50%',
  background: 'rgba(255,255,255,.07)', display: 'grid', placeItems: 'center',
  color: 'var(--gold)',
};

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="section" id="enquiry">
      <div className="wrap">
        <div className="contact-grid">

          {/* LEFT: Form */}
          <div className="reveal in">
            <span className="eyebrow">Book a free measure</span>
            <h2 className="h2 mt-s" style={{ fontSize: 'clamp(1.8rem,3vw,2.5rem)', marginBottom: '28px' }}>
              Send us a message.
            </h2>

            {!submitted ? (
              <form onSubmit={handleSubmit}>
                {/* Name row */}
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="fname">First name</label>
                    <input id="fname" type="text" placeholder="Sarah" required />
                  </div>
                  <div className="form-field">
                    <label htmlFor="lname">Last name</label>
                    <input id="lname" type="text" placeholder="Mitchell" required />
                  </div>
                </div>

                {/* Email + Phone row */}
                <div className="form-row">
                  <div className="form-field">
                    <label htmlFor="email">Email address</label>
                    <input id="email" type="email" placeholder="sarah@email.com" required />
                  </div>
                  <div className="form-field">
                    <label htmlFor="phone">Phone number</label>
                    <input id="phone" type="tel" placeholder="04xx xxx xxx" />
                  </div>
                </div>

                {/* Message */}
                <div className="form-field">
                  <label htmlFor="message">Message</label>
                  <textarea
                    id="message"
                    placeholder="Tell us about your project, timeline, or any questions you have…"
                  />
                </div>

                <button className="btn btn-primary" type="submit" style={{ width: '100%', justifyContent: 'center' }}>
                  Send enquiry <span className="arr">→</span>
                </button>
                <p className="form-note">
                  We&apos;ll respond within one business day. For urgent enquiries call{' '}
                  <a href="tel:0297896686" style={{ color: 'var(--wood)', fontWeight: 600 }}>02 9789 6686</a>.
                </p>
              </form>
            ) : (
              <div className="form-success-band">
                <b>Thanks — message received! ✓</b><br />
                Henry or a team member will be in touch within one business day to arrange your free measure.
              </div>
            )}
          </div>

          {/* RIGHT: What happens next? */}
          <div className="reveal in">
            <div className="contact-aside">
              <h3 style={{ marginBottom: '6px' }}>What happens next?</h3>
              <p style={{ color: 'color-mix(in srgb,var(--cream) 70%,transparent)', fontSize: '0.95rem', marginBottom: '6px' }}>
                Send your enquiry and we&apos;ll take it from here.
              </p>

              <div className="ci-row">
                <div style={icStyle}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="19" height="19">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.9.34 1.85.57 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <b>We call you back</b>
                  <span>Within one business day to discuss your project and answer questions.</span>
                </div>
              </div>

              <div className="ci-row">
                <div style={icStyle}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="19" height="19">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                    <polyline points="9,22 9,12 15,12 15,22" />
                  </svg>
                </div>
                <div>
                  <b>Free in-home measure</b>
                  <span>We come to you, measure precisely and assess the subfloor at no charge.</span>
                </div>
              </div>

              <div className="ci-row">
                <div style={icStyle}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="19" height="19">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14,2 14,8 20,8" />
                  </svg>
                </div>
                <div>
                  <b>Written quote</b>
                  <span>Detailed, fixed-price quote — supply and installation, no hidden extras.</span>
                </div>
              </div>

              <div className="ci-row" style={{ borderBottom: 'none' }}>
                <div style={icStyle}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="19" height="19">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                </div>
                <div>
                  <b>We lay your floor</b>
                  <span>Our own craftsmen handle everything — and we don&apos;t leave until you&apos;re happy.</span>
                </div>
              </div>

              <div style={{ marginTop: '24px', padding: '18px', background: 'rgba(255,255,255,.06)', borderRadius: '8px' }}>
                <b style={{ color: 'var(--gold)', fontFamily: 'var(--display)' }}>Direct contact</b>
                <div style={{ marginTop: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <a href="tel:0297896686" style={{ color: 'var(--cream)', fontSize: '1rem', fontWeight: 600, fontFamily: 'var(--display)' }}>
                    02 9789 6686
                  </a>
                  <a href="mailto:henry@ihomeflooring.com.au" style={{ color: 'color-mix(in srgb,var(--cream) 70%,transparent)', fontSize: '0.92rem' }}>
                    henry@ihomeflooring.com.au
                  </a>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
