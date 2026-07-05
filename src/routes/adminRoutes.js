const router = require('express').Router();
const auth = require('../middlewares/auth');
const { indexUsers, showUser, storeUser, updateUserController, destroyUser } = require('../controllers/adminController');

/**
 * @swagger
 * /api/admin/users:
 *   get:
 *     tags: [Admin]
 *     summary: Daftar seluruh user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: role
 *         schema: { type: string, example: umum }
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
 *   post:
 *     tags: [Admin]
 *     summary: Tambah user
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, role, email, password]
 *             properties:
 *               name: { type: string, example: User Baru }
 *               role: { type: string, example: umum }
 *               email: { type: string, example: user@example.com }
 *               password: { type: string, example: password123 }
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
 *                       $ref: '#/components/schemas/User'
 * /api/admin/users/{id}:
 *   put:
 *     tags: [Admin]
 *     summary: Edit user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 3 }
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name: { type: string, example: User Baru }
 *               role: { type: string, example: organisasi }
 *               email: { type: string, example: user@example.com }
 *               password: { type: string, example: password123 }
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
 *                       $ref: '#/components/schemas/User'
 *   delete:
 *     tags: [Admin]
 *     summary: Hapus user
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema: { type: integer, example: 3 }
 *     responses:
 *       200:
 *         description: OK
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ApiResponse'
 */
router.get('/admin/users', auth('admin'), indexUsers);
router.get('/admin/users/:id', auth('admin'), showUser);
router.post('/admin/users', auth('admin'), storeUser);
router.put('/admin/users/:id', auth('admin'), updateUserController);
router.delete('/admin/users/:id', auth('admin'), destroyUser);

module.exports = router;
