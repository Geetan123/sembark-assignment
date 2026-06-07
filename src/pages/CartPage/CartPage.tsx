import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import styles from './CartPage.module.css';

export function CartPage() {
  const {
    items,
    totalValue,
    incrementQuantity,
    decrementQuantity,
    removeFromCart,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className={styles.page}>
        <h1 className={styles.title}>Your Cart</h1>
        <p className={styles.empty}>Your cart is empty.</p>
        <Link to="/" className={styles.shopLink}>
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <h1 className={styles.title}>Your Cart</h1>

      <ul className={styles.list}>
        {items.map((item) => {
          const imageUrl =
            item.product.images[0] || 'https://placehold.co/80x80?text=No+Image';

          return (
            <li key={item.product.id} className={styles.item}>
              <img src={imageUrl} alt={item.product.title} className={styles.thumb} />
              <div className={styles.itemInfo}>
                <Link
                  to={`/product/${item.product.id}/details`}
                  className={styles.itemTitle}
                >
                  {item.product.title}
                </Link>
                <span className={styles.itemMeta}>
                  ${item.product.price.toFixed(2)} each
                </span>
              </div>

              <div className={styles.quantityControls}>
                <button
                  type="button"
                  className={styles.quantityButton}
                  onClick={() => decrementQuantity(item.product.id)}
                  aria-label={`Decrease quantity of ${item.product.title}`}
                >
                  −
                </button>
                <span className={styles.quantity}>{item.quantity}</span>
                <button
                  type="button"
                  className={styles.quantityButton}
                  onClick={() => incrementQuantity(item.product.id)}
                  aria-label={`Increase quantity of ${item.product.title}`}
                >
                  +
                </button>
              </div>

              <span className={styles.itemTotal}>
                ${(item.product.price * item.quantity).toFixed(2)}
              </span>

              <button
                type="button"
                className={styles.removeButton}
                onClick={() => removeFromCart(item.product.id)}
                aria-label={`Remove ${item.product.title} from cart`}
              >
                Remove
              </button>
            </li>
          );
        })}
      </ul>

      <div className={styles.summary}>
        <span>Total</span>
        <span className={styles.totalValue}>${totalValue.toFixed(2)}</span>
      </div>
    </div>
  );
}
