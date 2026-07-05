const asyncHandler = require('../utils/asyncHandler');
const AppError = require('../utils/appError');
const { sendResponse } = require('../utils/response');
const { getPagination } = require('../utils/pagination');
const { createPengajuan, listPengajuanMe, countPengajuanMe, getPengajuanById, getPengajuanOrganisasiDetail, listPengajuanOrganisasi, countPengajuanOrganisasi, updatePengajuanStatus, returnPengajuan } = require('../services/pengajuanService');

const parseItems = (items) => {
  if (Array.isArray(items)) return items;
  if (typeof items === 'string') {
    try {
      const parsed = JSON.parse(items);
      return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
      return [];
    }
  }
  return [];
};

const store = asyncHandler(async (req, res) => {
  const payload = req.body;
  const items = parseItems(payload.items);
  if (items.length === 0) throw new AppError('items wajib diisi', 422);
  if (!req.file) throw new AppError('surat_pengajuan wajib diupload', 422);
  const data = await createPengajuan({
    ...payload,
    items,
    user_id: req.user.user_id,
    status: 'pending',
    surat_pengajuan: `${process.env.APP_URL}/uploads/surat/${req.file.filename}`,
  });
  return sendResponse(res, 201, 'success', 'Pengajuan berhasil dibuat', data);
});

const me = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const data = await listPengajuanMe({ user_id: req.user.user_id, limit, offset });
  const total = await countPengajuanMe(req.user.user_id);
  return sendResponse(res, 200, 'success', 'Riwayat pengajuan', { data, pagination: { page, limit, total } });
});

const detailMe = asyncHandler(async (req, res) => {
  const data = await getPengajuanById(req.params.id);
  return sendResponse(res, 200, 'success', 'Detail pengajuan', data);
});

const organizationDetail = asyncHandler(async (req, res) => {
  const data = await getPengajuanOrganisasiDetail(req.params.id, req.user.user_id);
  return sendResponse(res, 200, 'success', 'Detail pengajuan organisasi', data);
});

const organizationList = asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const filter = { organisasi_id: req.user.user_id, status: req.query.status, search: req.query.search, limit, offset };
  const data = await listPengajuanOrganisasi(filter);
  const total = await countPengajuanOrganisasi(filter);
  return sendResponse(res, 200, 'success', 'Daftar pengajuan organisasi', { data, pagination: { page, limit, total } });
});

const statusUpdate = asyncHandler(async (req, res) => {
  const data = await updatePengajuanStatus(req.params.id, { status: req.body.status, approved_by: req.body.approved_by });
  return sendResponse(res, 200, 'success', 'Status pengajuan diperbarui', data);
});

const returnBorrow = asyncHandler(async (req, res) => {
  await returnPengajuan(req.params.id, req.body.items || []);
  return sendResponse(res, 200, 'success', 'Pengembalian berhasil diproses', null);
});

module.exports = { store, me, detailMe, organizationDetail, organizationList, statusUpdate, returnBorrow };
