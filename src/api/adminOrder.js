import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;

const API = axios.create({
  baseURL:  `${API_URL}/api/admin`,
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

export const getAllOrders = () => API.get("/orders");
export const updateOrderStatus = (id, status) =>
  API.put(`/orders/${id}`, { status });
export const cancelOrder = (id, reason) =>
  API.post(`/orders/${id}/cancel`, { reason });
export const toggleOrder = (id) => API.patch(`/orders/${id}/toggle`);
