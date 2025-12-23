const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { 
        type: String, 
        enum: ['farmer', 'buyer', 'apmc'], 
        required: true 
    },
    reputationScore: { type: Number, default: 5.0 }, // 1-5 scale
    walletAddress: { type: String } // For future token/blockchain use
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);