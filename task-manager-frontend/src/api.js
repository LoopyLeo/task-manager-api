import axios from "axios";

const API = axios.create({
    baseURL: "https://task-manager-api-juja.onrender.com/api"
});

export default API;