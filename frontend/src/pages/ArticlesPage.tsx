
import { useState, useEffect } from "react";
import { Link, useOutletContext } from "react-router";

import MainLayout from "../layouts/MainLayout";

import "./ArticlesPage.css";

import { type Article } from "../types/api";
import { getArticles } from "../api/articles";
import type { MainLayoutContext } from "../types/layout";


// interface Article {
//     id: number;
//     title: string;
//     content: string;
//     image: string | null;
//     // category: string;
//     author: string;
//     date: string;
// }

// const articles: Article[] = [
//     {
//         id: 1,
//         title: "Технологии, которые меняют наш мир",
//         content:
//             "Современные технологии стремительно развиваются и оказывают влияние практически на все сферы нашей жизни. Разберём основные тенденции и перспективы.",
//         image: "/images/article1.jpg",
//         category: "Технологии",
//         author: "Иван Иванов",
//         date: "15.12.2026",
//     },
//     {
//         id: 2,
//         title: "Последние события в мире науки",
//         content:
//             "Научное сообщество продолжает удивлять новыми открытиями. Рассказываем о наиболее интересных исследованиях и достижениях.",
//         image: null,
//         category: "Наука",
//         author: "Анна Петрова",
//         date: "12.12.2026",
//     },
//     {
//         id: 3,
//         title: "Культурная жизнь: главные события месяца",
//         content:
//             "Выставки, фестивали, премьеры и другие события культурной жизни, которые заслуживают внимания.",
//         image: "/images/article3.jpg",
//         category: "Культура",
//         author: "Мария Соколова",
//         date: "10.12.2026",
//     },
//     {
//         id: 4,
//         title: "Как меняется современное образование",
//         content:
//             "Новые образовательные технологии, дистанционное обучение и перспективы развития системы образования.",
//         image: null,
//         category: "Образование",
//         author: "Алексей Смирнов",
//         date: "08.12.2026",
//     },
//     {
//         id: 5,
//         title: "Экология и будущее нашей планеты",
//         content:
//             "Почему вопросы экологии становятся всё важнее и какие решения могут помочь сохранить окружающую среду.",
//         image: "/images/article5.jpg",
//         category: "Общество",
//         author: "Елена Волкова",
//         date: "05.12.2026",
//     },
//     {
//         id: 6,
//         title: "Главные спортивные события недели",
//         content:
//             "Обзор наиболее значимых спортивных событий, результатов соревнований и новостей из мира спорта.",
//         image: null,
//         category: "Спорт",
//         author: "Дмитрий Орлов",
//         date: "02.12.2026",
//     },
// ];

// const ARTICLES_PER_PAGE = 4;

function ArticlesPage() {

    const { user } = useOutletContext<MainLayoutContext>();

    // const [currentPage, setCurrentPage] = useState(1);

    const [articles, setArticles] = useState<Article[]>([]);
    const [loading, setLoading] = useState<boolean>(true);

    const [searchQuery, setSearchQuery] = useState("");
    const [statusFilter, setStatusFilter] = useState<
        Article["status"] | "all"
    >("all");

    // const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);

    // const startIndex = (currentPage - 1) * ARTICLES_PER_PAGE;

    // const currentArticles = articles.slice(
    //     startIndex,
    //     startIndex + ARTICLES_PER_PAGE
    // );

    useEffect(() => {

        const fetchArticles = async () => {
            try {
                const data = await getArticles();
                setArticles(data);
            } catch (error) {
                console.error("Error loading articles:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchArticles();

    }, []);

    if (loading) return <p>Загрузка...</p>;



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
                {articles.map((article) => (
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
                ))}
            </div>

            {/* Pagination */}
            {/* totalPages > 1 && (
                <nav
                    className="d-flex justify-content-center mt-5"
                    aria-label="Навигация по страницам"
                >
                    <ul className="pagination">

                        <li className={`page-item ${currentPage === 1 ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                onClick={() => setCurrentPage((page) => page - 1)}
                                disabled={currentPage === 1}
                                aria-label="Предыдущая страница"
                            >
                                <i className="bi bi-chevron-left"></i>
                            </button>
                        </li>

                        {Array.from(
                            { length: totalPages },
                            (_, index) => index + 1
                        ).map((page) => (
                            <li
                                key={page}
                                className={`page-item ${currentPage === page ? "active" : ""}`}
                            >
                                <button
                                    type="button"
                                    className="page-link"
                                    onClick={() => setCurrentPage(page)}
                                    aria-current={currentPage === page ? "page" : undefined}
                                >
                                    {page}
                                </button>
                            </li>
                        ))}

                        <li className={`page-item ${currentPage === totalPages ? "disabled" : ""}`}>
                            <button
                                type="button"
                                className="page-link"
                                onClick={() => setCurrentPage((page) => page + 1)}
                                disabled={currentPage === totalPages}
                                aria-label="Следующая страница"
                            >
                                <i className="bi bi-chevron-right"></i>
                            </button>
                        </li>

                    </ul>
                </nav>
            )*/}

        </div>
    );
}

export default ArticlesPage;
