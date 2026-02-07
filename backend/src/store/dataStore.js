const products = [
  {
    id: '1',
    name: 'Classic White Sneakers',
    price: 7499,
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400',
  },
  {
    id: '2',
    name: 'Minimalist Watch',
    price: 12499,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400',
  },
  {
    id: '3',
    name: 'Wireless Headphones',
    price: 16499,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400',
  },
  {
    id: '4',
    name: 'Leather Backpack',
    price: 10799,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400',
  },
  {
    id: '5',
    name: 'Smart Speaker',
    price: 6699,
    image: 'https://images.unsplash.com/photo-1543512214-318c7553f230?w=400',
  },
  {
    id: '6',
    name: 'Desk Lamp',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400',
  },
];

const cart = new Map();

const dataStore = {
  getProducts: () => [...products],
  getProductById: (id) => products.find((p) => p.id === id),
  getCart: () => Object.fromEntries(cart),
  getCartItem: (productId) => cart.get(productId),
  addToCart: (productId, quantity = 1) => {
    const product = products.find((p) => p.id === productId);
    if (!product) return null;
    const existing = cart.get(productId) || { product, quantity: 0 };
    existing.quantity += quantity;
    cart.set(productId, existing);
    return existing;
  },
  updateCartQuantity: (productId, quantity) => {
    if (quantity <= 0) {
      cart.delete(productId);
      return null;
    }
    const item = cart.get(productId);
    if (!item) return null;
    item.quantity = quantity;
    cart.set(productId, item);
    return item;
  },
  removeFromCart: (productId) => {
    return cart.delete(productId);
  },
};

module.exports = dataStore;
