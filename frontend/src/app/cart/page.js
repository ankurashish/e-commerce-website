'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/src/context/CartContext';
import { CartItem } from '@/src/components/CartItem';
import { LoadingSpinner } from '@/src/components/LoadingSpinner';
import { ErrorMessage } from '@/src/components/ErrorMessage';
import styles from './page.module.css';

export default function CartPage() {
  const { cartList, totalPrice, error, loadCart, updateQuantity, removeItem } = useCart();
  const [cartLoaded, setCartLoaded] = useState(false);

  useEffect(() => {
    loadCart().then(() => setCartLoaded(true));
  }, [loadCart]);

  if (error && cartList.length === 0) {
    return (
      <ErrorMessage
        message={error}
        onRetry={() => loadCart().then(() => setCartLoaded(true))}
      />
    );
  }

  if (!cartLoaded) {
    return (
      <div className={styles.centered}>
        <LoadingSpinner />
      </div>
    );
  }

  if (cartList.length === 0) {
    return (
      <section className={styles.section}>
        <h1 className={styles.title}>Cart</h1>
        <div className={styles.empty}>
          <p>Your cart is empty.</p>
          <Link href="/" className={styles.link}>
            Browse products
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Cart</h1>
      {error && (
        <div className={styles.errorBanner} role="alert">
          {error}
        </div>
      )}
      <div className={styles.list}>
        {cartList.map((item) => (
          <CartItem
            key={item.product.id}
            item={item}
            onUpdateQuantity={updateQuantity}
            onRemove={removeItem}
          />
        ))}
      </div>
      <div className={styles.total}>
        <span>Total</span>
        <strong>₹{totalPrice.toLocaleString('en-IN')}</strong>
      </div>
    </section>
  );
}
