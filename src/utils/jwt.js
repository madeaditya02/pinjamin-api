const jwt = require('jsonwebtoken');
const { jwtSecret } = require('../config/env');

const signToken = (payload, expiresIn = '1d') => jwt.sign(payload, jwtSecret, { expiresIn });
const verifyToken = (token) => jwt.verify(token, jwtSecret);

module.exports = { signToken, verifyToken };
