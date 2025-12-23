require('dotenv').config(); // 1. LOAD VARIABLES FIRST 🚀
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db'); // 2. IMPORT DB CONFIG

const app = express();

// 3. NOW CONNECT (dotenv variables like MONGO_URI are now available)
connectDB(); 

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/authRoutes'));
app.use('/api/farmer', require('./routes/farmerRoutes'));
app.use('/api/buyer', require('./routes/buyerRoutes'));
app.use('/api/apmc', require('./routes/apmcRoutes')); // Added this since we discussed it!

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));