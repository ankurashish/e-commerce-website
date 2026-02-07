const createValidationError = (message, details = {}) => {
  const err = new Error(message);
  err.statusCode = 400;
  err.details = details;
  return err;
};

const validateCartItem = (req, res, next) => {
  const { productId, quantity } = req.body;
  if (!productId || typeof productId !== 'string') {
    return next(createValidationError('productId is required and must be a string'));
  }
  if (quantity !== undefined) {
    const q = Number(quantity);
    if (Number.isNaN(q) || q < 1 || !Number.isInteger(q)) {
      return next(createValidationError('quantity must be a positive integer'));
    }
  }
  next();
};

const validateCartUpdate = (req, res, next) => {
  const { quantity } = req.body;
  const q = Number(quantity);
  if (quantity === undefined || Number.isNaN(q) || q < 0 || !Number.isInteger(q)) {
    return next(createValidationError('quantity must be a non-negative integer'));
  }
  next();
};

module.exports = {
  validateCartItem,
  validateCartUpdate,
  createValidationError,
};
