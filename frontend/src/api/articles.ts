import axiosInstance from "./axiosInstance";

import type { Article, ArticleDetail, ArticleFormData } from "../types/api";


// Получение данных статей (список и детальная информация одной статьи)
export const getArticles = async (): Promise<Article[]> => {
    const response = await axiosInstance.get("articles/");

    return response.data.results ?? response.data;
};


export const getArticleByUuid = async (
    uuid: string
): Promise<ArticleDetail> => {
    const response = await axiosInstance.get<ArticleDetail>(
        `articles/${uuid}/`
    );

    return response.data;
};


// Создание и обновление статей
export const createArticle = async (data: ArticleFormData) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("content", JSON.stringify(data.content));
    formData.append("author", data.author);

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


export const updateArticle = async (
    uuid: string,
    data: ArticleFormData
) => {
    const formData = new FormData();

    formData.append("title", data.title);
    formData.append("content", JSON.stringify(data.content));
    formData.append("author", data.author);

    // if (data.cover_image instanceof File) {
    //     formData.append("cover_image", data.cover_image);
    // }

    if (data.cover_image) {
        formData.append("cover_image", data.cover_image);
    }


    const response = await axiosInstance.patch(
        `manage/articles/${uuid}/`,
        formData
    );

    return response.data;
};