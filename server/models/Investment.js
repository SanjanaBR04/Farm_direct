const mongoose = require('mongoose');

const InvestmentSchema = new mongoose.Schema({
    buyerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    farmerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    listingId: { type: mongoose.Schema.Types.ObjectId, ref: 'CropListing', required: true },
    lotsPurchased: { type: Number, required: true },
    totalAmount: { type: Number, required: true },
    advancePaid: { type: Number, required: true }, // The 25% upfront
    tokenID: { type: String, unique: true, required: true }, // The digital receipt
    status: { 
        type: String, 
        enum: ['invested', 'harvested', 'delivered', 'cancelled'], 
        default: 'invested' 
    }
}, { timestamps: true });

module.exports = mongoose.model('Investment', InvestmentSchema);