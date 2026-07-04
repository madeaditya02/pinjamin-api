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
 *             $ref: '#/components/schemas/RegisterRequest'
 *     responses:
 *       201:
 *         description: Registrasi berhasil
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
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
 *             $ref: '#/components/schemas/LoginRequest'
 *     responses:
 *       200:
 *         description: Login berhasil
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/AuthLoginResponse'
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
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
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
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.post('/register', register);
router.post('/login', login);
router.post('/logout', auth(), logout);
router.get('/me', auth(), me);

module.exports = router;
