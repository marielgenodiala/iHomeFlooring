import Link from 'next/link';
import { getProductById, getProductsByCategory, getCategoryById, categories, products } from '@/lib/products';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ category: string; product: string }>;
}

export async function generateStaticParams() {
  const params: Array<{ category: string; product: string }> = [];
  products.forEach((prod) => {
    params.push({
      category: prod.category,
      product: prod.id,
    });
  });
  return params;
}

export default async function ProductPage({ params }: PageProps) {
  const { category, product: productId } = await params;
  const categoryData = getCategoryById(category);
  const productData = getProductById(productId);

  if (!categoryData || !productData || productData.category !== category) {
    notFound();
  }

  const relatedProducts = getProductsByCategory(category).filter((p) => p.id !== productId);

  return (
    <>
      <div className="page-top" />
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/products">Products</Link>
            <span className="sep">/</span>
            <Link href={`/products/${category}`}>{categoryData.name}</Link>
            <span className="sep">/</span>
            <span>{productData.name}</span>
          </div>
          <h1>{productData.name}</h1>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="page-hero-grid">
            <div style={{ backgroundColor: '#e7dbc6', minHeight: '400px' }} />
            <div>
              <p className="lead">{productData.description}</p>

              {/* Specs table */}
              <div style={{ marginTop: '48px' }}>
                <h3 style={{ marginBottom: '24px', fontSize: '1.5rem' }}>Specifications</h3>
                <table style={{ width: '100%', borderCollapse: 'collapse' }}>
                  <tbody>
                    {Object.entries(productData.specs).map(([key, value]) => (
                      <tr key={key} style={{ borderBottom: '1px solid var(--line-soft)' }}>
                        <td style={{ padding: '14px 0', paddingRight: '24px', fontWeight: 600, color: 'var(--muted)' }}>
                          {key}
                        </td>
                        <td style={{ padding: '14px 0', color: 'var(--ink)' }}>{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {productData.disclaimer && (
                <p style={{ marginTop: '32px', fontSize: '0.93rem', color: 'var(--muted)', fontStyle: 'italic' }}>
                  {productData.disclaimer}
                </p>
              )}

              {/* CTA */}
              <div style={{ marginTop: '40px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
                <Link className="btn btn-gold" href="/contact">
                  Book a free measure <span className="arr">→</span>
                </Link>
                <a className="btn btn-ghost" href="tel:0297896686" style={{ borderColor: 'var(--line)' }}>
                  02 9789 6686
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related products */}
      {relatedProducts.length > 0 && (
        <section className="section on-cream">
          <div className="wrap">
            <h2 style={{ marginBottom: '48px' }}>Other {categoryData.name} options</h2>
            <div className="prod-grid">
              {relatedProducts.map((prod) => (
                <Link key={prod.id} href={`/products/${category}/${prod.id}`} className="prod-card">
                  <div className="pc-img" style={{ backgroundColor: '#e7dbc6' }} />
                  <div className="pc-body">
                    <div className="pc-num">{categoryData.name}</div>
                    <h3>{prod.name}</h3>
                    <p>{prod.description.split('\n')[0]}</p>
                    <span className="pc-btn">View details →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
