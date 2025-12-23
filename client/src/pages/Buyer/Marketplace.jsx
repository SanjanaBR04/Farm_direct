import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Marketplace = () => {
    const [listings, setListings] = useState([]);

    useEffect(() => {
        const getListings = async () => {
            const res = await axios.get('http://localhost:5000/api/farmer/listings');
            setListings(res.data);
        };
        getListings();
    }, []);

    const handleInvest = async (id) => {
        try {
            const res = await axios.post('http://localhost:5000/api/buyer/invest', {
                listingId: id,
                lotsPurchased: 1
            });
            alert(`Success! Your Token: ${res.data.tokenID}. Advance Paid: ₹${res.data.advancePaid}`);
        } catch (err) {
            alert("Investment failed. Check if you are logged in.");
        }
    };

    return (
        <div className="marketplace">
            <h2>Available Crop Investments</h2>
            <div className="grid">
                {listings.map(item => (
                    <div key={item._id} className="card">
                        <h3>{item.cropName}</h3>
                        <p>Region: {item.region}</p>
                        <p>Price per Lot: ₹{item.pricePerLot}</p>
                        <p>Lots Available: {item.totalLots}</p>
                        <button onClick={() => handleInvest(item._id)}>Invest 25% Advance</button>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Marketplace;