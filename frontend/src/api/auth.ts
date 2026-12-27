import axiosInstance from "./axiosInstance";

import type { LoginData, TokenResponse, CurrentUser } from "../types/auth";


// Авторизация пользователя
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


// Выход из профиля
export const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
};


// Проверка авторизиран ли пользователь
export const isAuthenticated = () => {
    return Boolean(localStorage.getItem("access_token"));
};


// Получение данных текущего пользователя
export const getCurrentUser = async (): Promise<CurrentUser> => {
    const response = await axiosInstance.get<CurrentUser>("auth/me/");

    return response.data;
};