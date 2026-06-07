import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ErrorMessage } from "../../components/ErrorMessage/ErrorMessage";
import { LoadingSpinner } from "../../components/LoadingSpinner/LoadingSpinner";
import { useCart } from "../../context/CartContext";
import { fetchProductById } from "../../services/api";
import { Product } from "../../types/product";
import styles from "./ProductDetailPage.module.css";

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    async function loadProduct() {
      if (!id) {
        setError("Invalid product id");
        setLoading(false);
        return;
      }

      setLoading(true);
      setError(null);

      try {
        const data = await fetchProductById(Number(id));
        if (!cancelled) {
          setProduct(data);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Failed to load product",
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    loadProduct();

    return () => {
      cancelled = true;
    };
  }, [id]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      setAdded(true);
      setTimeout(() => setAdded(false), 1500);
    }
  };

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error || !product) {
    return <ErrorMessage message={error || "Product not found"} />;
  }

  const imageUrl =
    product.images[0] || "https://placehold.co/600x400?text=No+Image";

  return (
    <div className={styles.page}>
      <Link to="/" className={styles.backLink}>
        &larr; Back to products
      </Link>

      <div className={styles.detail}>
        <img src={imageUrl} alt={product.title} className={styles.image} />

        <div className={styles.info}>
          <span className={styles.category}>{product.category.name}</span>
          <h1 className={styles.title}>{product.title}</h1>
          <p className={styles.price}>${product.price.toFixed(2)}</p>
          <p className={styles.description}>{product.description}</p>

          <button
            type="button"
            className={`${styles.addButton} ${added ? styles.added : ""}`}
            onClick={handleAddToCart}
          >
            {added ? "Added to cart!" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
