import { AxiosError, AxiosInstance } from "axios";

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

/**
 * Khi refresh xong → chạy lại các request đang chờ
 */
const onRefreshed = (token: string) => {
    refreshSubscribers.forEach((cb) => cb(token));
    refreshSubscribers = [];
};

const addRefreshSubscriber = (cb: (token: string) => void) => {
    refreshSubscribers.push(cb);
};

export const setupErrorInterceptor = (http: AxiosInstance) => {
    http.interceptors.response.use(
        (response) => response,

        async (error: AxiosError) => {
            const originalRequest: any = error.config;

            if (
                error.response?.status === 401 &&
                !originalRequest._retry &&
                typeof window !== "undefined"
            ) {
                originalRequest._retry = true;

                if (!isRefreshing) {
                    isRefreshing = true;

                    try {
                        // 1️⃣ Gọi refresh token
                        const res = await http.post("/auth/refresh");

                        const newAccessToken = res.data.accessToken;

                        // 2️⃣ Lưu token mới
                        localStorage.setItem("access_token", newAccessToken);

                        // 3️⃣ Đánh thức các request đang chờ
                        onRefreshed(newAccessToken);
                    } catch (refreshError) {
                        // Refresh token hết hạn → logout
                        localStorage.removeItem("access_token");
                        window.location.href = "/login";
                        return Promise.reject(refreshError);
                    } finally {
                        isRefreshing = false;
                    }
                }

                // 4️⃣ Các request khác đợi refresh xong
                return new Promise((resolve) => {
                    addRefreshSubscriber((token: string) => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        resolve(http(originalRequest));
                    });
                });
            }

            return Promise.reject(error);
        }
    );
};
