const { verifyToken } = require('../utils/jwt');
const AppError = require('../utils/appError');

const revokedTokens = new Set();

const authMiddleware = (requireRole = null) => {
  return (req, res, next) => {
    const header = req.headers.authorization || '';
    const [scheme, token] = header.split(' ');

    if (scheme !== 'Bearer' || !token) {
      return next(new AppError('Unauthorized', 401));
    }

    if (revokedTokens.has(token)) {
      return next(new AppError('Token has been logged out', 401));
    }

    try {
      const payload = verifyToken(token);
      req.user = payload;
      req.token = token;

      if (requireRole && payload.role !== requireRole && payload.role !== 'admin') {
        return next(new AppError('Forbidden', 403));
      }

      next();
    } catch (error) {
      next(new AppError('Invalid token', 401));
    }
  };
};

authMiddleware.revokeToken = (token) => revokedTokens.add(token);

module.exports = authMiddleware;
