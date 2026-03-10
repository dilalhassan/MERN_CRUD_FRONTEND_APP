import axios from 'axios';

const API = axios.create({
    // baseURL: "http://localhost:3300/user"
    baseURL:"https://mern-crud-app-ctt5.onrender.com/user"
});

export default API;