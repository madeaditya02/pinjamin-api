const router = require('express').Router();
const auth = require('../middlewares/auth');
const { store, me, detailMe, organizationList, statusUpdate, returnBorrow } = require('../controllers/pengajuanController');

/**
 * @swagger
 * /api/pengajuan:
 *   post:
 *     tags: [Pengajuan]
 *     summary: Ajukan peminjaman baru
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [jenis, tanggal_mulai, tanggal_selesai, waktu_mulai, waktu_selesai, alasan, durasi_sewa, total_biaya, surat_pengajuan, items]
 *             properties:
 *               jenis: { type: string, example: peminjaman }
 *               tanggal_mulai: { type: string, format: date, example: 2026-07-10 }
 *               tanggal_selesai: { type: string, format: date, example: 2026-07-12 }
 *               waktu_mulai: { type: string, example: "08:00:00" }
 *               waktu_selesai: { type: string, example: "12:00:00" }
 *               alasan: { type: string, example: Kegiatan seminar jurusan }
 *               durasi_sewa: { type: integer, example: 3 }
 *               total_biaya: { type: number, example: 150000 }
 *               surat_pengajuan: { type: string, example: /uploads/surat.pdf }
 *               items:
 *                 type: array
 *                 items:
 *                   $ref: '#/components/schemas/PengajuanItem'
 *     responses:
 *       201:
 *         description: Berhasil
 *         content:
 *           application/json:
 *             schema:
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       $ref: '#/components/schemas/Pengajuan'
 * /api/pengajuan/me:
 *   get:
 *     tags: [Pengajuan]
 *     summary: Riwayat peminjaman saya
 *     security:
 *       - bearerAuth: []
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
 *                             $ref: '#/components/schemas/Pengajuan'
 *                         pagination:
 *                           $ref: '#/components/schemas/PaginationMeta'
 * /api/pengajuan/me/{id}:
 *   get:
 *     tags: [Pengajuan]
 *     summary: Detail riwayat peminjaman
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 10 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 * /api/organisasi/pengajuan:
 *   get:
 *     tags: [Pengajuan]
 *     summary: Daftar pengajuan masuk ke organisasi
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: status
 *         schema: { type: string, example: pending }
 *       - in: query
 *         name: search
 *         schema: { type: string, example: budi }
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
 *                             $ref: '#/components/schemas/Pengajuan'
 *                         pagination:
 *                           $ref: '#/components/schemas/PaginationMeta'
 * /api/organisasi/pengajuan/{id}/status:
 *   put:
 *     tags: [Pengajuan]
 *     summary: Approve / reject pengajuan
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 10 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [status, approved_by]
 *             properties:
 *               status: { type: string, example: approved }
 *               approved_by: { type: integer, example: 2 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 * /api/organisasi/pengajuan/{id}/return:
 *   post:
 *     tags: [Pengajuan]
 *     summary: Proses pengembalian
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 10 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [items]
 *             properties:
 *               items:
 *                 type: array
 *                 items:
 *                   type: object
 *                   properties:
 *                     inventaris_id: { type: integer, example: 5 }
 *                     jumlah_dikembalikan: { type: integer, example: 2 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.post('/pengajuan', auth(), store);
router.get('/pengajuan/me', auth(), me);
router.get('/pengajuan/me/:id', auth(), detailMe);
router.get('/organisasi/pengajuan', auth('organisasi'), organizationList);
router.put('/organisasi/pengajuan/:id/status', auth('organisasi'), statusUpdate);
router.post('/organisasi/pengajuan/:id/return', auth('organisasi'), returnBorrow);

module.exports = router;
