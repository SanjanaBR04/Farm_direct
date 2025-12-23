const Transaction = require('../models/Transaction');

exports.releaseEscrow = async (investmentId) => {
    try {
        // Find the 'advance' record to calculate remaining 75%
        const investment = await Transaction.findOne({ investmentId, type: 'advance' });
        const remainingAmount = (investment.amount / 0.25) * 0.75;

        // Create the final payout record
        const finalPayout = await Transaction.create({
            investmentId,
            amount: remainingAmount,
            type: 'final_payout',
            status: 'released'
        });

        return finalPayout;
    } catch (error) {
        throw new Error("Payout failed: " + error.message);
    }
};