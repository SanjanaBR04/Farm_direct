const axios = require('axios');
const CropListing = require('../models/CropListing');

exports.analyzeListingRisk = async (listingId) => {
    try {
        const listing = await CropListing.findById(listingId);
        
        // Call Python FastAPI Service
        const response = await axios.post('http://localhost:8000/predict', {
            crop_type: listing.cropName,
            region: listing.region,
            acres: listing.acres || 5 // Defaulting if not provided
        });

        // Update the listing with ML insights
        listing.mlRiskScore = response.data.risk_score;
        listing.mlRiskLevel = response.data.risk_level;
        await listing.save();
        
        return response.data;
    } catch (error) {
        console.error("ML Service Error:", error.message);
    }
};