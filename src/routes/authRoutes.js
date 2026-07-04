const router = require('express').Router();
const { register, login, logout, me } = require('../controllers/authController');
const auth = require('../middlewares/auth');

/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     tags: [Auth]
 *     summary: Registrasi akun umum
 *     description: Membuat akun baru dengan role `umum`.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *                 example: Budi Santoso
 *               email:
 *                 type: string
 *                 example: budi@example.com
 *               password:
 *                 type: string
 *                 example: password123
 *               profile_photo:
 *                 type: string
 *                 example: https://example.com/photo.jpg
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 * /api/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login user
 *     description: Login menggunakan email dan password untuk mendapatkan JWT.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [email, password]
 *             properties:
 *               email:
 *                 type: string
 *                 example: admin@pinjamin.local
 *               password:
 *                 type: string
 *                 example: password123
 *     responses:
 *       200:
 *         description: Login berhasil
 * /api/logout:
 *   post:
 *     tags: [Auth]
 *     summary: Logout user aktif
 *     description: Menghancurkan token dari sesi berjalan.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Logout berhasil
 * /api/me:
 *   get:
 *     tags: [Auth]
 *     summary: Ambil profil user saat ini
 *     description: Mengembalikan profil berdasarkan JWT yang sedang aktif.
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Profil berhasil diambil
 */
router.post('/register', register);
router.post('/login', login);
router.post('/logout', auth(), logout);
router.get('/me', auth(), me);

module.exports = router;
