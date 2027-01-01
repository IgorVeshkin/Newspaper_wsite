import axiosInstance from "./axiosInstance";

import type { Author, ArticleStatusOption } from "../types/api";


export const getAuthors = async (): Promise<Author[]> => {
    const response = await axiosInstance.get("authors/");
    return response.data;
};

export const getArticleStatuses = async (): Promise<ArticleStatusOption[]> => {
    const response = await axiosInstance.get<ArticleStatusOption[]>(
        "article-statuses/"
    );

    return response.data;
};