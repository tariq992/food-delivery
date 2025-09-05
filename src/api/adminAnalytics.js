// src/api/adminAnalytics.js
import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;
// Create Axios instance
const API = axios.create({
  baseURL: `${API_URL}/api/admin`,
});

// Add request interceptor to attach the latest token before every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
}, (error) => {
  return Promise.reject(error);
});

// GET analytics data
export const getAnalyticsData = async () => {
  try {
    const response = await API.get("/analytics");
    return response.data;
    
  } catch (error) {
    console.error("Error fetching analytics:", error);
    throw error; // rethrow for component to handle
  }
};
