import axiosInstance from "./axiosInstance";

import type { LoginData, TokenResponse, CurrentUser } from "../types/auth";


export const login = async (
    data: LoginData
): Promise<TokenResponse> => {
    const response = await axiosInstance.post<TokenResponse>(
        "token/",
        data
    );

    localStorage.setItem("access_token", response.data.access);
    localStorage.setItem("refresh_token", response.data.refresh);

    return response.data;
};

export const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
};

export const isAuthenticated = () => {
    return Boolean(localStorage.getItem("access_token"));
};

export const getCurrentUser = async (): Promise<CurrentUser> => {
    const response = await axiosInstance.get<CurrentUser>("auth/me/");

    return response.data;
};