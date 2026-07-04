const router = require('express').Router();
const auth = require('../middlewares/auth');
const upload = require('../middlewares/upload');
const { listOrgInventaris, store, update, destroy } = require('../controllers/inventarisController');

router.get('/organisasi/inventaris', auth('organisasi'), listOrgInventaris);
router.post('/organisasi/inventaris', auth('organisasi'), upload.single('gambar_inventaris'), store);
router.put('/organisasi/inventaris/:id', auth('organisasi'), upload.single('gambar_inventaris'), update);
router.delete('/organisasi/inventaris/:id', auth('organisasi'), destroy);

module.exports = router;
