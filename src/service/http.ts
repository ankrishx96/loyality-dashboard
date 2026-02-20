import { config } from "@/constants/config";
import cookieHelper from "@/utils/cookieHelper";
import axios, {
  type AxiosRequestConfig,
  type AxiosRequestHeaders,
} from "axios";
import { clearAuth, redirectToLogin } from "./auth";

interface AdaptAxiosRequestConfig extends AxiosRequestConfig {
  headers: AxiosRequestHeaders;
}

const axiosInstance = axios.create({
  baseURL: config.apiEndpoint,
});

axiosInstance.interceptors.request.use(
  async (request): Promise<AdaptAxiosRequestConfig> => {
    const token = cookieHelper.getCookie("fa_token");
    if (token && request.headers) {
      request.headers["Authorization"] = `Bearer ${token}`;
    }

    return request;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
axiosInstance.interceptors.response.use(
  (response) => {
    return response;
  },
  async (error) => {
    if (error.response && error.response.status === 401) {
      try {
        const { store } = await import("@/store");
        const { clearUser } = await import("@/store/features/user/userSlice");
        store.dispatch(clearUser());
      } catch (e) {
        console.error("Logout error:", e);
      } finally {
        clearAuth();
        redirectToLogin();
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
