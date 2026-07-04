const router = require('express').Router();
const { login, logout, me } = require('../controllers/authController');
const auth = require('../middlewares/auth');

/**
 * @swagger
 * /api/login:
 *   post:
 *     tags: [Auth]
 *     summary: Login user
 *     requestBody:
 *       required: true
 *     responses:
 *       200:
 *         description: Success
 */
router.post('/login', login);
router.post('/logout', auth(), logout);
router.get('/me', auth(), me);

module.exports = router;
