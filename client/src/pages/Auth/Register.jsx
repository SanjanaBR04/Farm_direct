import React, { useState } from 'react';
import axios from 'axios';

const Register = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', role: 'farmer' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/register', formData);
            localStorage.setItem('profile', JSON.stringify(res.data));
            alert("Registration Successful!");
        } catch (err) { console.error(err); }
    };

    return (
        <form onSubmit={handleSubmit}>
            <input type="text" placeholder="Name" onChange={(e) => setFormData({...formData, name: e.target.value})} />
            <input type="email" placeholder="Email" onChange={(e) => setFormData({...formData, email: e.target.value})} />
            <input type="password" placeholder="Password" onChange={(e) => setFormData({...formData, password: e.target.value})} />
            <select onChange={(e) => setFormData({...formData, role: e.target.value})}>
                <option value="farmer">Farmer</option>
                <option value="buyer">Buyer</option>
                <option value="apmc">APMC Staff</option>
            </select>
            <button type="submit">Register</button>
        </form>
    );
};