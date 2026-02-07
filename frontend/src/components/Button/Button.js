'use client';

import styles from './Button.module.css';

export function Button({ children, variant = 'primary', type = 'button', disabled, onClick, className = '' }) {
  return (
    <button
      type={type}
      className={`${styles.button} ${styles[variant]} ${className}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
