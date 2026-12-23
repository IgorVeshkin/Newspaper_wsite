import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";

import RichTextEditor from "../components/editor/RichTextEditor";

import "./ArticleCreateEditPage.css";

import {
    createArticle,
    getArticleByUuid,
    updateArticle
} from "../api/articles";

import type { JSONContent } from "@tiptap/core";

import { getAuthors } from "../api/authors";
import type { Author } from "../types/api";

type ArticleStatus = "draft" | "ready" | "published";


function ArticleCreateEditPage() {

  const { articleId } = useParams();
  const navigate = useNavigate();

  const isEditing = Boolean(articleId);

  const [title, setTitle] = useState<string>("");

  const [content, setContent] = useState<JSONContent>({type: "doc",
    content: [
        {
            type: "paragraph",
            content: [
                {
                    type: "text",
                    text: "Начинайте писать..."
                }
            ]
        }
    ]});

  const [coverImage, setCoverImage] = useState<File | null>(null);

//   const [author, setAuthor] = useState<string>(
//     "f01002bf-25ec-49c4-8765-a5d76dda68b0"
// );

  const [authors, setAuthors] = useState<Author[]>([]);
  const [author, setAuthor] = useState("");

  const [status, setStatus] = useState<ArticleStatus>("draft");

  const [existingCoverImage, setExistingCoverImage] =
    useState<string | null>(null);

  const [loadingArticle, setLoadingArticle] = useState(false);

  const [loadingAuthors, setLoadingAuthors] = useState(true);

  const [saving, setSaving] = useState<boolean>(false);

   // Загрузка списка авторов
    useEffect(() => {
        const fetchAuthors = async () => {
            try {
                setLoadingAuthors(true);

                const data = await getAuthors();

                setAuthors(data);
            } catch (error) {
                console.error("Ошибка загрузки авторов:", error);
                alert("Не удалось загрузить список авторов");
            } finally {
                setLoadingAuthors(false);
            }
        };

        fetchAuthors();
    }, []);

  useEffect(() => {
    if (!isEditing || !articleId) {
        return;
    }

    const fetchArticle = async () => {
        try {
            setLoadingArticle(true);

            const article = await getArticleByUuid(articleId);

            setTitle(article.title);
            setContent(article.content);
            setAuthor(article.author);
            setStatus(article.status);
            setExistingCoverImage(article.cover_image);

        } catch (error) {
            console.error("Ошибка загрузки статьи:", error);
            alert("Не удалось загрузить статью для редактирования");
        } finally {
            setLoadingArticle(false);
        }
    };

        fetchArticle();
    }, [articleId, isEditing]);


const handleSave = async () => {
    if (!title.trim()) {
        alert("Введите заголовок статьи");
        return;
    }

    if (!content) {
        alert("Добавьте содержимое статьи");
        return;
    }

    if (!author) {
        alert("Выберите автора статьи");
        return;
    }


    try {
        setSaving(true);

        console.log("coverImage:", coverImage);
        console.log("Is File:", coverImage instanceof File);

        console.log("Status before saving:", status);

        const formData = {
            title: title.trim(),
            content,
            cover_image: coverImage,
            author,
            status,
        };

        let savedArticle;

        if (isEditing && articleId) {
            savedArticle = await updateArticle(articleId, formData);
        } else {
            savedArticle = await createArticle(formData);
        }

        navigate(`/articles/${savedArticle.uuid}`);

    } catch (error) {
        console.error("Error saving article:", error);
        alert("Не удалось сохранить статью");
    } finally {
        setSaving(false);
    }
};


  useEffect(() => {
    console.log("Страница загружена")

    return () => {
      console.log("Страница выгружена")
    };
  }, []);


  const handleCoverImageChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ): void => {
      const file = e.target.files?.[0] ?? null;

      if (file) {
          setCoverImage(file);
      }
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) : void => {
    setTitle(e.target.value)
  }

  if (loadingArticle) {
    return (
        <div className="text-center py-5">
            <div className="spinner-border text-primary" />
            <p className="text-secondary mt-2">
                Загрузка статьи...
            </p>
        </div>
    );
}

  return (
      <>
          
        <h1 className="flex-shrink-0">
          {isEditing ? "Редактирование статьи" : "Создание статьи"}
        </h1>

        <input
            id="article-title"
            type="text"
            value={title}
            onChange={handleTitleChange}
            className="form-control form-control-lg rounded-3 shadow-sm my-3 flex-shrink-0"
            placeholder="Введите заголовок статьи..."
        />

        {/* Выбор обложки */}
        <div className="mb-3">
          <label htmlFor="cover-image" className="form-label">
              Обложка статьи
          </label>

          <input
              id="cover-image"
              type="file"
              accept="image/*"
              className="form-control"
              onChange={handleCoverImageChange}
           />

           {existingCoverImage && !coverImage && (
            <small className="text-secondary mt-1 d-block">
                Текущая обложка: {" "}
                <a
                    href={new URL(existingCoverImage, window.location.origin).href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-decoration-none"
                >
                    {decodeURIComponent(existingCoverImage.split("/").pop() || "")}
                </a>

            </small>
            )}
        </div>

        
        {/* Автор и статус */}
        <div className="row mb-3">

            {/* Выбор автора */}
            <div className="col-md-6 mb-3">
                <label htmlFor="article-author" className="form-label">
                    Автор статьи
                </label>

                <select
                    id="article-author"
                    className="form-select"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    disabled={loadingAuthors}
                >
                    <option value="">
                        {loadingAuthors
                            ? "Загрузка авторов..."
                            : "Выберите автора"}
                    </option>

                    {authors.map((author) => (
                        <option key={author.uuid} value={author.uuid}>
                            {author.last_name} {author.first_name} {author.patronymic}
                        </option>
                    ))}
                </select>

                {!loadingAuthors && authors.length === 0 && (
                    <small className="text-danger">
                        Список авторов пуст
                    </small>
                )}
            </div>

            {/* Выбор статуса */}
            <div className="col-md-6 mb-3">
                <label htmlFor="article-status" className="form-label">
                    Статус статьи
                </label>

                <select
                    id="article-status"
                    className="form-select"
                    value={status}
                    onChange={(e) =>
                        setStatus(e.target.value as ArticleStatus)
                    }
                >
                    <option value="draft">Черновик</option>
                    <option value="ready">Готова к публикации</option>
                    <option value="published">Опубликована</option>
                </select>
            </div>

        </div>



          <RichTextEditor 
            content={content}
            onChange={(newContent) => setContent(newContent)}
            onSave={handleSave}
            onCancel={() => navigate(isEditing ? `/articles/${articleId}` : "/dashboard")}
          />

      </>

  );
}

export default ArticleCreateEditPage;
