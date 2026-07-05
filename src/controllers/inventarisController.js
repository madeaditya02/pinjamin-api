const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');
const { sendResponse } = require('../utils/response');
const { getPagination } = require('../utils/pagination');
const { listInventaris, countInventaris, findAvailableInventaris, countAvailableInventaris, createInventaris, updateInventaris, deleteInventaris, getInventarisByOrg, getInventarisById } = require('../services/inventarisService');

const available = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const filter = { organisasi_id: req.query.organisasi_id, tanggal_mulai: req.query.tanggal_mulai, tanggal_selesai: req.query.tanggal_selesai, search: req.query.search };
  if (!filter.tanggal_mulai || !filter.tanggal_selesai) throw new AppError('tanggal_mulai dan tanggal_selesai wajib diisi', 422);
  const data = await findAvailableInventaris({ ...filter, limit, offset });
  const total = await countAvailableInventaris(filter);
  return sendResponse(res, 200, 'success', 'Barang tersedia', { data, pagination: { page, limit, total } });
});

const listOrgInventaris = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const data = await listInventaris({ ...req.query, limit, offset, organisasi_id: req.user.user_id });
  // const data = await listInventaris({ ...req.query, limit, offset });
  // const total = await countInventaris(req.query);
  const total = await countInventaris({ ...req.query, organisasi_id: req.user.user_id });
  return sendResponse(res, 200, 'success', 'Daftar inventaris', { data, pagination: { page, limit, total } });
});

const orgAvailable = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const data = await findAvailableInventaris({ ...req.query, organisasi_id: req.params.organisasi_id, limit, offset });
  const total = await countAvailableInventaris({ ...req.query, organisasi_id: req.params.organisasi_id });
  return sendResponse(res, 200, 'success', 'Barang tersedia organisasi', { data, pagination: { page, limit, total } });
});

const detail = asyncHandler(async (req, res) => {
  const data = await getInventarisById(req.params.id);
  if (!data) throw new AppError('Inventaris tidak ditemukan', 404);
  return sendResponse(res, 200, 'success', 'Detail inventaris', data);
});

const store = asyncHandler(async (req, res) => {
  const payload = { ...req.body, organisasi_id: req.user.user_id, gambar_inventaris: req.file ? `${process.env.APP_URL}/uploads/inventaris/${req.file.filename}` : req.body.gambar_inventaris };
  const data = await createInventaris(payload);
  return sendResponse(res, 201, 'success', 'Inventaris berhasil ditambahkan', data);
});

const update = asyncHandler(async (req, res) => {
  const payload = { ...req.body, gambar_inventaris: req.file ? `${process.env.APP_URL}/uploads/inventaris/${req.file.filename}` : req.body.gambar_inventaris };
  const data = await updateInventaris(req.params.id, payload);
  return sendResponse(res, 200, 'success', 'Inventaris berhasil diubah', data);
});

const destroy = asyncHandler(async (req, res) => {
  await deleteInventaris(req.params.id);
  return sendResponse(res, 200, 'success', 'Inventaris berhasil dihapus', null);
});

module.exports = { available, listOrgInventaris, orgAvailable, detail, store, update, destroy };
