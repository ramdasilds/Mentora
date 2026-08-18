import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

// ==========================================
// REQUEST INTERCEPTOR
// Access token automatically attach
// ==========================================

api.interceptors.request.use(
  (config) => {
    const access = localStorage.getItem("access");

    console.log("ACCESS TOKEN:", access);

    if (access) {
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
// 401 -> Refresh Access Token
// ==========================================

api.interceptors.response.use(
  (response) => {
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    // Don't refresh the token-refresh request itself
    if (
      error.response?.status === 401 &&
      !originalRequest?._retry &&
      !originalRequest?.url?.includes("/token/refresh/")
    ) {
      originalRequest._retry = true;

      const refresh = localStorage.getItem("refresh");

      // No refresh token
      if (!refresh) {
        localStorage.removeItem("access");
        localStorage.removeItem("refresh");
        localStorage.removeItem("userData");

        window.location.href = "/login";

        return Promise.reject(error);
      }

      try {
        const response = await axios.post(
          "http://127.0.0.1:8000/api/token/refresh/",
          {
            refresh: refresh,
          }
        );

        const newAccess = response.data.access;

        console.log("NEW ACCESS TOKEN:", newAccess);

        // Save new access token
        localStorage.setItem("access", newAccess);

        // Add new token to original request
        originalRequest.headers = originalRequest.headers || {};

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