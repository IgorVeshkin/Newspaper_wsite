import axiosInstance from "./axiosInstance";

import type { DashboardStats } from "../types/api";


export const getDashboardData = async (): Promise<DashboardStats> => {
    const response = await axiosInstance.get<DashboardStats>(
        "manage/dashboard/"
    );

    return response.data;
};