import { Category, Product } from '../types/product';

const API_BASE = 'https://api.escuelajs.co/api/v1';

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    throw new Error(`API request failed with status ${response.status}`);
  }
  return response.json();
}

export async function fetchCategories(): Promise<Category[]> {
  const response = await fetch(`${API_BASE}/categories`);
  return handleResponse<Category[]>(response);
}

export async function fetchProducts(categoryId?: number): Promise<Product[]> {
  const params = new URLSearchParams();
  if (categoryId) {
    params.set('categoryId', String(categoryId));
  }

  const query = params.toString();
  const url = query ? `${API_BASE}/products?${query}` : `${API_BASE}/products`;
  const response = await fetch(url);
  return handleResponse<Product[]>(response);
}

export async function fetchProductById(id: number): Promise<Product> {
  const response = await fetch(`${API_BASE}/products/${id}`);
  return handleResponse<Product>(response);
}
