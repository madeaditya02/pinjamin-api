const router = require('express').Router();
const auth = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const { indexUsers, storeUser, updateUserController, destroyUser } = require('../controllers/adminController');
const { createKategori, updateKategori, deleteKategori } = require('../services/kategoriService');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/response');

router.get('/admin/users', auth('admin'), indexUsers);
router.post('/admin/users', auth('admin'), storeUser);
router.put('/admin/users/:id', auth('admin'), updateUserController);
router.delete('/admin/users/:id', auth('admin'), destroyUser);

module.exports = router;
