import { AxiosInstance, InternalAxiosRequestConfig } from "axios";

/**
 * Attach access token vào request
 */
export const setupAuthInterceptor = (http: AxiosInstance) => {
    http.interceptors.request.use(
        (config: InternalAxiosRequestConfig) => {
            // Chỉ chạy ở client
            if (typeof window !== "undefined") {
                const token = localStorage.getItem("access_token");

                if (token) {
                    config.headers = config.headers || {};
                    config.headers.Authorization = `Bearer ${token}`;
                }
            }

            return config;
        },
        (error) => Promise.reject(error)
    );
};
