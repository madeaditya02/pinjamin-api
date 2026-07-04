const router = require('express').Router();
const auth = require('../middlewares/auth');
const { umumDashboard, orgDashboard, adminDashboard } = require('../controllers/dashboardController');

router.get('/umum/dashboard', auth(), umumDashboard);
router.get('/organisasi/dashboard', auth('organisasi'), orgDashboard);
router.get('/admin/dashboard', auth('admin'), adminDashboard);

module.exports = router;
