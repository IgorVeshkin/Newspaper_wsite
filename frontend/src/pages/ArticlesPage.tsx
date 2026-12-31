import { useState, useEffect, useRef } from "react";
import { Link, useOutletContext, useSearchParams  } from "react-router";

import "./ArticlesPage.css";

import type { Article, PaginatedResponse } from "../types/api";
import { getArticles } from "../api/articles";
import type { MainLayoutContext } from "../types/layout";

import LoadingSpinner from "../components/LoadingSpinner";


function ArticlesPage() {

    const { user } = useOutletContext<MainLayoutContext>();

    const [searchParams, setSearchParams] = useSearchParams();

    const currentPage = Number(searchParams.get("page") || 1);
    const [totalPages, setTotalPages] = useState(1);

    const [articles, setArticles] = useState<Article[]>([]);

    // Загрузка статей
    const [articlesLoading, setArticlesLoading] = useState<boolean>(false);

    // Первая загрузка страницы, данные сохраняются между ре-рендерами страницы
    const isInitialLoad = useRef(true);

    // Загрузка всей страницы
    const [loading, setLoading] = useState<boolean>(true);

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<
        Article["status"] | "all"
    >("all");


    // Автоматическое добавление параметра url при открытии ArticlesPage 
    useEffect(() => {
        if (!searchParams.has("page")) {
            const params = new URLSearchParams(searchParams);
            params.set("page", "1");

            setSearchParams(params, { replace: true });
        }
    }, [searchParams, setSearchParams]);


    // Загрузка данных статей для текущей страницы пагинации
    useEffect(() => {

        const fetchArticles = async () => {

            // Проверка на первичную загрузку страницы
            if (isInitialLoad.current) {
                setLoading(true);
            } else {
                setArticlesLoading(true);
            }

            try {
                
                const data : PaginatedResponse<Article> = await getArticles(currentPage);
                setArticles(data?.results);
                setTotalPages(data?.total_pages);

            } catch (error) {
                console.error("Error loading articles:", error);
            } finally {
                setLoading(false);
                setArticlesLoading(false);
                isInitialLoad.current = false;
            }
        };

        fetchArticles();

    }, [currentPage]);


    const changePage = (page: number) => {
        setSearchParams(params => {
            params.set("page", String(page));
            return params;
        });
    };

    if (loading) {
        return (
            <LoadingSpinner />
        );
    }



    const handleContactAdmin = () => {
        window.location.href = "mailto:admin@example.com?subject=Вопрос по сайту";
    };

    const handleReport = (article: Article) => {
        const subject = encodeURIComponent(
            `Сообщение об ошибке в статье: ${article.title}`
        );

        window.location.href = `mailto:admin@example.com?subject=${subject}`;
    };

    return (
        <div className="articles-page">

            {/* Page header */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h1 className="mb-2">Статьи</h1>
                    <p className="text-secondary mb-0">
                        Все публикации нашей редакции
                    </p>
                </div>

                <button
                    type="button"
                    className="btn btn-outline-primary"
                    onClick={handleContactAdmin}
                >
                    <i className="bi bi-envelope me-2"></i>
                    Связаться с администратором
                </button>
            </div>

            {/* Articles list */}
            <div className="articles-list d-flex flex-column gap-4">


                {/* Search and filters */}
                <div className="articles-filters">

                    {/* Search */}
                    <div className="input-group flex-grow-1">
                        <span className="input-group-text bg-white border-end-0">
                            <i className="bi bi-search text-secondary"></i>
                        </span>

                        <input
                            type="search"
                            className="form-control border-start-0"
                            placeholder="Поиск по названию, содержанию или автору..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>

                    {/* Status filter */}
                    {user && (
                        <select
                            className="form-select articles-status-filter"
                            value={statusFilter}
                            onChange={(e) =>
                                setStatusFilter(e.target.value as Article["status"] | "all")
                            }
                        >
                            <option value="all">Все статусы</option>
                            <option value="draft">Черновик</option>
                            <option value="ready">Готов к публикации</option>
                            <option value="published">Опубликовано</option>
                        </select>
                    )}

                </div>

                {/* Articles */}
                {articlesLoading ? (
                    <LoadingSpinner />
                )

                :
                
                (articles.map((article) => (
                    <article
                        key={article.uuid}
                        className="card article-card border-0 shadow-sm rounded-4"
                    >
                        <div className="row g-0 h-100">

                            {/* Article image */}
                            <div className="col-lg-4">
                                <div className="article-image-wrapper">
                                    <div className="article-image-placeholder">
                                        <i className="bi bi-newspaper"></i>
                                        <span>Изображение отсутствует</span>
                                    </div>

                                    {article.cover_image && (
                                        <img
                                            src={article.cover_image}
                                            alt={article.title}
                                            className="article-image"
                                            onError={(e) => {
                                                e.currentTarget.style.display = "none";
                                            }}
                                        />
                                    )}
                                </div>
                            </div>

                            {/* Article information */}
                            <div className="col-lg-8">
                                <div className="card-body p-4 d-flex flex-column h-100">

                                    <div className={`d-flex flex-wrap justify-content-${user ? "between" : "start"} align-items-center gap-2 mb-3`}>
                                        { user && <span className={`badge ${
                                            article.status === "published"
                                                ? "bg-success-subtle text-success"
                                                : ( article.status === "ready" 
                                                ? "bg-info-subtle text-info-emphasis"
                                                : "bg-warning-subtle text-warning-emphasis" )
                                        }`}>
                                            {article.status === "published" ? "Опубликовано" : article.status == "ready" ? "Готов к публикации" : "Черновик"}
                                        </span>
                                        }

                                        <span className="small text-secondary">
                                            <i className="bi bi-calendar3 me-2"></i>
                                            {article.update_date }
                                        </span>
                                    </div>

                                    <h2 className="h4 mb-3 article-title">
                                        {article.title}
                                    </h2>

                                    <p className="text-secondary article-description">
                                        {article.content}
                                    </p>

                                    <div className="mt-auto">

                                        <div className="small text-secondary mb-3">
                                            <i className="bi bi-person me-2"></i>
                                            {article.author_name}
                                        </div>

                                        <div className="d-flex flex-wrap align-items-center gap-2">

                                            <Link
                                                to={`/articles/${article.uuid}`}
                                                className="btn btn-primary"
                                            >
                                                Продолжить чтение
                                                <i className="bi bi-arrow-right ms-2"></i>
                                            </Link>

                                            <button
                                                type="button"
                                                className="btn btn-light border"
                                                title="Сообщить об ошибке"
                                                onClick={() => handleReport(article)}
                                            >
                                                <i className="bi bi-flag me-1"></i>
                                                Сообщить об ошибке
                                            </button>

                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </article>
                )))

                }
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
                <nav
                    className="d-flex justify-content-center mt-5"
                    aria-label="Навигация по страницам"
                >
                    <ul className="pagination">

                        {/* Previous page */}
                        <li className={`page-item ${currentPage <= 1 ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                onClick={() => changePage(currentPage - 1)}
                                disabled={currentPage <= 1}
                                aria-label="Предыдущая страница"
                            >
                                <i className="bi bi-chevron-left"></i>
                            </button>
                        </li>

                        {/* Page numbers */}
                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map(page => (
                            <li
                                key={page}
                                className={`page-item ${currentPage === page ? "active" : ""}`}
                            >
                                <button
                                    type="button"
                                    className="page-link"
                                    onClick={() => changePage(page)}
                                    aria-current={currentPage === page ? "page" : undefined}
                                >
                                    {page}
                                </button>
                            </li>
                        ))}

                        {/* Next page */}
                        <li className={`page-item ${currentPage >= totalPages ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                onClick={() => changePage(currentPage + 1)}
                                disabled={currentPage >= totalPages}
                                aria-label="Следующая страница"
                            >
                                <i className="bi bi-chevron-right"></i>
                            </button>
                        </li>

                    </ul>
                </nav>
            )}

        </div>
    );
}

export default ArticlesPage;
