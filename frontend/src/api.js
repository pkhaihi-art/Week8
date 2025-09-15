import axios from "axios";

const api = axios.create({
    baseURL: import.meta.env.VITE_API_BASE || "http://localhost:5000/api",
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem("token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
    return config;
});

export const AuthAPI = {
    register: (payload) => api.post("/auth/register", payload),
    login: (payload) => api.post("/auth/login", payload),
    forgotPassword: (payload) => api.post("/auth/forgot-password", payload),
};

export const ProductAPI = {
    list: (params) => api.get("/products", { params }),
    create: (payload) => api.post("/products", payload),
    getSimilar: (productId, params) => api.get(`/products/${productId}/similar`, { params }),
    getStats: (productId) => api.get(`/products/${productId}/stats`),
    getReviews: (productId, params) => api.get(`/products/${productId}/reviews`, { params }),
    addReview: (productId, payload) => api.post(`/products/${productId}/reviews`, payload),
    updateReview: (productId, payload) => api.put(`/products/${productId}/reviews`, payload),
    deleteReview: (productId) => api.delete(`/products/${productId}/reviews`),
};

export const FavoriteAPI = {
    list: (params) => api.get("/favorites", { params }),
    add: (productId) => api.post(`/favorites/${productId}`),
    remove: (productId) => api.delete(`/favorites/${productId}`),
    check: (productId) => api.get(`/favorites/check/${productId}`),
};

export const ViewHistoryAPI = {
    list: (params) => api.get("/view-history", { params }),
    add: (productId) => api.post(`/view-history/${productId}`),
    clear: () => api.delete("/view-history"),
    remove: (productId) => api.delete(`/view-history/${productId}`),
};

export const CartAPI = {
    get: () => api.get("/cart"),
    getCount: () => api.get("/cart/count"),
    add: (productId, quantity = 1) => api.post(`/cart/add/${productId}`, { quantity }),
    update: (itemId, quantity) => api.put(`/cart/items/${itemId}`, { quantity }),
    remove: (itemId) => api.delete(`/cart/items/${itemId}`),
    clear: () => api.delete("/cart/clear"),
};

export default api;
