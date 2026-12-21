import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";

import RichTextEditor from "../components/editor/RichTextEditor";

import "./ArticleCreateEditPage.css";

import {
    createArticle,
    updateArticle
} from "../api/articles";

import type { JSONContent } from "@tiptap/core";


interface Article {
    id: number;
    title: string;
    coverImage: File | null;
    content: object;
}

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

  const [author, setAuthor] = useState<string>(
    "f01002bf-25ec-49c4-8765-a5d76dda68b0"
);

  const [saving, setSaving] = useState<boolean>(false);

  useEffect(() => {
      if (isEditing) {
          // TODO: Fetch article from Django REST API.
          // Example:
          // axios.get(`/api/articles/${articleId}/`)
          //     .then(response => {
          //         setTitle(response.data.title);
          //         setContent(response.data.content);
          //     });
      }
  }, [articleId, isEditing]);

//   const handleSave = () => {
//       const formData = new FormData();

//       formData.append("title", title);
//       formData.append("content", JSON.stringify(content));

//       if (coverImage) {
//           formData.append("cover_image", coverImage);
//       }

//       if (isEditing) {
//           // TODO: PUT/PATCH request to update an article.
//           console.log("Updating article:", formData);
          
//           console.log("FormData contents:");

//           for (const [key, value] of formData.entries()) {
//               console.log(`${key}:`, value);
//           }

//       } else {
//           // TODO: POST request to create a new article.
//           console.log("Creating article:", formData);

//           console.log("FormData contents:");

//           for (const [key, value] of formData.entries()) {
//               console.log(`${key}:`, value);
//           }
//       }
//   };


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

        const formData = {
            title: title.trim(),
            content,
            cover_image: coverImage,
            author,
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
        </div>

          <RichTextEditor 
            content={content}
            onChange={(newContent) => setContent(newContent)}
            onSave={handleSave}
            onCancel={() => navigate("/articles")}
          />

      </>

  );
}

export default ArticleCreateEditPage;
