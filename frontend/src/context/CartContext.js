'use client';

import { createContext, useCallback, useContext, useReducer } from 'react';
import * as api from '@/src/lib/api';

const CartContext = createContext(null);

const cartReducer = (state, action) => {
  switch (action.type) {
    case 'SET_CART':
      return { items: action.payload, error: null };
    case 'CART_ERROR':
      return { ...state, error: action.payload };
    case 'CLEAR_ERROR':
      return { ...state, error: null };
    default:
      return state;
  }
};

const cartItemsToArray = (cart) =>
  Object.entries(cart).map(([id, { product, quantity }]) => ({ productId: id, product, quantity }));

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, { items: {}, error: null });

  const loadCart = useCallback(async () => {
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const cart = await api.fetchCart();
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (err) {
      dispatch({ type: 'CART_ERROR', payload: err.message });
    }
  }, []);

  const addItem = useCallback(async (productId, quantity = 1) => {
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const cart = await api.addToCart(productId, quantity);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (err) {
      dispatch({ type: 'CART_ERROR', payload: err.message });
    }
  }, []);

  const updateQuantity = useCallback(async (productId, quantity) => {
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const cart = await api.updateCartQuantity(productId, quantity);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (err) {
      dispatch({ type: 'CART_ERROR', payload: err.message });
    }
  }, []);

  const removeItem = useCallback(async (productId) => {
    dispatch({ type: 'CLEAR_ERROR' });
    try {
      const cart = await api.removeFromCart(productId);
      dispatch({ type: 'SET_CART', payload: cart });
    } catch (err) {
      dispatch({ type: 'CART_ERROR', payload: err.message });
    }
  }, []);

  const cartList = cartItemsToArray(state.items);
  const totalPrice = cartList.reduce(
    (sum, { product, quantity }) => sum + product.price * quantity,
    0
  );
  const itemCount = cartList.reduce((sum, { quantity }) => sum + quantity, 0);

  const value = {
    items: state.items,
    cartList,
    totalPrice,
    itemCount,
    error: state.error,
    loadCart,
    addItem,
    updateQuantity,
    removeItem,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
