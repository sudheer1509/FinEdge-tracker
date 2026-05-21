const express = require('express');
const router = express.Router();
const { getSummary, getAnalytics, getMonthlyTrends } = require('../controllers/summaryController');
const auth = require('../middleware/auth');

router.get('/', auth, getSummary);
router.get('/analytics', auth, getAnalytics);
router.get('/trends', auth, getMonthlyTrends);

module.exports = router;
