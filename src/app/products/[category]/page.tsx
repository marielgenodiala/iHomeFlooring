import { getProductsByCategory, getCategoryById, categories } from '@/lib/products';
import { notFound } from 'next/navigation';
import { CategoryPageClient } from './category-client';

interface PageProps {
  params: Promise<{ category: string }>;
}

export function generateStaticParams() {
  return categories.map((cat) => ({ category: cat.id }));
}

export async function generateMetadata({ params }: PageProps) {
  const { category } = await params;
  const categoryData = getCategoryById(category);
  return {
    title: `${categoryData?.name || 'Products'} — iHome Flooring Sydney`,
    description: categoryData?.description || '',
  };
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params;
  const categoryData = getCategoryById(category);
  const allProducts = getProductsByCategory(category);

  if (!categoryData || allProducts.length === 0) notFound();

  return (
    <CategoryPageClient
      categoryData={categoryData}
      allProducts={allProducts}
      category={category}
    />
  );
}
