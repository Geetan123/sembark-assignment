import { Link, Outlet } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import styles from "./Layout.module.css";

export function Layout() {
  const { itemCount, totalValue } = useCart();

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          The Mart
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            Home
          </Link>
          <Link to="/cart" className={styles.navLink}>
            Cart ({itemCount})
          </Link>
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>
        <span>
          {itemCount} item{itemCount !== 1 ? "s" : ""} in cart
        </span>
        <span>Total: ${totalValue.toFixed(2)}</span>
      </footer>
    </div>
  );
}
