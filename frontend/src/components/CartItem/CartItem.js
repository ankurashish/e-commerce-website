'use client';

import Image from 'next/image';
import { Button } from '@/src/components/Button';
import styles from './CartItem.module.css';

export function CartItem({ item, onUpdateQuantity, onRemove }) {
  const { product, quantity } = item;
  const subtotal = (product.price * quantity).toLocaleString('en-IN');

  return (
    <div className={styles.row}>
      <div className={styles.imageWrap}>
        <Image
          src={product.image}
          alt={product.name}
          width={120}
          height={90}
          className={styles.image}
          unoptimized
        />
      </div>
      <div className={styles.details}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.price}>₹{product.price.toLocaleString('en-IN')} each</p>
      </div>
      <div className={styles.quantity}>
        <Button
          variant="secondary"
          onClick={() => onUpdateQuantity(product.id, quantity - 1)}
          disabled={quantity <= 1}
        >
          −
        </Button>
        <span className={styles.qty}>{quantity}</span>
        <Button
          variant="secondary"
          onClick={() => onUpdateQuantity(product.id, quantity + 1)}
        >
          +
        </Button>
      </div>
      <p className={styles.subtotal}>₹{subtotal}</p>
      <Button variant="danger" onClick={() => onRemove(product.id)}>
        Remove
      </Button>
    </div>
  );
}
