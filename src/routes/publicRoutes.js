const router = require('express').Router();
const { getPagination } = require('../utils/pagination');
const { sendResponse } = require('../utils/response');
const asyncHandler = require('../utils/asyncHandler');
const { query } = require('../services/sql');
const { available, orgAvailable } = require('../controllers/inventarisController');

router.get('/organisasi', asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const rows = await query("SELECT id, name, role, email, profile_photo FROM users WHERE role = 'organisasi' ORDER BY id DESC LIMIT $1 OFFSET $2", [limit, offset]);
  const total = await query("SELECT COUNT(*)::int AS total FROM users WHERE role = 'organisasi'");
  return sendResponse(res, 200, 'success', 'Daftar organisasi', { data: rows.rows, pagination: { page, limit, total: total.rows[0].total } });
}));

router.get('/inventaris/available', available);
router.get('/organisasi/:organisasi_id/inventaris/available', orgAvailable);

module.exports = router;
