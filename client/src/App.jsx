import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Marketplace from './pages/Buyer/Marketplace';
import CreateListing from './pages/Farmer/CreateListing';
import Register from './pages/Auth/Register';

function App() {
  return (
    <Router>
      <nav style={{ padding: '20px', background: '#2e7d32', color: 'white' }}>
        <Link to="/" style={{ color: 'white', marginRight: '20px' }}>Marketplace</Link>
        <Link to="/list-crop" style={{ color: 'white', marginRight: '20px' }}>Farmer: List Crop</Link>
        <Link to="/register" style={{ color: 'white' }}>Register</Link>
      </nav>

      <div style={{ padding: '20px' }}>
        <Routes>
          <Route path="/" element={<Marketplace />} />
          <Route path="/list-crop" element={<CreateListing />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;