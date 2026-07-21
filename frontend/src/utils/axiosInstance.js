import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000/api";

const AUTH_STORAGE_KEYS = {
  accessToken: "access_token",
  refreshToken: "refresh_token",
  fullName: "full_name",
};

const clearAuthStorage = () => {
  localStorage.removeItem(AUTH_STORAGE_KEYS.accessToken);
  localStorage.removeItem(AUTH_STORAGE_KEYS.refreshToken);
  localStorage.removeItem(AUTH_STORAGE_KEYS.fullName);
};

const getAccessToken = () => {
  return localStorage.getItem(AUTH_STORAGE_KEYS.accessToken);
};

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,

  /*
    Do not set Content-Type globally.

    Axios automatically uses application/json for normal objects and
    multipart/form-data for FormData requests. This is important for
    image uploads such as add/edit book.
  */
});

axiosInstance.interceptors.request.use(
  (config) => {
    const accessToken = getAccessToken();

    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const isUnauthorized = error.response?.status === 401;
    const isAlreadyOnLoginPage = window.location.pathname === "/login";

    if (isUnauthorized && !isAlreadyOnLoginPage) {
      clearAuthStorage();

      /*
        A full redirect is used here because this file is outside React Router.
        For larger apps, auth state can be handled with AuthContext instead.
      */
      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;