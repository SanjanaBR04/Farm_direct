import React, { useState } from 'react';
import { createListing } from '../../services/api';

const CreateListing = () => {
    const [listing, setListing] = useState({ cropName: '', region: '', totalLots: '', pricePerLot: '', expectedHarvestDate: '' });

    const handleCreate = async (e) => {
        e.preventDefault();
        await createListing(listing);
        alert("Crop Listed Successfully!");
    };

    return (
        <form onSubmit={handleCreate}>
            <input type="text" placeholder="Crop Name" onChange={(e) => setListing({...listing, cropName: e.target.value})} />
            <input type="text" placeholder="Region" onChange={(e) => setListing({...listing, region: e.target.value})} />
            <input type="number" placeholder="Total Lots" onChange={(e) => setListing({...listing, totalLots: e.target.value})} />
            <input type="number" placeholder="Price per Lot" onChange={(e) => setListing({...listing, pricePerLot: e.target.value})} />
            <input type="date" onChange={(e) => setListing({...listing, expectedHarvestDate: e.target.value})} />
            <button type="submit">List Crop</button>
        </form>
    );
};