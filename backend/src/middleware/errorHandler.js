const { NODE_ENV } = require('../config');

const errorHandler = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal server error';
  const response = {
    error: message,
    ...(err.details && Object.keys(err.details).length > 0 && { details: err.details }),
  };
  if (NODE_ENV === 'development' && statusCode === 500) {
    response.stack = err.stack;
  }
  res.status(statusCode).json(response);
};

module.exports = { errorHandler };
