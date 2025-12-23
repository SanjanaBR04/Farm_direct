const Investment = require('../models/Investment');
const CropListing = require('../models/CropListing');

// This function handles the logic when the APMC staff hits the "Verify" button
exports.verifyAndRelease = async (req, res) => {
    try {
        const { tokenID } = req.body;

        // 1. Find the investment linked to the token
        const investment = await Investment.findOne({ tokenID }).populate('listingId');
        
        if (!investment) {
            return res.status(404).json({ message: "Invalid Token: No investment found." });
        }

        if (investment.status === 'delivered') {
            return res.status(400).json({ message: "This token has already been redeemed." });
        }

        // 2. Update status to 'delivered'
        investment.status = 'delivered';
        await investment.save();

        // 3. Update the original crop listing status
        await CropListing.findByIdAndUpdate(investment.listingId, { status: 'delivered' });

        res.status(200).json({ 
            message: "Success! Produce verified and final payment triggered.",
            details: investment 
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};