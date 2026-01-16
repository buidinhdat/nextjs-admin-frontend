import axios from "axios";
import { setupAuthInterceptor } from "../interceptors/auth.interceptor";
import { setupErrorInterceptor } from "../interceptors/error.interceptor";

export const createHttp = (baseURL: string) => {
    const instance = axios.create({
        baseURL,
        withCredentials: true,
    });

    setupAuthInterceptor(instance);
    setupErrorInterceptor(instance);

    return instance;
};
