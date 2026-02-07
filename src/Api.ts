import axios from 'axios';

const api = axios.create({
    baseURL: 'https://smartfixapi.runasp.net',
    headers: {
        'Content-Type': 'application/json'
    }
});

export default api;