import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { ErrorMessage } from "../../components/ErrorMessage/ErrorMessage";
import { LoadingSpinner } from "../../components/LoadingSpinner/LoadingSpinner";
import { ProductCard } from "../../components/ProductCard/ProductCard";
import { fetchCategories } from "../../services/api";
import { Category, PriceSort } from "../../types/product";
import {
  buildFilterSearch,
  parseFiltersFromSearch,
} from "../../utils/urlFilters";
import { useProducts } from "../../hooks/useProducts";
import styles from "./HomePage.module.css";

export function HomePage() {
  const location = useLocation();
  const navigate = useNavigate();
  const filters = parseFiltersFromSearch(location.search);

  const [categories, setCategories] = useState<Category[]>([]);
  const [categoriesLoading, setCategoriesLoading] = useState(true);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const { products, loading, error } = useProducts(
    filters.categoryId,
    filters.sort,
  );

  useEffect(() => {
    async function loadCategories() {
      try {
        const data = await fetchCategories();
        setCategories([...data]);
      } catch (err) {
        setCategoriesError(
          err instanceof Error ? err.message : "Failed to load categories",
        );
      } finally {
        setCategoriesLoading(false);
      }
    }

    loadCategories();
  }, []);

  const updateFilters = (categoryId?: number, sort?: PriceSort) => {
    const search = buildFilterSearch({
      categoryId: categoryId ?? filters.categoryId,
      sort: sort ?? filters.sort,
    });
    navigate({ pathname: "/", search });
  };

  const handleCategoryChange = (value: string) => {
    const categoryId = value ? Number(value) : undefined;
    updateFilters(categoryId, filters.sort);
  };

  const handleSortChange = (value: PriceSort) => {
    updateFilters(filters.categoryId, value);
  };

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Products</h1>
        <div className={styles.controls}>
          <label className={styles.control}>
            Category
            <select
              value={filters.categoryId ?? ""}
              onChange={(e) => handleCategoryChange(e.target.value)}
              disabled={categoriesLoading}
              aria-label="Filter by category"
            >
              <option value="all-categories">All categories</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name.length > 20
                    ? `${category.name.substring(0, 20)}...`
                    : category.name}
                </option>
              ))}
            </select>
          </label>

          <label className={styles.control}>
            Sort by price
            <select
              value={filters.sort}
              onChange={(e) => handleSortChange(e.target.value as PriceSort)}
              aria-label="Sort by price"
            >
              <option value="default">Default</option>
              <option value="asc">Price: Low to High</option>
              <option value="desc">Price: High to Low</option>
            </select>
          </label>
        </div>
      </div>

      {categoriesError && <ErrorMessage message={categoriesError} />}

      {loading && <LoadingSpinner />}

      {error && <ErrorMessage message={error} />}

      {!loading && !error && (
        <div className={styles.grid}>
          {products.length === 0 ? (
            <p className={styles.empty}>
              No products found for the selected filters.
            </p>
          ) : (
            products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))
          )}
        </div>
      )}
    </div>
  );
}
