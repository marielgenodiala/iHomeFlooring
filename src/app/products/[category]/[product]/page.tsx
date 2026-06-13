import Link from 'next/link';
import { getProductById, getProductsByCategory, getCategoryById, products } from '@/lib/products';
import { notFound } from 'next/navigation';
import { ProductPageClient } from './product-client';

interface PageProps {
  params: Promise<{ category: string; product: string }>;
}

export async function generateMetadata({ params }: PageProps) {
  const { product: productId } = await params;
  const productData = getProductById(productId);
  return {
    title: `${productData?.name} — iHome Flooring Sydney`,
    description: productData?.description?.split('\n')[0] || '',
  };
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
    <ProductPageClient
      categoryData={categoryData}
      productData={productData}
      productId={productId}
      category={category}
      relatedProducts={relatedProducts}
    />
  );
}
