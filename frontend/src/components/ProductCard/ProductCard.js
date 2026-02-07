'use client';

import Image from 'next/image';
import { Button } from '@/src/components/Button';
import styles from './ProductCard.module.css';

export function ProductCard({ product, onAddToCart, adding }) {
  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={product.image}
          alt={product.name}
          width={400}
          height={300}
          className={styles.image}
          unoptimized
        />
      </div>
      <div className={styles.body}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>₹{product.price.toLocaleString('en-IN')}</p>
        <Button
          variant="primary"
          onClick={() => onAddToCart(product.id)}
          disabled={adding}
        >
          {adding ? 'Adding…' : 'Add to cart'}
        </Button>
      </div>
    </article>
  );
}
