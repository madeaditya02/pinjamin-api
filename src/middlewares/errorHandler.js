const { sendResponse } = require('../utils/response');

module.exports = (err, req, res, next) => {
  const statusCode = err.statusCode || 500;
  const message = err.message || 'Internal Server Error';
  return sendResponse(res, statusCode, 'error', message, null);
};
