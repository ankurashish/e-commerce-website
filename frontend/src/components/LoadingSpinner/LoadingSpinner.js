import styles from './LoadingSpinner.module.css';

export function LoadingSpinner() {
  return <div className={styles.spinner} aria-label="Loading" />;
}
