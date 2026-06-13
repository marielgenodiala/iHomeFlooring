'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

const productCategories = [
  { label: 'Hybrid Timber Flooring',    href: '/products/hybrid-timber-flooring' },
  { label: 'Laminate Timber Flooring',  href: '/products/laminate-timber-flooring' },
  { label: 'Engineered Timber',         href: '/products/engineered-timber-flooring' },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled]       = useState(pathname !== '/');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [productsOpen, setProductsOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      if (pathname === '/') {
        setScrolled(window.scrollY > 60);
      } else {
        setScrolled(true);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [pathname]);

  useEffect(() => {
    setSidebarOpen(false);
    setProductsOpen(false);
  }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = sidebarOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [sidebarOpen]);

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href));

  const isProductsActive = pathname.startsWith('/products');

  return (
    <header className={`nav ${scrolled ? 'nav-scrolled' : 'nav-transparent'}`}>

      {/* ── TOP ROW: search | logo | actions ── */}
      <div className="nav-top">

        <form className="nav-search" action="/search" method="get" role="search">
          <button type="submit" aria-label="Search" style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <input type="search" name="q" placeholder="Search products" aria-label="Search products" />
        </form>

        <Link href="/" className="nav-brand" aria-label="iHome Flooring home">
          <Image
            src="/assets/logo.png"
            alt="iHome Flooring"
            width={160}
            height={48}
            style={{ height: '42px', width: 'auto' }}
            priority
          />
        </Link>

        <div className="nav-actions">
          <button className="nav-icon-btn" aria-label="Cart">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <line x1="3" y1="6" x2="21" y2="6" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
          </button>
          <Link className="btn btn-gold" href="/contact" style={{ fontSize: '0.84rem', padding: '0.75em 1.3em' }}>
            Book a free measure
          </Link>
          <button
            className={`nav-toggle${sidebarOpen ? ' open' : ''}`}
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
            aria-expanded={sidebarOpen}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>

      {/* ── BOTTOM ROW: nav links ── */}
      <nav className="nav-bottom" aria-label="Main navigation">
        <Link href="/" className={isActive('/') ? 'active' : ''}>Home</Link>
        <Link href="/about" className={isActive('/about') ? 'active' : ''}>About</Link>

        <div className="nav-dropdown-wrap">
          <Link
            href="/products"
            className={isProductsActive ? 'active' : ''}
            style={{ display: 'flex', alignItems: 'center', gap: '5px' }}
          >
            Products
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" style={{ marginTop: '1px' }}>
              <path d="M1 3l4 4 4-4" stroke="currentColor" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
          <div className="nav-dropdown">
            <div className="nd-inner">
              <div className="nd-title">Flooring Ranges</div>
              <div className="nd-items">
                {productCategories.map((cat) => (
                  <Link key={cat.href} className="nd-item" href={cat.href}>{cat.label}</Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        <Link href="/resources" className={isActive('/resources') ? 'active' : ''}>Resources</Link>
        <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>
      </nav>

      {/* ── OVERLAY ── */}
      {sidebarOpen && (
        <div className="nav-overlay" onClick={() => setSidebarOpen(false)} aria-hidden="true" />
      )}

      {/* ── SIDEBAR DRAWER ── */}
      <div className={`nav-sidebar${sidebarOpen ? ' open' : ''}`} aria-hidden={!sidebarOpen}>

        <div className="ns-head">
          <Link href="/" className="ns-brand" onClick={() => setSidebarOpen(false)}>
            <Image src="/assets/logo.png" alt="iHome Flooring" width={120} height={36} style={{ height: '32px', width: 'auto' }} />
          </Link>
          <button className="ns-close" onClick={() => setSidebarOpen(false)} aria-label="Close menu">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M18 6 6 18M6 6l12 12" />
            </svg>
          </button>
        </div>

        <form className="ns-search" action="/search" method="get" role="search">
          <button type="submit" aria-label="Search" style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', display: 'flex', alignItems: 'center' }}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
          </button>
          <input type="search" name="q" placeholder="Search products" aria-label="Search products in sidebar" />
        </form>

        <nav className="ns-nav">
          <Link href="/" className={isActive('/') ? 'active' : ''}>Home</Link>
          <Link href="/about" className={isActive('/about') ? 'active' : ''}>About</Link>

          <button
            className="ns-products-btn"
            onClick={() => setProductsOpen(!productsOpen)}
            aria-expanded={productsOpen}
          >
            Products
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
              style={{ transition: 'transform .25s', transform: productsOpen ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              <path d="M4 6l4 4 4-4" />
            </svg>
          </button>

          {productsOpen && (
            <div className="ns-sub">
              {productCategories.map((cat) => (
                <Link key={cat.href} href={cat.href}>{cat.label}</Link>
              ))}
            </div>
          )}

          <Link href="/resources" className={isActive('/resources') ? 'active' : ''}>Resources</Link>
          <Link href="/contact" className={isActive('/contact') ? 'active' : ''}>Contact</Link>
        </nav>

        <div className="ns-cta">
          <Link href="/contact" className="btn btn-gold">
            Book a free measure <span className="arr">→</span>
          </Link>
        </div>

      </div>

    </header>
  );
}
