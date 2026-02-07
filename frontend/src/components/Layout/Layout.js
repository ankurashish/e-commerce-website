'use client';

import Link from 'next/link';
import { useCart } from '@/src/context/CartContext';
import styles from './Layout.module.css';

export function Layout({ children }) {
  const { itemCount } = useCart();

  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <div className={styles.inner}>
          <Link href="/" className={styles.logo}>
            Shop
          </Link>
          <nav className={styles.nav}>
            <Link href="/" className={styles.navLink}>
              Products
            </Link>
            <Link href="/cart" className={styles.navLink}>
              Cart {itemCount > 0 && <span className={styles.badge}>{itemCount}</span>}
            </Link>
          </nav>
        </div>
      </header>
      <main className={styles.main}>{children}</main>
      <footer className={styles.footer}>
        <p>Mini E‑commerce</p>
      </footer>
    </div>
  );
}
