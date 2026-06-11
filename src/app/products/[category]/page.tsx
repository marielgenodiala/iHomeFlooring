import Link from 'next/link';
import { getProductsByCategory, getCategoryById, categories } from '@/lib/products';
import { notFound } from 'next/navigation';

interface PageProps {
  params: Promise<{ category: string }>;
}

export async function generateStaticParams() {
  return categories.map((cat) => ({
    category: cat.id,
  }));
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categoryData = getCategoryById(category);
  const products = getProductsByCategory(category);

  if (!categoryData || products.length === 0) {
    notFound();
  }

  return (
    <>
      <div className="page-top" />
      <section className="page-hero">
        <div className="wrap">
          <div className="breadcrumb">
            <Link href="/products">Products</Link>
            <span className="sep">/</span>
            <span>{categoryData.name}</span>
          </div>
          <h1>{categoryData.name}</h1>
          <p className="lead">{categoryData.description}</p>
        </div>
      </section>

      <section className="section">
        <div className="wrap">
          <div className="prod-grid">
            {products.map((product) => (
              <Link key={product.id} href={`/products/${category}/${product.id}`} className="prod-card">
                <div className="pc-img" style={{ backgroundColor: '#e7dbc6' }} />
                <div className="pc-body">
                  <div className="pc-num">{categoryData.name}</div>
                  <h3>{product.name}</h3>
                  <p>{product.description.split('\n')[0]}</p>
                  <span className="pc-btn">View details →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
