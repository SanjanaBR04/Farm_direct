const express = require('express');
const router = express.Router();
const { verifyAndRelease } = require('../controllers/apmcController');
const { protect } = require('../middleware/authMiddleware');

// URL: /api/apmc/verify (Protected: requires APMC Staff Role)
router.post('/verify', protect, verifyAndRelease);

module.exports = router;