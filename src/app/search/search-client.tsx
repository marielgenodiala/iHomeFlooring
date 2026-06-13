'use client';

import Link from 'next/link';
import Image from 'next/image';
import { useMemo } from 'react';
import { products, categories, Product } from '@/lib/products';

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
};

function getCatLabel(p: Product) {
  return categories.find(c => c.id === p.category)?.name || p.category;
}

function matchesQuery(p: Product, q: string): boolean {
  const lower = q.toLowerCase();
  return (
    p.name.toLowerCase().includes(lower) ||
    p.description.toLowerCase().includes(lower) ||
    getCatLabel(p).toLowerCase().includes(lower) ||
    Object.values(p.specs).some(v => v.toLowerCase().includes(lower))
  );
}

interface Props {
  query: string;
}

export function SearchPageClient({ query }: Props) {
  const results = useMemo(() => {
    if (!query.trim()) return products;
    return products.filter(p => matchesQuery(p, query));
  }, [query]);

  return (
    <>
      <style>{`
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
        .search-header {
          padding: 48px 0 0;
          border-bottom: 1px solid #e4e1da;
          margin-bottom: 0;
        }
        .search-header h1 {
          font-size: clamp(1.8rem, 3vw, 2.6rem);
          font-weight: 800;
          letter-spacing: -0.02em;
          margin-bottom: 8px;
        }
        .search-header .sub {
          font-size: 14px;
          color: #8a8780;
          padding-bottom: 24px;
        }
        .search-header .sub strong { color: #15140f; }
        @media (max-width: 1100px) { .prod-grid-new { grid-template-columns: repeat(2, 1fr); } }
        @media (max-width: 640px) { .prod-grid-new { grid-template-columns: 1fr; gap: 32px 0; padding-bottom: 60px; } }
      `}</style>

      <div className="page-top" />

      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/">Home</Link>
            <span className="sep">→</span>
            <Link href="/products">Products</Link>
            <span className="sep">→</span>
            <span>Search</span>
          </div>
          <h1>Search Results</h1>
          {query.trim() ? (
            <p className="lead">
              {results.length} result{results.length !== 1 ? 's' : ''} for &ldquo;{query}&rdquo;
            </p>
          ) : (
            <p className="lead">All products</p>
          )}
        </div>
      </section>

      <section>
        <div className="wrap">
          <div className="prod-grid-new">
            {results.length === 0 ? (
              <div className="no-results">
                <p style={{ fontSize: '1.1rem', marginBottom: '16px' }}>No products found for &ldquo;{query}&rdquo;.</p>
                <Link href="/products" style={{ color: '#f8b11e', fontWeight: 800, textDecoration: 'underline' }}>
                  Browse all products
                </Link>
              </div>
            ) : (
              results.map((product, idx) => {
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
    </>
  );
}
