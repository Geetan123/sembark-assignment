import { useEffect, useState } from 'react';
import { fetchProducts } from '../services/api';
import { PriceSort, Product } from '../types/product';

function sortProducts(products: Product[], sort: PriceSort): Product[] {
  if (sort === 'default') {
    return products;
  }

  const sorted = [...products];
  sorted.sort((a, b) => (sort === 'asc' ? a.price - b.price : b.price - a.price));
  return sorted;
}

export function useProducts(categoryId?: number, sort: PriceSort = 'default') {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function loadProducts() {
      setLoading(true);
      setError(null);

      try {
        const data = await fetchProducts(categoryId);
        if (!cancelled) {
          setProducts(sortProducts(data, sort));
        }
      } catch (err) {
        if (!cancelled) {
          setError(err instanceof Error ? err.message : 'Failed to load products');
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProducts();

    return () => {
      cancelled = true;
    };
  }, [categoryId, sort]);

  return { products, loading, error };
}
