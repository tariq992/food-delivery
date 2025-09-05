import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL;
const API = axios.create({
  baseURL: `${API_URL}/api/admin`,
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`, // update token logic as needed
  },
});

export const getProducts = () => axios.get(`${API_URL}/api/products`);
export const addProduct = (data) => API.post("/products", data);
export const updateProduct = (id, data) => API.put(`/products/${id}`, data);
export const deleteProduct = (id) => API.delete(`/products/${id}`);
export const toggleProduct = (id) => API.patch(`/products/${id}/toggle`);
