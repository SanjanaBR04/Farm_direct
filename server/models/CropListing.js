const mongoose = require('mongoose');

const CropListingSchema = new mongoose.Schema({
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    cropName: { type: String, required: true },
    expectedHarvestDate: { type: Date, required: true },
    region: { type: String, required: true },
    totalLots: { type: Number, required: true },
    pricePerLot: { type: Number, required: true },
    // ML Results stored here
    mlRiskScore: { type: Number },
    mlRiskLevel: { type: String },
    isVerified: { type: Boolean, default: false },
    status: { type: String, enum: ['growing', 'harvested', 'delivered'], default: 'growing' }
}, { timestamps: true });

module.exports = mongoose.model('CropListing', CropListingSchema);