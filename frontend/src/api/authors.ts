import axiosInstance from "./axiosInstance";

import type { Author } from "../types/api";


export const getAuthors = async (): Promise<Author[]> => {
    const response = await axiosInstance.get("authors/");
    return response.data;
};