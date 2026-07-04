const router = require('express').Router();
const auth = require('../middlewares/auth');
const { umumDashboard, orgDashboard, adminDashboard } = require('../controllers/dashboardController');

/**
 * @swagger
 * /api/umum/dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Dashboard umum
 *     security:
 *       - bearerAuth: []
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
 *                         aktif: { type: integer, example: 2 }
 *                         pending: { type: integer, example: 1 }
 * /api/organisasi/dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Dashboard organisasi
 *     security:
 *       - bearerAuth: []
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
 *                         permintaan_masuk: { type: integer, example: 5 }
 *                         barang_dipinjam: { type: integer, example: 8 }
 *                         total_barang: { type: integer, example: 20 }
 * /api/admin/dashboard:
 *   get:
 *     tags: [Dashboard]
 *     summary: Dashboard admin
 *     security:
 *       - bearerAuth: []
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
 *                         total_user: { type: integer, example: 3 }
 *                         total_inventaris: { type: integer, example: 12 }
 *                         total_pengajuan: { type: integer, example: 7 }
 */
router.get('/umum/dashboard', auth(), umumDashboard);
router.get('/organisasi/dashboard', auth('organisasi'), orgDashboard);
router.get('/admin/dashboard', auth('admin'), adminDashboard);

module.exports = router;
