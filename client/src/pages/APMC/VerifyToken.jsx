import React, { useState } from 'react';
import axios from 'axios';

const TokenVerification = () => {
    const [tokenId, setTokenId] = useState('');
    const [status, setStatus] = useState('');

    const verify = async () => {
        try {
            const res = await axios.post('http://localhost:5000/api/apmc/verify', { tokenID: tokenId });
            setStatus(res.data.message);
        } catch (err) {
            setStatus("Verification Failed: Invalid Token");
        }
    };

    return (
        <div className="apmc-portal">
            <h1>APMC Redemption Portal</h1>
            <input 
                type="text" 
                placeholder="Enter Token ID (from Buyer)" 
                onChange={(e) => setTokenId(e.target.value)} 
            />
            <button onClick={verify}>Confirm Delivery & Release Payment</button>
            {status && <p className="status-msg">{status}</p>}
        </div>
    );
};

export default TokenVerification;