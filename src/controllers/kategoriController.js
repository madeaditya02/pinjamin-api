const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/response');
const AppError = require('../utils/appError');
const { getPagination } = require('../utils/pagination');
const { listKategori, countKategori, createKategori, updateKategori, deleteKategori } = require('../services/kategoriService');

const index = asyncHandler(async (req, res) => {
  const data = await listKategori();
  return sendResponse(res, 200, 'success', 'Daftar kategori', data);
});

const store = asyncHandler(async (req, res) => {
  const { nama_kategori } = req.body;
  if (!nama_kategori) throw new AppError('nama_kategori wajib diisi', 422);
  const data = await createKategori(nama_kategori);
  return sendResponse(res, 201, 'success', 'Kategori berhasil ditambahkan', data);
});

const update = asyncHandler(async (req, res) => {
  const data = await updateKategori(req.params.id, req.body.nama_kategori);
  return sendResponse(res, 200, 'success', 'Kategori berhasil diubah', data);
});

const destroy = asyncHandler(async (req, res) => {
  await deleteKategori(req.params.id);
  return sendResponse(res, 200, 'success', 'Kategori berhasil dihapus', null);
});

module.exports = { index, store, update, destroy };
