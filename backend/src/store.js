/**
 * In-memory data store for products and cart.
 * Suitable for demo/assessment; replace with DB in production.
 */

const products = [
  {
    id: '1',
    name: 'Wireless Headphones',
    price: 79.99,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '2',
    name: 'Mechanical Keyboard',
    price: 129.99,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=400',
  },
  {
    id: '3',
    name: 'USB-C Hub',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=400',
  },
  {
    id: '4',
    name: 'Portable SSD 1TB',
    price: 119.99,
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?w=400',
  },
  {
    id: '5',
    name: 'Desk Lamp LED',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
  {
    id: '6',
    name: 'Webcam HD',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1587826080692-f439cd0b70da?w=400',
  },
];

const cart = new Map();

function getProducts() {
  return [...products];
}

function getProductById(id) {
  return products.find((p) => p.id === id) ?? null;
}

function getCart() {
  return Array.from(cart.entries()).map(([productId, quantity]) => {
    const product = getProductById(productId);
    return product ? { ...product, quantity } : null;
  }).filter(Boolean);
}

function addToCart(productId, quantity = 1) {
  const product = getProductById(productId);
  if (!product) return null;
  const current = cart.get(productId) ?? 0;
  cart.set(productId, current + quantity);
  return getCart();
}

function updateCartItem(productId, quantity) {
  if (quantity <= 0) {
    cart.delete(productId);
    return getCart();
  }
  const product = getProductById(productId);
  if (!product) return null;
  cart.set(productId, quantity);
  return getCart();
}

function removeFromCart(productId) {
  cart.delete(productId);
  return getCart();
}

module.exports = {
  getProducts,
  getProductById,
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
};
