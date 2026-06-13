import { SearchPageClient } from './search-client';

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ searchParams }: PageProps) {
  const { q } = await searchParams;
  return {
    title: q ? `Search: "${q}" — iHome Flooring` : 'Search Products — iHome Flooring',
    description: 'Search our premium timber flooring ranges.',
  };
}

export default async function SearchPage({ searchParams }: PageProps) {
  const { q } = await searchParams;
  return <SearchPageClient query={q ?? ''} />;
}
