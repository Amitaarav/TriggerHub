import axios from "axios";

const authAxios = axios.create();

// Request interceptor to attach JWT token
authAxios.interceptors.request.use(
  (config) => {
    if (typeof window !== "undefined") {
      const token = localStorage.getItem("token");
      if (token) {
        const cleanToken = token.startsWith("Bearer ")
          ? token.slice(7).trim()
          : token.trim();
        config.headers = config.headers || {};
        if (typeof config.headers.set === "function") {
          config.headers.set("Authorization", cleanToken);
        } else {
          config.headers["Authorization"] = cleanToken;
        }
      }
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor — only logs errors, does NOT handle 401 redirects.
// AuthContext is the single source of truth for auth state management.
authAxios.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      console.warn("[authAxios] 401 received:", {
        url: error.config?.url,
        message: error.response?.data?.message ?? error.response?.data?.error,
      });
    }
    return Promise.reject(error);
  }
);

export default authAxios;