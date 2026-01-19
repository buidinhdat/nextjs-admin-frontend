import {AxiosError, AxiosInstance} from "axios";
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

                return new Promise((resolve, reject) => {

                    addRefreshSubscriber((token: string) => {
                        originalRequest.headers.Authorization = `Bearer ${token}`;
                        resolve(http(originalRequest));
                    });

                    if (!isRefreshing) {
                        isRefreshing = true;

                        http.get("/api/auth/public/refreshToken")
                            .then((res) => {
                                const newAccessToken = res.data.data.accessToken;
                                localStorage.setItem("access_token", newAccessToken);
                                onRefreshed(newAccessToken);
                            })
                            .catch((err) => {
                                localStorage.removeItem("access_token");
                                window.location.href = "/signin";
                                reject(err);
                            })
                            .finally(() => {
                                isRefreshing = false;
                            });
                    }
                });
            }

            if (error.response?.status === 500) {
                //Thực hiện thông báo toast message
                const axiosError = error as AxiosError<ResponseMsgDTO<any>>;
                const resp = axiosError.response?.data;
                if (resp?.resultCode) {
                    notify({
                        type: "error",
                        message: `${resp?.resultCode} - ${resp?.resultMsg}`,
                    });
                } else {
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
