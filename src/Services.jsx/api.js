import axios from "axios";

const API = axios.create({ baseURL: process.env.REACT_APP_API_BASE || "http://localhost:3000/api" });

// Public
export const submitExperience = (data) => API.post("/interviews/submit", data);
export const getApproved = () => API.get("/interviews?status=approved");

// Admin
export const adminLogin = (data) => API.post("/admin/login", data);
export const getPending = (token) => API.get("/admin/pending", { headers: { Authorization: `Bearer ${token}` } });
export const approvePost = (id, token) => API.put(`/admin/approve/${id}`, {}, { headers: { Authorization: `Bearer ${token}` } });
export const rejectPost = (id, token) => API.delete(`/admin/reject/${id}`, { headers: { Authorization: `Bearer ${token}` } });
