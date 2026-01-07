import axios, { AxiosError, type AxiosInstance, type AxiosResponse, type InternalAxiosRequestConfig } from "axios";
import type { Store } from "@reduxjs/toolkit";
import type { RootState } from "../app/store";
// import { setPendingCartItem } from "../app/cart/cartSlice";
import { setToken, setUser } from "../app/user/userSlice";
import type { User } from "../features/user/UserType";

const API: AxiosInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URI,
    timeout: 10000,
    withCredentials: true,
    headers:{
        'Content-Type':'application/json'
    }
})

let storeRef: Store<RootState> | undefined;
let isRefreshing = false;
let refreshPromise: Promise<{accessToken: string; user: User}> | null = null;

export const setupInterceptorsApi = (store: Store<RootState>): void => {
    storeRef = store;

    API.interceptors.request.use((config: InternalAxiosRequestConfig) => {

        const auth = storeRef?.getState()?.auth;
        const token = auth?.token;

        if(token){
            config.headers.Authorization = `Bearer ${token}`
        }

        return config;

    })

    API.interceptors.response.use((response: AxiosResponse) => response, async (error: AxiosError<unknown>) => {
        const status = error.response?.status;
        const originalRequest = error.config as | InternalAxiosRequestConfig & {meta?: { requiresAuth?: boolean };  _retry?: boolean;} | undefined;

        const requiresAuth = originalRequest?.meta?.requiresAuth;

        if (status !== 401 || !requiresAuth || !originalRequest) {
            return Promise.reject(error);
        }

        if (originalRequest._retry) {
            return Promise.reject(error);
        }

        originalRequest._retry = true;

         try {
            
            if (!isRefreshing) {
                isRefreshing = true;

                refreshPromise = API.post("/auth/refreshtoken")
                .then(res => res.data)
                .finally(() => {
                    isRefreshing = false;
                });
            }
            const {accessToken, user} = await refreshPromise!;

            storeRef?.dispatch(setToken(accessToken));
            storeRef?.dispatch(setUser(user));

            originalRequest.headers.Authorization = `Bearer ${accessToken}`;
            return API(originalRequest);

         }catch (refreshError) {
            // if (originalRequest.data) {
            //     const reqbody =  typeof originalRequest.data === "string" ? JSON.parse(originalRequest.data) : originalRequest.data;
            //     if (reqbody) {
            //         storeRef?.dispatch(setPendingCartItem(reqbody));
            //     }
            // }

            // storeRef?.dispatch(logout());

            window.location.href = "/auth/login?redirect=" + encodeURIComponent(window.location.pathname);
            
            return Promise.reject(refreshError)
         }


    })
}

export default API;