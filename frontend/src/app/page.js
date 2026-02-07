'use client';

import { useEffect, useState } from 'react';
import { useProducts } from '@/src/hooks/useProducts';
import { useCart } from '@/src/context/CartContext';
import { ProductCard } from '@/src/components/ProductCard';
import { LoadingSpinner } from '@/src/components/LoadingSpinner';
import { ErrorMessage } from '@/src/components/ErrorMessage';
import styles from './page.module.css';

export default function ProductsPage() {
  const { products, loading, error, refetch } = useProducts();
  const { addItem, loadCart } = useCart();
  const [addingId, setAddingId] = useState(null);

  useEffect(() => {
    loadCart();
  }, [loadCart]);

  const handleAddToCart = async (productId) => {
    setAddingId(productId);
    await addItem(productId, 1);
    setAddingId(null);
  };

  if (loading) {
    return (
      <div className={styles.centered}>
        <LoadingSpinner />
      </div>
    );
  }

  if (error) {
    return (
      <ErrorMessage message={error} onRetry={refetch} />
    );
  }

  return (
    <section className={styles.section}>
      <h1 className={styles.title}>Products</h1>
      <div className={styles.grid}>
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onAddToCart={handleAddToCart}
            adding={addingId === product.id}
          />
        ))}
      </div>
    </section>
  );
}
