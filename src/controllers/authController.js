const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');
const { sendResponse } = require('../utils/response');
const auth = require('../middlewares/auth');
const { comparePassword } = require('../utils/password');
const { signToken } = require('../utils/jwt');
const { findUserByEmail, findUserById } = require('../services/userService');

const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  const user = await findUserByEmail(email);
  if (!user) throw new AppError('Email atau password salah', 401);
  const valid = await comparePassword(password, user.password);
  if (!valid) throw new AppError('Email atau password salah', 401);
  const token = signToken({ user_id: user.id, role: user.role, email: user.email, name: user.name });
  return sendResponse(res, 200, 'success', 'Login berhasil', {
    token,
    user: await findUserById(user.id),
  });
});

const logout = asyncHandler(async (req, res) => {
  auth.revokeToken(req.token);
  return sendResponse(res, 200, 'success', 'Logout berhasil', null);
});

const me = asyncHandler(async (req, res) => {
  const user = await findUserById(req.user.user_id);
  return sendResponse(res, 200, 'success', 'Profil pengguna', user);
});

module.exports = { login, logout, me };
