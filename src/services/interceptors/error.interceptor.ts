import { AxiosError, AxiosInstance } from "axios";
import {notify} from "@/services/http/notification.service";
import {ResponseMsgDTO} from "@/types/response.msg.dto";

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
                        const res = await http.get("/api/auth/public/refreshToken");

                        const newAccessToken = res.data.data.accessToken;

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

            if(error.response?.status === 500) {
                //Thực hiện thông báo toast message
                const axiosError = error as AxiosError<ResponseMsgDTO<any>>;
                const resp = axiosError.response?.data;
                if(resp?.resultCode) {
                    notify({
                        type: "error",
                        message: `${resp?.resultCode} - ${resp?.resultMsg}`,
                    });
                }else{
                    notify({
                        type: "error",
                        message: `Hệ thống gặp xự cố, vui lòng thử lại sau`,
                    });
                }

            }

            return Promise.reject(error);
        }
    );
};
