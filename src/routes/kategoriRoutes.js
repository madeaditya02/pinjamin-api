const router = require('express').Router();
const auth = require('../middlewares/auth');
const { index, store, update, destroy } = require('../controllers/kategoriController');

router.get('/kategori', index);
router.post('/admin/kategori', auth('admin'), store);
router.put('/admin/kategori/:id', auth('admin'), update);
router.delete('/admin/kategori/:id', auth('admin'), destroy);

module.exports = router;
