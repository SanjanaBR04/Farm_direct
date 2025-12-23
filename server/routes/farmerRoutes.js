const express = require('express');
const router = express.Router();
const { createListing } = require('../controllers/farmerController');
const { protect } = require('../middleware/authMiddleware');

// Only logged-in farmers can create listings
router.post('/create', protect, createListing);

module.exports = router;