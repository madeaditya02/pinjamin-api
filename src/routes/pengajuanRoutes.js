const router = require('express').Router();
const auth = require('../middlewares/auth');
const { createUpload } = require('../middlewares/upload');
const { store, me, detailMe, organizationDetail, organizationList, statusUpdate, returnBorrow } = require('../controllers/pengajuanController');

const uploadSurat = createUpload('surat');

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
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             required: [jenis, tanggal_mulai, tanggal_selesai, waktu_mulai, waktu_selesai, alasan, surat_pengajuan, items]
 *             properties:
 *               jenis:
 *                 type: string
 *                 example: peminjaman
 *               tanggal_mulai:
 *                 type: string
 *                 format: date
 *                 example: 2026-07-10
 *               tanggal_selesai:
 *                 type: string
 *                 format: date
 *                 example: 2026-07-12
 *               waktu_mulai:
 *                 type: string
 *                 example: "08:00:00"
 *               waktu_selesai:
 *                 type: string
 *                 example: "12:00:00"
 *               alasan:
 *                 type: string
 *                 example: Kegiatan seminar jurusan
 *               surat_pengajuan:
 *                 type: string
 *                 format: binary
 *               items:
 *                 type: string
 *                 description: JSON string array of items
 *                 example: "[{\"inventaris_id\":5,\"jumlah_dipinjam\":2}]"
 *     responses:
 *       201:
 *         description: Pengajuan berhasil dibuat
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
 *                         id: { type: integer, example: 10 }
 *                         user_id: { type: integer, example: 3 }
 *                         jenis: { type: string, example: peminjaman }
 *                         status: { type: string, example: pending }
 *                         tanggal_mulai: { type: string, format: date, example: 2026-07-10 }
 *                         tanggal_selesai: { type: string, format: date, example: 2026-07-12 }
 *                         waktu_mulai: { type: string, example: "08:00:00" }
 *                         waktu_selesai: { type: string, example: "12:00:00" }
 *                         alasan: { type: string, example: Kegiatan seminar jurusan }
 *                         durasi_sewa: { type: integer, example: 2 }
 *                         total_biaya: { type: number, example: 500000 }
 *                         surat_pengajuan: { type: string, example: /uploads/surat/1700000000000_surat.pdf }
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
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         id: { type: integer, example: 10 }
 *                         user_id: { type: integer, example: 3 }
 *                         jenis: { type: string, example: peminjaman }
 *                         status: { type: string, example: pending }
 *                         tanggal_mulai: { type: string, format: date, example: 2026-07-10 }
 *                         tanggal_selesai: { type: string, format: date, example: 2026-07-12 }
 *                         waktu_mulai: { type: string, example: "08:00:00" }
 *                         waktu_selesai: { type: string, example: "12:00:00" }
 *                         alasan: { type: string, example: Kegiatan seminar jurusan }
 *                         durasi_sewa: { type: integer, example: 2 }
 *                         total_biaya: { type: number, example: 500000 }
 *                         surat_pengajuan: { type: string, example: /uploads/surat/1700000000000_surat.pdf }
 *                         items:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               id: { type: integer, example: 12 }
 *                               inventaris_id: { type: integer, example: 5 }
 *                               jumlah_dipinjam: { type: integer, example: 2 }
 *                               nama_inventaris: { type: string, example: Kamera Canon }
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
 *       - in: query
 *         name: page
 *         schema: { type: integer, example: 1 }
 *       - in: query
 *         name: limit
 *         schema: { type: integer, example: 10 }
 *     responses:
 *       200:
 *         description: OK
 * /api/organisasi/pengajuan/{id}:
 *   get:
 *     tags: [Pengajuan]
 *     summary: Detail pengajuan organisasi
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
 *               allOf:
 *                 - $ref: '#/components/schemas/ApiResponse'
 *                 - type: object
 *                   properties:
 *                     data:
 *                       type: object
 *                       properties:
 *                         id: { type: integer, example: 10 }
 *                         user_id: { type: integer, example: 3 }
 *                         user_name: { type: string, example: Budi Santoso }
 *                         jenis: { type: string, example: peminjaman }
 *                         status: { type: string, example: approved }
 *                         tanggal_mulai: { type: string, format: date, example: 2026-07-10 }
 *                         tanggal_selesai: { type: string, format: date, example: 2026-07-12 }
 *                         waktu_mulai: { type: string, example: "08:00:00" }
 *                         waktu_selesai: { type: string, example: "12:00:00" }
 *                         alasan: { type: string, example: Kegiatan seminar jurusan }
 *                         durasi_sewa: { type: integer, example: 2 }
 *                         total_biaya: { type: number, example: 500000 }
 *                         surat_pengajuan: { type: string, example: /uploads/surat/1700000000000_surat.pdf }
 *                         approved_by_name: { type: string, example: Admin Fakultas }
 *                         items:
 *                           type: array
 *                           items:
 *                             type: object
 *                             properties:
 *                               id: { type: integer, example: 12 }
 *                               inventaris_id: { type: integer, example: 5 }
 *                               jumlah_dipinjam: { type: integer, example: 2 }
 *                               nama_inventaris: { type: string, example: Kamera Canon }
 *                               gambar_inventaris: { type: string, example: /uploads/inventaris/kamera.jpg }
 *                               deskripsi_inventaris: { type: string, example: Kamera untuk dokumentasi kegiatan }
 *                               jumlah_inventaris: { type: integer, example: 3 }
 *                               harga_inventaris: { type: number, example: 2500000 }
 *                               kondisi: { type: string, example: baik }
 *                               kategori_inventaris_id: { type: integer, example: 1 }
 *                               organisasi_id: { type: integer, example: 2 }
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
 *                   required: [inventaris_id]
 *                   properties:
 *                     inventaris_id: { type: integer, example: 5 }
 *     responses:
 *       200:
 *         description: OK
 */
router.post('/pengajuan', auth(), uploadSurat.single('surat_pengajuan'), store);
router.get('/pengajuan/me', auth(), me);
router.get('/pengajuan/me/:id', auth(), detailMe);
router.get('/organisasi/pengajuan', auth('organisasi'), organizationList);
router.get('/organisasi/pengajuan/:id', auth('organisasi'), organizationDetail);
router.put('/organisasi/pengajuan/:id/status', auth('organisasi'), statusUpdate);
router.post('/organisasi/pengajuan/:id/return', auth('organisasi'), returnBorrow);

module.exports = router;
