const CropListing = require('../models/CropListing');
const axios = require('axios');

exports.createListing = async (req, res) => {
    try {
        const { cropName, region, acres, expectedHarvestDate, pricePerLot, totalLots } = req.body;

        // Call Python ML Service for risk prediction
        const mlResponse = await axios.post(`${process.env.ML_SERVICE_URL}/predict-risk`, {
            crop_type: cropName,
            region,
            acres
        });

        const newListing = await CropListing.create({
            farmerId: req.user.id,
            cropName,
            region,
            expectedHarvestDate,
            pricePerLot,
            totalLots,
            mlRiskScore: mlResponse.data.risk_score,
            mlRiskLevel: mlResponse.data.risk_level
        });

        res.status(201).json(newListing);
    } catch (error) {
        res.status(500).json({ message: "Listing failed", error: error.message });
    }
};