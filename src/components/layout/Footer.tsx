import Link from 'next/link';
import Image from 'next/image';

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap">
        <div className="f-top">
          {/* Brand */}
          <div className="f-brand f-col">
            <Link className="brand" href="/">
              <Image
                src="/assets/single-logo.png"
                alt="iHome Flooring"
                width={160}
                height={48}
                style={{ height: '44px', width: 'auto' }}
              />
            </Link>
            <p>Premium timber, hybrid, laminate and bamboo flooring — supplied and expertly installed across Sydney.</p>

            <div className="f-social">
              <a href="#" aria-label="Facebook">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M22 12a10 10 0 1 0-11.6 9.9v-7H7.9V12h2.5V9.8c0-2.5 1.5-3.9 3.8-3.9 1.1 0 2.2.2 2.2.2v2.5h-1.2c-1.2 0-1.6.8-1.6 1.6V12h2.7l-.4 2.9h-2.3v7A10 10 0 0 0 22 12z"/></svg>
              </a>
              <a href="#" aria-label="Instagram">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="2" y="2" width="20" height="20" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>
              </a>
              <a href="#" aria-label="X">
                <svg viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-7 8 8.2 12h-6.4l-5-7.3L6.3 22H3.2l7.5-8.6L2.8 2h6.5l4.6 6.7L18.9 2zm-1.1 18h1.7L7.3 3.8H5.5L17.8 20z"/></svg>
              </a>
            </div>
          </div>

          {/* Explore */}
          <div className="f-col">
            <h4>Explore</h4>
            <ul>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/about">About Us</Link></li>
              <li><Link href="/products">Products</Link></li>
              <li><Link href="/resources">Resources</Link></li>
              <li><Link href="/contact">Contact</Link></li>
            </ul>
          </div>

          {/* Products */}
          <div className="f-col">
            <h4>Products</h4>
            <ul>
              <li><Link href="/products/hybrid-timber-flooring">Hybrid Timber</Link></li>
              <li><Link href="/products/laminate-timber-flooring">Laminate Timber</Link></li>
              <li><Link href="/products/engineered-timber-flooring">Engineered Timber</Link></li>
            </ul>
          </div>

          {/* Visit & Call */}
          <div className="f-col">
            <h4>Visit &amp; Call</h4>
            <div className="f-contact">
              <div className="f-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.39 2 2 0 0 1 3.58 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.5a16 16 0 0 0 6 6l.92-.92a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/>
                </svg>
                <a href="tel:0297896686">02 9789 6686</a>
              </div>
              <div className="f-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/>
                </svg>
                <a href="mailto:henry@ihomeflooring.com.au">henry@ihomeflooring.com.au</a>
              </div>
              <div className="f-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Lane Cove Showroom</span>
              </div>
              <div className="f-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/>
                </svg>
                <span>Homebush West Showroom</span>
              </div>
              <div className="f-contact-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>
                </svg>
                <span>Mon–Fri 9–5 · Sat 9–4</span>
              </div>
            </div>
          </div>
        </div>

        <div className="f-bottom">
          <span>© 2026 iHome Flooring. All rights reserved.</span>
          <div className="f-legal">
            <Link href="#">Privacy</Link>
            <Link href="#">Terms</Link>
            <Link href="#">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
