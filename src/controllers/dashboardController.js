const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/response');
const { query } = require('../services/sql');

const umumDashboard = asyncHandler(async (req, res) => {
  const active = await query("SELECT COUNT(*)::int AS total FROM pengajuan WHERE user_id = $1 AND status IN ('approved', 'pending', 'overdue')", [req.user.user_id]);
  const pending = await query("SELECT COUNT(*)::int AS total FROM pengajuan WHERE user_id = $1 AND status = 'pending'", [req.user.user_id]);
  return sendResponse(res, 200, 'success', 'Dashboard umum', { aktif: active.rows[0].total, pending: pending.rows[0].total });
});

const orgDashboard = asyncHandler(async (req, res) => {
  const incoming = await query(`
    SELECT COUNT(DISTINCT p.id)::int AS total
    FROM pengajuan p
    JOIN pengajuan_inventaris pi ON pi.pengajuan_id = p.id
    JOIN inventaris i ON i.id = pi.inventaris_id
    WHERE i.organisasi_id = $1 AND p.status = 'pending'
  `, [req.user.user_id]);
  const borrowed = await query(`
    SELECT COALESCE(SUM(pi.jumlah_dipinjam), 0)::int AS total
    FROM pengajuan p
    JOIN pengajuan_inventaris pi ON pi.pengajuan_id = p.id
    JOIN inventaris i ON i.id = pi.inventaris_id
    WHERE i.organisasi_id = $1 AND p.status = 'approved'
  `, [req.user.user_id]);
  const totalItems = await query('SELECT COALESCE(SUM(jumlah_inventaris),0)::int AS total FROM inventaris WHERE organisasi_id = $1', [req.user.user_id]);
  return sendResponse(res, 200, 'success', 'Dashboard organisasi', { permintaan_masuk: incoming.rows[0].total, barang_dipinjam: borrowed.rows[0].total, total_barang: totalItems.rows[0].total });
});

const adminDashboard = asyncHandler(async (req, res) => {
  const users = await query("SELECT COUNT(*)::int AS total FROM users");
  const inventaris = await query("SELECT COUNT(*)::int AS total FROM inventaris");
  const pengajuan = await query("SELECT COUNT(*)::int AS total FROM pengajuan");
  return sendResponse(res, 200, 'success', 'Dashboard admin', { total_user: users.rows[0].total, total_inventaris: inventaris.rows[0].total, total_pengajuan: pengajuan.rows[0].total });
});

module.exports = { umumDashboard, orgDashboard, adminDashboard };
