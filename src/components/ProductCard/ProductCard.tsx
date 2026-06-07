import { Link } from "react-router-dom";
import { Product } from "../../types/product";
import styles from "./ProductCard.module.css";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const imageUrl =
    product.images[0] || "https://placehold.co/400x300?text=No+Image";

  return (
    <article className={styles.card}>
      <Link to={`/product/${product.id}/details`} className={styles.imageLink}>
        <img src={imageUrl} alt={product.title} className={styles.image} />
      </Link>
      <div className={styles.content}>
        <span className={styles.category}>{product.category.name}</span>
        <h2 className={styles.title}>
          <Link to={`/product/${product.id}/details`}>{product.title}</Link>
        </h2>
        <p className={styles.price}>${product.price.toFixed(2)}</p>
      </div>
    </article>
  );
}
