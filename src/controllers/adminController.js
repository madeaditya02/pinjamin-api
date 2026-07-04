const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/response');
const { getPagination } = require('../utils/pagination');
const { listUsers, countUsers, createUser, updateUser, deleteUser } = require('../services/userService');

const indexUsers = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const data = await listUsers({ limit, offset, role: req.query.role });
  const total = await countUsers({ role: req.query.role });
  return sendResponse(res, 200, 'success', 'Daftar user', { data, pagination: { page, limit, total } });
});

const storeUser = asyncHandler(async (req, res) => {
  const data = await createUser(req.body);
  return sendResponse(res, 201, 'success', 'User berhasil ditambahkan', data);
});

const updateUserController = asyncHandler(async (req, res) => {
  const data = await updateUser(req.params.id, req.body);
  return sendResponse(res, 200, 'success', 'User berhasil diubah', data);
});

const destroyUser = asyncHandler(async (req, res) => {
  await deleteUser(req.params.id);
  return sendResponse(res, 200, 'success', 'User berhasil dihapus', null);
});

module.exports = { indexUsers, storeUser, updateUserController, destroyUser };
