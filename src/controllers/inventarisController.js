const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');
const { sendResponse } = require('../utils/response');
const { getPagination } = require('../utils/pagination');
const { put, del } = require('@vercel/blob');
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
  try {
    let gambarUrl = req.body.gambar_inventaris || null;
    if (req.file) {
      const safeName = req.file.originalname.replace(/[^a-z0-9._-]/gi, '_');
      const blob = await put(`inventaris/${Date.now()}-${safeName}`, req.file.buffer, {
        access: 'public',
        contentType: req.file.mimetype,
      });
      gambarUrl = blob.url;
    }

    const payload = { ...req.body, organisasi_id: req.user.user_id, gambar_inventaris: gambarUrl };
    const data = await createInventaris(payload);
    return sendResponse(res, 201, 'success', 'Inventaris berhasil ditambahkan', data);
  } catch (error) {
    throw error;
  }
});

const update = asyncHandler(async (req, res) => {
  try {
    const existing = await getInventarisById(req.params.id);
    if (!existing) throw new AppError('Inventaris tidak ditemukan', 404);

    let gambarUrl = existing.gambar_inventaris;
    if (req.file) {
      const safeName = req.file.originalname.replace(/[^a-z0-9._-]/gi, '_');
      const blob = await put(`inventaris/${Date.now()}-${safeName}`, req.file.buffer, {
        access: 'public',
        contentType: req.file.mimetype,
      });
      gambarUrl = blob.url;

      if (existing.gambar_inventaris) {
        try {
          await del(existing.gambar_inventaris);
        } catch (error) {
          console.error('Failed to delete old inventaris blob:', error);
        }
      }
    }

    const payload = { ...req.body, gambar_inventaris: gambarUrl };
    const data = await updateInventaris(req.params.id, payload);
    return sendResponse(res, 200, 'success', 'Inventaris berhasil diubah', data);
  } catch (error) {
    throw error;
  }
});

const destroy = asyncHandler(async (req, res) => {
  try {
    const existing = await getInventarisById(req.params.id);
    if (!existing) throw new AppError('Inventaris tidak ditemukan', 404);

    await deleteInventaris(req.params.id);

    if (existing.gambar_inventaris) {
      try {
        await del(existing.gambar_inventaris);
      } catch (error) {
        console.error('Failed to delete inventaris blob:', error);
      }
    }

    return sendResponse(res, 200, 'success', 'Inventaris berhasil dihapus', null);
  } catch (error) {
    throw error;
  }
});

module.exports = { available, listOrgInventaris, orgAvailable, detail, store, update, destroy };
