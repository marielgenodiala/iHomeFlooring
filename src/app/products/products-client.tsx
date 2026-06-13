'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useState, useMemo } from 'react';
import { categories, products, Product } from '@/lib/products';

const imageMap: Record<string, string> = {
  'aged-grey-oak': '/assets/products/aged-grey-oak.jpg',
  'aged-oak': '/assets/products/aged-oak.jpg',
  'almond-white': '/assets/products/almond-white.jpg',
  'acacia-laminate-flooring': '/assets/products/acacia-laminate-flooring.jpg',
  'authentic-oak-laminate-flooring': '/assets/products/authentic-oak-laminate-flooring.jpg',
  'authentic-oak-light-grey': '/assets/products/authentic-oak-light-grey.jpg',
  'acorn-brown': '/assets/products/acorn-brown.jpg',
  'antique-brown': '/assets/products/antique-brown.jpg',
  'antique-white': '/assets/products/antique-white.jpg',
  'arctic-white-timber-flooring': '/assets/products/arctic-white-timber-flooring.jpg',
  'alpine-grey-ash-hybrid-flooring': '/assets/products/alpine-grey-ash-hybrid-flooring.jpg',
  'authentic-oak-light-grey-laminate-flooring': '/assets/products/authentic-oak-light-grey-laminate-flooring.jpg',
};

const catImages: Record<string, string> = {
  'hybrid-timber-flooring': '/assets/design/img-13.jpg',
  'laminate-timber-flooring': '/assets/design/img-14.jpg',
  'engineered-timber-flooring': '/assets/design/img-1.jpg',
};

function getFinish(p: Product) {
  return p.specs['Finish'] || p.specs['Surface Finish'] || p.specs['Surface'] || '';
}

function getColour(p: Product) {
  const c = p.specs['Colour'] || '';
  if (c.includes('Grey')) return 'Grey';
  if (c.includes('White')) return 'White';
  if (c.includes('Neutral')) return 'Neutral';
  if (c.includes('Brown')) return 'Brown';
  return 'Natural';
}

function getSize(p: Product) {
  const dim = p.specs['Dimension'] || p.specs['Size'] || '';
  const match = dim.match(/x\s*(\d+)\s*mm/i);
  if (match) {
    const w = parseInt(match[1]);
    if (w <= 150) return 'Narrow';
    if (w <= 200) return 'Standard';
    return 'Wide';
  }
  return '';
}

function getCatLabel(p: Product) {
  return categories.find(c => c.id === p.category)?.name || p.category;
}

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name-az';
type FilterKey = 'category' | 'colour' | 'size' | 'finish';
type FilterState = Record<FilterKey, string[]>;

export function ProductsPageClient() {
  const [sort, setSort] = useState<SortOption>('featured');
  const [activeFilters, setActiveFilters] = useState<FilterState>({ category: [], colour: [], size: [], finish: [] });
  const [openDropdown, setOpenDropdown] = useState<FilterKey | null>(null);

  const catNames = categories.map(c => c.name);
  const colours = [...new Set(products.map(getColour).filter(Boolean))];
  const sizes = [...new Set(products.map(getSize).filter(Boolean))];
  const finishes = [...new Set(products.map(getFinish).filter(Boolean))];

  const filterOptions: { key: FilterKey; label: string; values: string[] }[] = [
    { key: 'category', label: 'Category', values: catNames },
    { key: 'colour', label: 'Colour', values: colours },
    { key: 'size', label: 'Plank Size', values: sizes },
    { key: 'finish', label: 'Finish', values: finishes },
  ];

  const toggleFilter = (key: FilterKey, value: string) => {
    setActiveFilters(prev => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter(v => v !== value) : [...prev[key], value],
    }));
  };

  const removeFilter = (key: FilterKey, value: string) => {
    setActiveFilters(prev => ({ ...prev, [key]: prev[key].filter(v => v !== value) }));
  };

  const clearAll = () => setActiveFilters({ category: [], colour: [], size: [], finish: [] });

  const activeTags = Object.entries(activeFilters).flatMap(([k, vals]) =>
    vals.map(v => ({ key: k as FilterKey, value: v }))
  );

  const filtered = useMemo(() => {
    let list = [...products];
    if (activeFilters.category.length > 0)
      list = list.filter(p => activeFilters.category.includes(getCatLabel(p)));
    if (activeFilters.colour.length > 0)
      list = list.filter(p => activeFilters.colour.includes(getColour(p)));
    if (activeFilters.size.length > 0)
      list = list.filter(p => activeFilters.size.includes(getSize(p)));
    if (activeFilters.finish.length > 0)
      list = list.filter(p => activeFilters.finish.includes(getFinish(p)));
    switch (sort) {
      case 'price-asc': list.sort((a, b) => (a.price || 0) - (b.price || 0)); break;
      case 'price-desc': list.sort((a, b) => (b.price || 0) - (a.price || 0)); break;
      case 'name-az': list.sort((a, b) => a.name.localeCompare(b.name)); break;
    }
    return list;
  }, [activeFilters, sort]);

  return (
    <>
      <style>{`
        /* ── JUMP NAV ── */
        .jumpnav {
          border-top: 1px solid #15140f;
          border-bottom: 1px solid #e4e1da;
          padding: 18px 0;
          display: flex;
          justify-content: space-between;
          align-items: center;
          flex-wrap: wrap;
          gap: 12px;
        }
        .jumpnav-label {
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-weight: 800;
          color: #8a8780;
        }
        .jumpnav-links { display: flex; gap: 0; }
        .jumpnav-links a {
          font-size: 11px;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          font-weight: 800;
          color: #15140f;
          text-decoration: none;
          padding: 8px 24px;
          border-left: 1px solid #e4e1da;
          transition: color 0.2s;
        }
        .jumpnav-links a:first-child { border-left: none; }
        .jumpnav-links a:hover { color: #f8b11e; }

        /* ── CATEGORY INTRO ── */
        .cat-intro {
          padding: 64px 0 48px;
          border-bottom: 1px solid #e4e1da;
          text-align: center;
        }
        .cat-intro .eyebrow {
          font-size: 12px;
          letter-spacing: 0.3em;
          text-transform: uppercase;
          color: #f8b11e;
          font-weight: 800;
          margin-bottom: 18px;
        }
        .cat-intro h2 {
          font-size: clamp(2rem, 5vw, 3.4rem);
          font-weight: 800;
          letter-spacing: 0.04em;
          text-transform: uppercase;
          margin-bottom: 24px;
        }
        .cat-intro p {
          max-width: 680px;
          margin: 0 auto;
          font-size: 15px;
          line-height: 1.85;
          color: #8a8780;
        }

        /* ── TILE GRID ── */
        .tile-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 32px;
          padding: 48px 0 80px;
        }
        .tile-link {
          text-decoration: none;
          color: inherit;
          display: block;
        }
        .tile-frame {
          aspect-ratio: 3 / 4;
          border: 1px solid #e4e1da;
          position: relative;
          overflow: hidden;
          background: linear-gradient(135deg, #ece8e0, #d9d4c8);
        }
        .tile-frame img { object-fit: cover; transition: transform 0.35s ease; }
        .tile-link:hover .tile-frame img { transform: scale(1.04); }
        .tile-bar {
          position: absolute;
          left: 0; right: 0; bottom: 0;
          height: 4px;
          background: #f8b11e;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.25s ease;
          z-index: 2;
        }
        .tile-link:hover .tile-bar { transform: scaleX(1); }
        .tile-caption {
          margin-top: 14px;
          font-size: 11px;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          font-weight: 800;
          color: #15140f;
        }

        /* ── CAT SECTION DIVIDER ── */
        .cat-section { border-bottom: 1px solid #e4e1da; }

        /* ── ALL PRODUCTS SECTION ── */
        .all-products-head {
          padding: 64px 0 0;
          display: flex;
          justify-content: space-between;
          align-items: flex-end;
          flex-wrap: wrap;
          gap: 16px;
          margin-bottom: 0;
        }
        .all-products-head h2 {
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 800;
          letter-spacing: -0.02em;
        }

        /* filter bar (reused from category page) */
        .filterbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 22px 0;
          border-bottom: 1px solid #e4e1da;
          flex-wrap: wrap;
          gap: 16px;
          position: relative;
          margin-top: 32px;
        }
        .filterbar .filters { display: flex; flex-wrap: wrap; gap: 0; }
        .filter-wrap { position: relative; }
        .filter-btn {
          background: none;
          border: none;
          border-right: 1px solid #e4e1da;
          padding: 0 24px;
          font-size: 12px;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          font-weight: 800;
          color: #15140f;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 8px;
          font-family: inherit;
          height: 40px;
        }
        .filter-wrap:first-child .filter-btn { padding-left: 0; }
        .filter-btn.active { color: #f8b11e; }
        .filter-btn svg { width: 10px; height: 10px; transition: transform 0.2s; flex-shrink: 0; }
        .filter-btn.open svg { transform: rotate(180deg); }
        .filter-dropdown {
          position: absolute;
          top: calc(100% + 4px);
          left: 0;
          background: #fff;
          border: 1px solid #15140f;
          min-width: 200px;
          z-index: 100;
          padding: 8px 0;
        }
        .filter-dropdown label {
          display: flex;
          align-items: center;
          gap: 10px;
          padding: 10px 18px;
          font-size: 13px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.15s;
        }
        .filter-dropdown label:hover { background: #f5f0e8; }
        .filter-dropdown input[type="checkbox"] { accent-color: #15140f; width: 14px; height: 14px; }
        .filterbar .right { display: flex; align-items: center; gap: 24px; }
        .filterbar .count { font-size: 12px; color: #8a8780; letter-spacing: 0.05em; }
        .sort-select {
          border: none; background: none;
          font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase;
          font-weight: 800; color: #15140f; cursor: pointer; font-family: inherit;
        }
        .tags-row {
          padding: 16px 0;
          display: flex;
          flex-wrap: wrap;
          gap: 10px;
          align-items: center;
          border-bottom: 1px solid #e4e1da;
          min-height: 54px;
        }
        .filter-tag {
          font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
          font-weight: 800; background: #15140f; color: #fff;
          padding: 8px 16px; display: flex; align-items: center; gap: 10px;
        }
        .filter-tag button {
          background: none; border: none; color: #f8b11e;
          font-size: 16px; cursor: pointer; line-height: 1; padding: 0;
        }
        .clear-all {
          font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase;
          font-weight: 700; color: #8a8780; text-decoration: underline;
          cursor: pointer; background: none; border: none; font-family: inherit;
        }

        /* product grid (same as category page) */
        .prod-grid-new {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 48px 32px;
          padding: 48px 0 100px;
        }
        .prod-card-new { text-decoration: none; color: inherit; display: block; }
        .prod-card-new .card-img {
          aspect-ratio: 1 / 1;
          background: linear-gradient(135deg, #ece8e0, #d9d4c8);
          margin-bottom: 18px;
          position: relative;
          overflow: hidden;
        }
        .prod-card-new .card-img img { object-fit: cover; transition: transform 0.4s ease; }
        .prod-card-new:hover .card-img img { transform: scale(1.04); }
        .prod-card-new .meta { display: flex; justify-content: space-between; align-items: baseline; margin-bottom: 6px; }
        .prod-card-new .cat-label { font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: #8a8780; font-weight: 800; }
        .prod-card-new h3 { font-size: 18px; font-weight: 800; letter-spacing: -0.005em; margin-bottom: 12px; }
        .prod-card-new .card-bottom {
          display: flex; justify-content: space-between; align-items: center;
          border-top: 1px solid #e4e1da; padding-top: 14px;
        }
        .prod-card-new .sku { font-size: 10px; color: #8a8780; letter-spacing: 0.05em; }
        .prod-card-new .view-link {
          font-size: 11px; font-weight: 800; letter-spacing: 0.1em; text-transform: uppercase;
          color: #15140f; text-decoration: none; border-bottom: 2px solid #f8b11e; padding-bottom: 2px;
        }
        .no-results { grid-column: 1 / -1; text-align: center; padding: 80px 0; color: #8a8780; }

        @media (max-width: 1100px) {
          .tile-grid { grid-template-columns: repeat(2, 1fr); }
          .prod-grid-new { grid-template-columns: repeat(2, 1fr); }
        }
        @media (max-width: 900px) {
          .jumpnav { flex-direction: column; align-items: flex-start; }
          .jumpnav-links a { padding: 8px 16px; }
        }
        @media (max-width: 640px) {
          .tile-grid { grid-template-columns: 1fr; }
          .prod-grid-new { grid-template-columns: 1fr; gap: 32px 0; padding-bottom: 60px; }
          .filterbar { flex-direction: column; align-items: flex-start; }
          .filterbar .filters { flex-direction: column; width: 100%; }
          .filter-btn {
            border-right: none; border-bottom: 1px solid #e4e1da;
            padding: 14px 0; justify-content: space-between; width: 100%; height: auto;
          }
          .filter-wrap:first-child .filter-btn { padding-left: 0; }
        }
      `}</style>

      <div className="page-top" />

      {/* HERO */}
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">→</span>
            <span>Products</span>
          </div>
          <h1>Our Collections</h1>
          <p className="lead">From the natural warmth of engineered timber to the modern durability of hybrid — every floor we supply is chosen for quality, and installed by our own craftsmen.</p>
        </div>
      </section>

      {/* ── SECTION 1: CATEGORIES — 3 tiles ── */}
      <section style={{ paddingBlock: '64px 80px' }}>
        <div className="wrap">
          <div className="tile-grid">
            {categories.map(cat => {
              const img = catImages[cat.id];
              return (
                <Link key={cat.id} href={`/products/${cat.id}`} className="tile-link">
                  <div className="tile-frame">
                    {img && (
                      <Image
                        src={img}
                        alt={cat.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 33vw"
                        quality={90}
                      />
                    )}
                    <div className="tile-bar" />
                  </div>
                  <div className="tile-caption">{cat.name}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── SECTION 2: ALL PRODUCTS ── */}
      <section>
        <div className="wrap">
          <div className="all-products-head">
            <h2>All Products</h2>
          </div>

          {/* FILTER BAR */}
          <div className="filterbar" onClick={() => openDropdown && setOpenDropdown(null)}>
            <div className="filters" onClick={e => e.stopPropagation()}>
              {filterOptions.map(({ key, label, values }) => (
                <div key={key} className="filter-wrap">
                  <button
                    className={`filter-btn${activeFilters[key].length > 0 ? ' active' : ''}${openDropdown === key ? ' open' : ''}`}
                    onClick={() => setOpenDropdown(openDropdown === key ? null : key)}
                  >
                    {label}
                    {activeFilters[key].length > 0 && ` (${activeFilters[key].length})`}
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>
                  {openDropdown === key && values.length > 0 && (
                    <div className="filter-dropdown">
                      {values.map(val => (
                        <label key={val}>
                          <input
                            type="checkbox"
                            checked={activeFilters[key].includes(val)}
                            onChange={() => toggleFilter(key, val)}
                          />
                          {val}
                        </label>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
            <div className="right">
              <span className="count">{filtered.length} Product{filtered.length !== 1 ? 's' : ''}</span>
              <select
                className="sort-select"
                value={sort}
                onChange={e => setSort(e.target.value as SortOption)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price, Low to High</option>
                <option value="price-desc">Price, High to Low</option>
                <option value="name-az">Name, A–Z</option>
              </select>
            </div>
          </div>

          {/* ACTIVE TAGS */}
          <div className="tags-row">
            {activeTags.map(({ key, value }) => (
              <div key={`${key}-${value}`} className="filter-tag">
                {value}
                <button onClick={() => removeFilter(key, value)}>×</button>
              </div>
            ))}
            {activeTags.length > 0 && (
              <button className="clear-all" onClick={clearAll}>Clear All</button>
            )}
          </div>

          {/* GRID */}
          <div className="prod-grid-new" onClick={() => openDropdown && setOpenDropdown(null)}>
            {filtered.length === 0 ? (
              <div className="no-results">No products match your filters.</div>
            ) : (
              filtered.map((product, idx) => {
                const img = imageMap[product.id];
                const skuCode = product.specs['Product Code'] || `IHF-${product.category.slice(0, 3).toUpperCase()}-${String(idx + 1).padStart(3, '0')}`;
                return (
                  <Link
                    key={product.id}
                    href={`/products/${product.category}/${product.id}`}
                    className="prod-card-new"
                  >
                    <div className="card-img">
                      {img && (
                        <Image
                          src={img}
                          alt={product.name}
                          fill
                          sizes="(max-width: 640px) 100vw, (max-width: 1100px) 50vw, 25vw"
                          quality={90}
                          style={{ objectFit: 'cover' }}
                        />
                      )}
                    </div>
                    <div className="meta">
                      <div className="cat-label">{getCatLabel(product)}</div>
                    </div>
                    <h3>{product.name}</h3>
                    <div className="card-bottom">
                      <div className="sku">{skuCode}</div>
                      <span className="view-link">View →</span>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>
      </section>

      {/* ── SECTION 3: SERVICES FOR YOU ── */}
      <section style={{
        background: 'rgba(248, 177, 30, 0.12)',
        padding: 'clamp(64px, 8vw, 100px) 24px',
        textAlign: 'center',
      }}>
        <div style={{ maxWidth: '1360px', margin: '0 auto' }}>
          <span style={{
            display: 'block',
            fontSize: '11px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            fontWeight: 800,
            color: '#c47f00',
            marginBottom: '20px',
          }}>
            Services For You
          </span>
          <h2 style={{
            fontSize: 'clamp(1.8rem, 4vw, 2.8rem)',
            fontWeight: 800,
            letterSpacing: '-0.02em',
            color: '#15140f',
            marginBottom: '24px',
            lineHeight: 1.15,
          }}>
            We Provide the Best Flooring.
          </h2>
          <p style={{
            fontSize: '1rem',
            lineHeight: 1.8,
            color: '#5a5750',
            marginBottom: '40px',
            maxWidth: '112ch',
            marginLeft: 'auto',
            marginRight: 'auto',
          }}>
            At iHome Flooring, we provide top-tier flooring services tailored to meet your unique needs and elevate your living space. Our team specialises in a wide range of flooring options — Timber, Bamboo, Laminate, and Hybrid — each selected for durability, beauty, and style. With a focus on quality craftsmanship and customer satisfaction, we guide you through every step from selection to professional installation.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Get in Touch <span className="arr">→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
