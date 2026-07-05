const router = require('express').Router();
const auth = require('../middlewares/auth');
const { createUpload } = require('../middlewares/upload');
const { listOrgInventaris, detail, store, update, destroy } = require('../controllers/inventarisController');

const uploadInventaris = createUpload('inventaris');

/**
 * @swagger
 * /api/organisasi/inventaris:
 *   get:
 *     tags: [Inventaris]
 *     summary: Katalog inventaris milik organisasi
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: kategori_inventaris_id
 *         schema: { type: integer, example: 1 }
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
 *   post:
 *     tags: [Inventaris]
 *     summary: Tambah inventaris
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [kategori_inventaris_id, nama_inventaris, deskripsi_inventaris, jumlah_inventaris, harga_inventaris, kondisi]
 *             properties:
 *               kategori_inventaris_id: { type: integer, example: 1 }
 *               nama_inventaris: { type: string, example: Kamera Canon }
 *               deskripsi_inventaris: { type: string, example: Kamera untuk dokumentasi kegiatan }
 *               jumlah_inventaris: { type: integer, example: 3 }
 *               harga_inventaris: { type: number, example: 2500000 }
 *               kondisi: { type: string, example: baik }
 *               gambar_inventaris:
 *                 type: string
 *                 format: binary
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
 *                       $ref: '#/components/schemas/Inventaris'
 * /api/organisasi/inventaris/{id}:
 *   put:
 *     tags: [Inventaris]
 *     summary: Ubah inventaris
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 5 }
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               kategori_inventaris_id: { type: integer, example: 1 }
 *               nama_inventaris: { type: string, example: Kamera Canon }
 *               deskripsi_inventaris: { type: string, example: Kamera untuk dokumentasi kegiatan }
 *               jumlah_inventaris: { type: integer, example: 3 }
 *               harga_inventaris: { type: number, example: 2500000 }
 *               kondisi: { type: string, example: baik }
 *               gambar_inventaris:
 *                 type: string
 *                 format: binary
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
 *                       $ref: '#/components/schemas/Inventaris'
 *   delete:
 *     tags: [Inventaris]
 *     summary: Hapus inventaris
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 5 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.get('/organisasi/inventaris', auth('organisasi'), listOrgInventaris);
router.post('/organisasi/inventaris', auth('organisasi'), uploadInventaris.single('gambar_inventaris'), store);
router.get('/organisasi/inventaris/:id', auth('organisasi'), detail);
router.put('/organisasi/inventaris/:id', auth('organisasi'), uploadInventaris.single('gambar_inventaris'), update);
router.delete('/organisasi/inventaris/:id', auth('organisasi'), destroy);

module.exports = router;
