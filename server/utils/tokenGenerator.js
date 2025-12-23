const crypto = require('crypto');

exports.generateSecureToken = () => {
    // Generates a unique 16-character token for the digital investment
    return crypto.randomBytes(8).toString('hex').toUpperCase();
};