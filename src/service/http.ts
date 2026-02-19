import cookieHelper from "@/utils/cookieHelper";
import axios, {
  type AxiosRequestConfig,
  type AxiosRequestHeaders,
} from "axios";
import { clearAuth } from "./auth";
import { getApiEndpoint } from "@/constants/config";

interface AdaptAxiosRequestConfig extends AxiosRequestConfig {
  headers: AxiosRequestHeaders;
}

const axiosInstance = axios.create({
  baseURL: getApiEndpoint(),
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
        const { storeUtils } = await import("@/store");
        await storeUtils.logout();
      } catch (error) {
        console.error("Logout error:", error);
      } finally {
        clearAuth();
      }
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
