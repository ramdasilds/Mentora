import axios from "axios";

// ==========================================
// API BASE URL
// ==========================================

const API_URL =
  import.meta.env.VITE_API_URL ||
  "https://mentora-backend-rl2k.onrender.com/api/";

const api = axios.create({
  baseURL: API_URL.endsWith("/")
    ? API_URL
    : `${API_URL}/`,
});

// ==========================================
// REQUEST INTERCEPTOR
// Access token automatically attach
// ==========================================

api.interceptors.request.use(
  (config) => {
    const access = localStorage.getItem("access");

    if (access) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${access}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// ==========================================
// RESPONSE INTERCEPTOR
// 401 → Refresh Access Token
// ==========================================

api.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.url?.includes("token/refresh/")
    ) {
      originalRequest._retry = true;

      const refresh = localStorage.getItem("refresh");

      // ==========================================
      // NO REFRESH TOKEN
      // ==========================================

      if (!refresh) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("userData");

        window.location.href = "/login";

        return Promise.reject(error);
      }

      // ==========================================
      // REFRESH ACCESS TOKEN
      // ==========================================

      try {
        const response = await axios.post(
          `${API_URL}token/refresh/`,
          {
            refresh: refresh,
          }
        );

        const newAccess = response.data.access;

        // Save new access token
        localStorage.setItem("access", newAccess);

        // Update original request
        originalRequest.headers =
          originalRequest.headers || {};

        originalRequest.headers.Authorization =
          `Bearer ${newAccess}`;

        // Retry original request
        return api(originalRequest);

      } catch (refreshError) {
        console.log("Refresh token expired.");

        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("userData");

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);

export default api;