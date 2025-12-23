// server/controllers/buyerController.js
const Investment = require('../models/Investment');
const CropListing = require('../models/CropListing');
const crypto = require('crypto');

exports.investInCrop = async (req, res) => {
    try {
        const { listingId, lotsPurchased } = req.body;
        const listing = await CropListing.findById(listingId);
        
        const totalAmount = listing.pricePerLot * lotsPurchased;
        const advancePaid = totalAmount * 0.25; // 25% Advance Logic
        const tokenID = crypto.randomBytes(4).toString('hex').toUpperCase();

        const investment = await Investment.create({
            buyerId: req.user.id,
            farmerId: listing.farmerId,
            listingId,
            lotsPurchased,
            totalAmount,
            advancePaid,
            tokenID
        });

        res.status(201).json({ message: "Investment successful", tokenID });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};