const express = require('express');
const router = express.Router();
const { investInCrop } = require('../controllers/buyerController');
const { protect } = require('../middleware/authMiddleware');
const CropListing = require('../models/CropListing');

// URL: /api/buyer/listings (Publicly viewable)
router.get('/listings', async (req, res) => {
    const listings = await CropListing.find({ status: 'growing' });
    res.json(listings);
});

// URL: /api/buyer/invest (Protected)
router.post('/invest', protect, investInCrop);

module.exports = router;