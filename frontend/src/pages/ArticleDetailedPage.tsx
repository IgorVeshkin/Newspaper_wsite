import { useState, useEffect } from "react";
import { useParams, useNavigate, useOutletContext } from "react-router";

import type { MainLayoutContext } from "../types/layout";

import {
    getArticleByUuid
} from "../api/articles";

import type { ArticleDetail } from "../types/api";

import { tiptapToHtml } from "../utils/tiptapToHtml";

import "./ArticleDetailedPage.css";

import { Link } from "react-router";


function ArticleDetailedPage() {

    const { articleId } = useParams();

    const { user } = useOutletContext<MainLayoutContext>();

    const [article, setArticle] = useState<ArticleDetail | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate("/articles/");
    };


    useEffect(() => {

        if (!articleId) {
            setError("UUID статьи не указан");
            setLoading(false);
            return;
        }

        const fetchArticle = async () => {
            try {
                setLoading(true);

                const data = await getArticleByUuid(articleId);

                setArticle(data);

            } catch (error) {
                console.error(error);
                setError("Не удалось загрузить статью");
            } finally {
                setLoading(false);
            }
        };

        fetchArticle();

    }, [articleId]);


    if (loading) return <p>Загрузка статьи...</p>;

    if (error) return <p className="text-danger">{error}</p>;

    if (!article) return <p>Статья не найдена</p>;


    return (
        <main className="article-detailed-page">
            
            <div className={`d-flex flex-row justify-content-${user ? "between" : "start"}`}>
            <button
                className="btn btn-outline-primary article-back-btn d-flex flex-row gap-2"
                onClick={handleGoBack}
            >
                <i className="bi bi-arrow-left"></i>
                <span>Назад</span>
            </button>

            {user &&
                <Link
                    to={`/articles/${article.uuid}/edit`}
                    className="btn btn-primary"
                >
                    <i className="bi bi-pencil me-2"></i>
                    Редактировать
                </Link>
            }

            </div>

            <article className="article-container">

                <h1>{article.title}</h1>

                <div className="article-meta d-flex flex-column gap-3 mb-2">
                    
                    <div className="d-flex flex-row gap-2">
                        <i className="bi bi-person-fill"></i>
                        <span>{article.author_name}</span>
                    </div>

                    <div className="d-flex flex-row gap-2">
                        <i className="bi bi-calendar3"></i>
                        <span>{article.create_date}</span>
                    </div>

                </div>

                {article.cover_image && (
                    <img
                        className="article-cover"
                        src={article.cover_image}
                        alt={article.title}
                    />
                )}

                <div
                    className="article-content"
                    dangerouslySetInnerHTML={{
                        __html: tiptapToHtml(article.content)
                    }}
                />

            </article>

        </main>
    );
}

export default ArticleDetailedPage;