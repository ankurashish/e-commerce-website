const express = require('express');
const dataStore = require('../store/dataStore');
const { validateCartItem, validateCartUpdate } = require('../middleware/validation');

const router = express.Router();

router.post('/', validateCartItem, (req, res, next) => {
  try {
    const { productId, quantity = 1 } = req.body;
    const item = dataStore.addToCart(productId, quantity);
    if (!item) {
      return res.status(404).json({ error: 'Product not found' });
    }
    res.status(201).json({ cart: dataStore.getCart() });
  } catch (err) {
    next(err);
  }
});

router.get('/', (req, res, next) => {
  try {
    const cart = dataStore.getCart();
    res.json({ cart });
  } catch (err) {
    next(err);
  }
});

router.patch('/:productId', validateCartUpdate, (req, res, next) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;
    const item = dataStore.updateCartQuantity(productId, quantity);
    if (!item && quantity > 0) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    res.json({ cart: dataStore.getCart() });
  } catch (err) {
    next(err);
  }
});

router.delete('/:productId', (req, res, next) => {
  try {
    const { productId } = req.params;
    const removed = dataStore.removeFromCart(productId);
    if (!removed) {
      return res.status(404).json({ error: 'Cart item not found' });
    }
    res.json({ cart: dataStore.getCart() });
  } catch (err) {
    next(err);
  }
});

module.exports = router;
