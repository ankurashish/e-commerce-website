const express = require('express');
const dataStore = require('../store/dataStore');

const router = express.Router();

router.get('/', (req, res, next) => {
  try {
    const products = dataStore.getProducts();
    res.json(products);
  } catch (err) {
    next(err);
  }
});

module.exports = router;
