import React, { useState } from 'react';
import { createListing } from '../../services/api';

const FarmerDashboard = () => {
    const [formData, setFormData] = useState({
        cropName: '', region: '', acres: '', pricePerLot: '', totalLots: '', expectedHarvestDate: ''
    });
    const [prediction, setPrediction] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await createListing(formData);
            setPrediction(res.data);
            alert("Listing created with ML Risk Analysis!");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="dashboard">
            <h2>Farmer Dashboard</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Crop Name" onChange={(e) => setFormData({...formData, cropName: e.target.value})} />
                <input type="text" placeholder="Region" onChange={(e) => setFormData({...formData, region: e.target.value})} />
                <input type="number" placeholder="Acres" onChange={(e) => setFormData({...formData, acres: e.target.value})} />
                <input type="number" placeholder="Price/Lot" onChange={(e) => setFormData({...formData, pricePerLot: e.target.value})} />
                <button type="submit">List Crop & Get ML Risk</button>
            </form>

            {prediction && (
                <div className="ml-result">
                    <h3>ML Prediction:</h3>
                    <p>Risk Level: {prediction.mlRiskLevel}</p>
                    <p>Trust Score: {prediction.mlRiskScore}</p>
                </div>
            )}
        </div>
    );
};

export default FarmerDashboard;