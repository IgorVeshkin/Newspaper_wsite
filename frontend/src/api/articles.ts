import axiosInstance from "./axiosInstance";

import type { Article, ArticleDetail, ArticleFormData, PaginatedResponse } from "../types/api";


// Получение данных статей (список)
export const getArticles = async (page: number = 1): Promise<PaginatedResponse<Article>> => {
    const response = await axiosInstance.get(
        "articles/", 
        {
            params: { page }
        });

    return response.data;
};


// Детальная информация одной статьи, также используется для редактирования
export const getArticleByUuid = async (
    uuid: string
): Promise<ArticleDetail> => {
    const response = await axiosInstance.get<ArticleDetail>(
        `articles/${uuid}/`
    );

    return response.data;
};


// Создание статьи
export const createArticle = async (data: ArticleFormData) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("content", JSON.stringify(data.content));
    formData.append("author", data.author);
    formData.append("status", data.status);

    if (data.cover_image instanceof File) {
        formData.append("cover_image", data.cover_image);
    }

    
    console.log("FormData cover_image:", formData.get("cover_image"));

    const response = await axiosInstance.post(
        "manage/articles/",
        formData
    );

    return response.data;
};


// Обновление статьи
export const updateArticle = async (
    uuid: string,
    data: ArticleFormData
) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("content", JSON.stringify(data.content));
    formData.append("author", data.author);
    formData.append("status", data.status);

    if (data.cover_image) {
        formData.append("cover_image", data.cover_image);
    }


    const response = await axiosInstance.patch(
        `manage/articles/${uuid}/`,
        formData
    );

    return response.data;
};