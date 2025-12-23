import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

// Automatically attach Auth token if it exists
API.interceptors.request.use((req) => {
    if (localStorage.getItem('profile')) {
        req.headers.Authorization = `Bearer ${JSON.parse(localStorage.getItem('profile')).token}`;
    }
    return req;
});

export const login = (data) => API.post('/auth/login', data);
export const createListing = (data) => API.post('/farmer/create', data);
export const getListings = () => API.get('/farmer/listings');
export const invest = (data) => API.post('/buyer/invest', data);
export const verifyToken = (data) => API.post('/apmc/verify', data);