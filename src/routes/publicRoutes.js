const router = require('express').Router();
const { getPagination } = require('../utils/pagination');
const { sendResponse } = require('../utils/response');
const asyncHandler = require('../utils/asyncHandler');
const { query } = require('../services/sql');
const { available, orgAvailable } = require('../controllers/inventarisController');
const auth = require('../middlewares/auth');

/**
 * @swagger
 * /api/organisasi:
 *   get:
 *     tags: [Public]
 *     summary: Daftar user role organisasi
 *     description: Mengambil daftar pengguna dengan role `organisasi` dengan pagination.
 *     parameters:
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 10 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         data:
 *                           type: array
 *                           items:
 *                             $ref: '#/components/schemas/User'
 *                         pagination:
 *                           $ref: '#/components/schemas/PaginationMeta'
 * /api/inventaris/available:
 *   get:
 *     tags: [Public]
 *     summary: Inventaris yang tersedia
 *     description: Mengecek stok inventaris yang tidak bentrok jadwal pada rentang tanggal tertentu.
 *     parameters:
 *       - in: query
 *         name: organisasi_id
 *         schema: { type: integer, example: 2 }
 *       - in: query
 *         name: tanggal_mulai
 *         required: true
 *         schema: { type: string, format: date, example: 2026-07-10 }
 *       - in: query
 *         name: tanggal_selesai
 *         required: true
 *         schema: { type: string, format: date, example: 2026-07-12 }
 *       - in: query
 *         name: search
 *         schema: { type: string, example: kamera }
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 10 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         data:
 *                           type: array
 *                           items:
 *                             $ref: '#/components/schemas/Inventaris'
 *                         pagination:
 *                           $ref: '#/components/schemas/PaginationMeta'
 * /api/organisasi/{organisasi_id}/inventaris/available:
 *   get:
 *     tags: [Public]
 *     summary: Inventaris tersedia dari organisasi tertentu
 *     parameters:
 *       - in: path
 *         name: organisasi_id
 *         required: true
 *         schema: { type: integer, example: 2 }
 *       - in: query
 *         name: tanggal_mulai
 *         required: true
 *         schema: { type: string, format: date, example: 2026-07-10 }
 *       - in: query
 *         name: tanggal_selesai
 *         required: true
 *         schema: { type: string, format: date, example: 2026-07-12 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         data:
 *                           type: array
 *                           items:
 *                             $ref: '#/components/schemas/Inventaris'
 *                         pagination:
 *                           $ref: '#/components/schemas/PaginationMeta'
 */
router.get('/organisasi', auth(), asyncHandler(async (req, res) => {
  const { page, limit, offset } = getPagination(req.query);
  const rows = await query("SELECT id, name, role, email, profile_photo FROM users WHERE role = 'organisasi' AND id != $1 ORDER BY id DESC LIMIT $2 OFFSET $3", [req.user.user_id, limit, offset]);
  const total = await query("SELECT COUNT(*)::int AS total FROM users WHERE role = 'organisasi'");
  return sendResponse(res, 200, 'success', 'Daftar organisasi', { data: rows.rows, pagination: { page, limit, total: total.rows[0].total } });
}));

router.get('/inventaris/available', auth(), available);
router.get('/organisasi/:organisasi_id/inventaris/available', auth(), orgAvailable);

module.exports = router;
