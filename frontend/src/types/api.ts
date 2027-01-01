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

export interface PaginatedResponse<T> {
    count: number;
    current_page: number;
    total_pages: number;
    page_size: number;
    next: string | null;
    previous: string | null;
    results: T[];
}

export interface ArticleDetail {
    uuid: string;
    title: string;
    content: JSONContent;
    author: string;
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
    author: string;
    cover_image: File | null;
    status: "draft" | "ready" | "published";
}

export interface Author {
    uuid: string;
    first_name: string;
    last_name: string;
    patronymic: string;
}

export type ArticleStatus = "draft" | "ready" | "published";

export interface ArticleStatusOption {
    title: string;
    status: ArticleStatus;
}

export interface DashboardStats {
    total: number;
    published: number;
    ready: number;
    drafts: number;
}