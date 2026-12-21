import type { JSONContent } from "@tiptap/core";

export interface Article {
    uuid: string;
    create_date: string;
    update_date: string;
    author_name: string;
    added_by_username: string;
    title: string;
    content: string;
    cover_image: string | null;
    status: "published" | "ready" | "draft";
}

export interface ArticleDetail {
    uuid: string;
    title: string;
    content: JSONContent;
    author_name: string;
    added_by_username: string;
    create_date: string;
    update_date: string;
    cover_image: string | null;
    status: "published" | "ready" | "draft";
}

export interface ArticleFormData {
    title: string;
    content: JSONContent;
    cover_image: File | null;
    author: string;
}