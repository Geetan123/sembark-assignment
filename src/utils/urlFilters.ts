import { PriceSort } from '../types/product';

export interface UrlFilters {
  categoryId?: number;
  sort: PriceSort;
}

export function parseFiltersFromSearch(search: string): UrlFilters {
   
  const params = new URLSearchParams(search);
  
  const categoryParam = params.get('category');
  const sortParam = params.get('sort');
    
  const categoryId = categoryParam ? Number(categoryParam) : undefined;
  const sort: PriceSort =
    sortParam === 'asc' || sortParam === 'desc' ? sortParam : 'default';

  return {
    categoryId: categoryId && !Number.isNaN(categoryId) ? categoryId : undefined,
    sort,
  };
}

export function buildFilterSearch(filters: UrlFilters): string {
  const params = new URLSearchParams();
   

  if (filters.categoryId) {
    params.set('category', String(filters.categoryId));
  }

  if (filters.sort !== 'default') {
    params.set('sort', filters.sort);
  }
   
  const query = params.toString();
   
  return query ? `?${query}` : '';
}
