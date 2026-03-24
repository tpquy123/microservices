import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Instance for main web API
const mainWebApi = axios.create({
  baseURL: import.meta.env.VITE_MAIN_WEB_API_URL,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Request interceptor
api.interceptors.request.use(
  (config) => config,
  (error) => Promise.reject(error),
);

// Response interceptor
api.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Đã xảy ra lỗi không xác định.";
    return Promise.reject(new Error(message));
  },
);

// Same interceptor for mainWebApi
mainWebApi.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "Đã xảy ra lỗi không xác định.";
    return Promise.reject(new Error(message));
  },
);

// ─── Warranty APIs ───────────────────────────
export const lookupWarranty = (q) =>
  api.get(`/warranty/lookup?q=${encodeURIComponent(q)}`);
export const getWarrantyById = (id) => api.get(`/warranty/${id}`);
export const getWarrantyHistory = (imei) =>
  api.get(`/warranty/history/${imei}`);

// ─── Main Web Warranty APIs ──────────────────
export const checkMainWebWarranty = (imei) =>
  mainWebApi.get(`/warranty/check/${imei}`);

// ─── Request APIs ─────────────────────────────
export const createWarrantyRequest = (data) =>
  api.post("/warranty/request", data);
export const getWarrantyRequest = (id) => api.get(`/warranty/request/${id}`);
export const getAllRequests = (params) =>
  api.get("/warranty/requests", { params });
export const updateRequestStatus = (id, data) =>
  api.patch(`/warranty/request/${id}/status`, data);

export default api;
