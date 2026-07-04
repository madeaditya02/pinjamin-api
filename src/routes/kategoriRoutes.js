const router = require('express').Router();
const auth = require('../middlewares/auth');
const { index, store, update, destroy } = require('../controllers/kategoriController');

/**
 * @swagger
 * /api/kategori:
 *   get:
 *     tags: [Reference]
 *     summary: Daftar kategori inventaris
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
 *                             $ref: '#/components/schemas/Kategori'
 * /api/admin/kategori:
 *   post:
 *     tags: [Admin]
 *     summary: Tambah kategori
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nama_kategori]
 *             properties:
 *               nama_kategori: { type: string, example: Elektronik }
 *     responses:
 *       201:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Kategori'
 * /api/admin/kategori/{id}:
 *   put:
 *     tags: [Admin]
 *     summary: Ubah kategori
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 1 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [nama_kategori]
 *             properties:
 *               nama_kategori: { type: string, example: Alat Tulis }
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
 *                       $ref: '#/components/schemas/Kategori'
 *   delete:
 *     tags: [Admin]
 *     summary: Hapus kategori
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 1 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.get('/kategori', index);
router.post('/admin/kategori', auth('admin'), store);
router.put('/admin/kategori/:id', auth('admin'), update);
router.delete('/admin/kategori/:id', auth('admin'), destroy);

module.exports = router;
