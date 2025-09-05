import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const API = axios.create({
  baseURL: `${API_URL}/api/admin`,
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

// 🔹 Get all users
export const getAllUsers = () => API.get("/users");

// 🔹 Toggle user (block/unblock)
export const toggleUserStatus = (userId) => API.patch(`/users/${userId}/toggle`);

// 🔹 Get all orders of a specific user
export const getUserOrders = (userId) => API.get(`/users/${userId}/orders`);
