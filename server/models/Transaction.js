const mongoose = require('mongoose');

const TransactionSchema = new mongoose.Schema({
    investmentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Investment', required: true },
    amount: { type: Number, required: true },
    type: { type: String, enum: ['advance', 'final_payout'], required: true },
    status: { type: String, enum: ['escrow', 'released', 'refunded'], default: 'escrow' },
    paymentId: { type: String } // Transaction ID from Stripe/Razorpay
}, { timestamps: true });

module.exports = mongoose.model('Transaction', TransactionSchema);