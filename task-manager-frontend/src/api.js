import axios from "axios";

const API = axios.create({
    baseURL: "https://task-manager-api-juja.onrender.com/api",
});

API.interceptors.request.use((req) => {
    const token = localStorage.getItem("token");

    console.log("TOKEN:", token); // 👈 add this temporarily

    if (token) {
        req.headers.Authorization = `Bearer ${token}`;
    }

    return req;
});

export default API;