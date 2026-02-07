const getBaseUrl = () => process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function fetchProducts() {
  const res = await fetch(`${getBaseUrl()}/products`);
  if (!res.ok) {
    const err = new Error(res.statusText || 'Failed to fetch products');
    err.status = res.status;
    throw err;
  }
  return res.json();
}

export async function fetchCart() {
  const res = await fetch(`${getBaseUrl()}/cart`);
  if (!res.ok) {
    const err = new Error(res.statusText || 'Failed to fetch cart');
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  return data.cart || {};
}

export async function addToCart(productId, quantity = 1) {
  const res = await fetch(`${getBaseUrl()}/cart`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const err = new Error(data.error || res.statusText || 'Failed to add to cart');
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  return data.cart || {};
}

export async function updateCartQuantity(productId, quantity) {
  const res = await fetch(`${getBaseUrl()}/cart/${productId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity }),
  });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const err = new Error(data.error || res.statusText || 'Failed to update cart');
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  return data.cart || {};
}

export async function removeFromCart(productId) {
  const res = await fetch(`${getBaseUrl()}/cart/${productId}`, { method: 'DELETE' });
  if (!res.ok) {
    const data = await res.json().catch(() => ({}));
    const err = new Error(data.error || res.statusText || 'Failed to remove item');
    err.status = res.status;
    throw err;
  }
  const data = await res.json();
  return data.cart || {};
}
