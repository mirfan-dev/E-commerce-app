
import axios from "axios";

import { BASE_URL } from "./helper.service";

import {
    doLogoutFromLocalStorage,
    getRefreshTokenFromLocalStorage,
    getTokenFromLocalStorage,
    saveTokenToLocalStorage
} from "../auth/auth.helper";


// Public Axios
export const publicAxios = axios.create({
    baseURL: BASE_URL
});


// Private Axios
export const privateAxios = axios.create({
    baseURL: BASE_URL
});


// Request Interceptor
privateAxios.interceptors.request.use(
    (config) => {
        let token = getTokenFromLocalStorage();

        if (token) {
            token = token.trim();

            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);


// Response Interceptor
privateAxios.interceptors.response.use(

    (response) => response,

    async (error) => {

        const originalRequest = error.config;

        if (
            error.response?.status === 401 &&
            originalRequest &&
            !originalRequest._retry
        ) {

            originalRequest._retry = true;

            const refreshToken = getRefreshTokenFromLocalStorage();

            if (!refreshToken) {

                doLogoutFromLocalStorage();

                window.location.href = "/login";

                return Promise.reject(error);
            }

            try {

                // Call backend refresh endpoint
                const response = await publicAxios.post(
                    "/auth/refresh",
                    null,
                    {
                        params: {
                            refreshToken: refreshToken
                        }
                    }
                );

                // Get new tokens
                const {
                    accessToken,
                    refreshToken: newRefreshToken
                } = response.data;

                // Save both tokens
                saveTokenToLocalStorage(
                    accessToken,
                    newRefreshToken
                );

                // Update original request
                originalRequest.headers.Authorization =
                    `Bearer ${accessToken}`;

                // Retry original request
                return privateAxios(originalRequest);

            } catch (refreshError) {

                doLogoutFromLocalStorage();

                window.location.href = "/login";

                return Promise.reject(refreshError);
            }
        }

        return Promise.reject(error);
    }
);
