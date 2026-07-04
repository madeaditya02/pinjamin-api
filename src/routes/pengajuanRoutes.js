const router = require('express').Router();
const auth = require('../middlewares/auth');
const { store, me, detailMe, organizationList, statusUpdate, returnBorrow } = require('../controllers/pengajuanController');

router.post('/pengajuan', auth(), store);
router.get('/pengajuan/me', auth(), me);
router.get('/pengajuan/me/:id', auth(), detailMe);
router.get('/organisasi/pengajuan', auth('organisasi'), organizationList);
router.put('/organisasi/pengajuan/:id/status', auth('organisasi'), statusUpdate);
router.post('/organisasi/pengajuan/:id/return', auth('organisasi'), returnBorrow);

module.exports = router;
