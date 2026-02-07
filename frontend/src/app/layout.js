import { CartProvider } from '@/src/context/CartContext';
import { Layout } from '@/src/components/Layout';
import '@/src/app/globals.css';

export const metadata = {
  title: 'Mini E-commerce',
  description: 'Product listing and cart',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <CartProvider>
          <Layout>{children}</Layout>
        </CartProvider>
      </body>
    </html>
  );
}
