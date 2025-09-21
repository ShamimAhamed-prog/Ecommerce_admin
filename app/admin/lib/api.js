import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3001", // Your Express backend
});

// Attach token if available
API.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
  if (token) config.headers.Authorization = token;
  return config;
});

export default API;
