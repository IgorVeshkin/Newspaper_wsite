import { Link } from "react-router";
import "./DashboardPage.css";

import { useState, useEffect } from "react";

import type { DashboardStats } from "../types/api";
import { getDashboardData } from "../api/dashboard";

const articles = [
    {
        id: 1,
        title: "Новости нашего района",
        category: "Новости",
        date: "12 декабря 2026",
        status: "Опубликовано",
        image: "https://kulturologia.ru/files/u18172/181725398.jpg",
    },
    {
        id: 2,
        title: "Культурная жизнь Мордовии",
        category: "Культура",
        date: "10 декабря 2026",
        status: "Опубликовано",
        image: "https://kulturologia.ru/files/u18172/181725398.jpg",
    },
    {
        id: 3,
        title: "Новая статья о развитии региона",
        category: "Общество",
        date: "9 декабря 2026",
        status: "Черновик",
        image: "https://kulturologia.ru/files/u18172/181725398.jpg",
    },
];

function DashboardPage() {
    const [dashboard, setDashboard] = useState<DashboardStats | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboard = async () => {
            try {
                const data = await getDashboardData();
                setDashboard(data);
            } catch (error) {
                console.error("Ошибка загрузки Dashboard:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboard();
    }, []);

    // Во время загрузки отображается анимация
    if (loading) {
        return <div className="text-center py-5">
            <div className="spinner-border text-primary" />
        </div>;
    }

    if (!dashboard) {
        return <div className="alert alert-danger">
            Не удалось загрузить данные панели управления.
        </div>;
    }



    return (
        <div className="home-page">

            {/* Header */}
            <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mb-4">
                <div>
                    <h1 className="fw-semibold mb-1">
                        Панель управления
                    </h1>
                    <p className="text-secondary mb-0">
                        Добро пожаловать в редакцию!
                    </p>
                </div>

                <Link
                    to="/articles/new"
                    className="btn btn-primary px-4 py-2"
                >
                    <i className="bi bi-plus-lg me-2"></i>
                    Новая статья
                </Link>
            </div>

            {/* Statistics */}
            <div className="row g-3 mb-5">

                {/* Total articles */}
                <div className="col-12 col-sm-6 col-xl-3">
                    <div className="card border-0 shadow-sm rounded-3 h-100">
                        <div className="card-body p-4">
                            <i className="bi bi-file-text fs-4 text-primary"></i>
                            <h2 className="mt-3 mb-1">{dashboard.total}</h2>
                            <p className="text-secondary mb-0">
                                Всего статей
                            </p>
                        </div>
                    </div>
                </div>

                {/* Published */}
                <div className="col-12 col-sm-6 col-xl-3">
                    <div className="card border-0 shadow-sm rounded-3 h-100">
                        <div className="card-body p-4">
                            <i className="bi bi-check-circle fs-4 text-success"></i>
                            <h2 className="mt-3 mb-1">{dashboard.published}</h2>
                            <p className="text-secondary mb-0">
                                Опубликовано
                            </p>
                        </div>
                    </div>
                </div>

                {/* Ready for publication */}
                <div className="col-12 col-sm-6 col-xl-3">
                    <div className="card border-0 shadow-sm rounded-3 h-100">
                        <div className="card-body p-4">
                            <i className="bi bi-send fs-4 text-info"></i>
                            <h2 className="mt-3 mb-1">{dashboard.ready}</h2>
                            <p className="text-secondary mb-0">
                                Готовы к публикации
                            </p>
                        </div>
                    </div>
                </div>

                {/* Drafts */}
                <div className="col-12 col-sm-6 col-xl-3">
                    <div className="card border-0 shadow-sm rounded-3 h-100">
                        <div className="card-body p-4">
                            <i className="bi bi-file-earmark fs-4 text-warning"></i>
                            <h2 className="mt-3 mb-1">{dashboard.drafts}</h2>
                            <p className="text-secondary mb-0">
                                Черновики
                            </p>
                        </div>
                    </div>
                </div>

            </div>

            {/* Articles header */}
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h3 className="fw-semibold mb-0">
                    Последние статьи
                </h3>

                <Link to="/articles" className="text-decoration-none">
                    Все статьи
                    <i className="bi bi-arrow-right ms-2"></i>
                </Link>
            </div>

            {/* Search */}
            <div className="input-group dashboard-search mb-4">
                <span className="input-group-text bg-white border-end-0">
                    <i className="bi bi-search text-secondary"></i>
                </span>

                <input
                    type="search"
                    className="form-control border-start-0"
                    placeholder="Поиск статей..."
                />
            </div>

            {/* Article list */}
            <div className="d-flex flex-column gap-3">

                {articles.map((article) => (
                    <div
                        key={article.id}
                        className="card border-0 shadow-sm rounded-3 article-card"
                    >
                        <div className="card-body p-3">
                            <div className="d-flex align-items-center gap-3">

                                <img
                                    src={article.image}
                                    alt=""
                                    className="article-thumbnail rounded-3"
                                />

                                <div className="flex-grow-1">
                                    <h5 className="fw-semibold mb-2">
                                        {article.title}
                                    </h5>

                                    <div className="d-flex flex-wrap gap-3 text-secondary small">
                                        <span>
                                            <i className="bi bi-calendar3 me-1"></i>
                                            {article.date}
                                        </span>

                                        <span>
                                            <i className="bi bi-tag me-1"></i>
                                            {article.category}
                                        </span>
                                    </div>
                                </div>

                                <span className={`badge ${
                                    article.status === "Опубликовано"
                                        ? "bg-success-subtle text-success"
                                        : "bg-warning-subtle text-warning-emphasis"
                                }`}>
                                    {article.status}
                                </span>

                                <Link
                                    to={`/articles/${article.id}/edit`}
                                    className="btn btn-light border"
                                    title="Редактировать"
                                >
                                    <i className="bi bi-pencil"></i>
                                </Link>

                            </div>
                        </div>
                    </div>
                ))}

            </div>

        </div>
    );
}

export default DashboardPage;
