import React, { useState, useEffect } from "react";

import RichTextEditor from "../components/editor/RichTextEditor";

import "./ArticleEditingPage.css";


function ArticleEditingPage() {
  const [message, setMessage] = useState<string>("Добро пожаловать на страницу редактирования статьи!");

  useEffect(() => {
    console.log("Страница загружена")

    return () => {
      console.log("Страница выгружена")
    };
  }, []);

  const handleMessageChange = (e: React.ChangeEvent<HTMLInputElement>) : void => {
    setMessage(e.target.value)
  }


  return (
      <>
          
        <h1 className="flex-shrink-0">Редактирование статьи</h1>

        <input
            id="article-title"
            type="text"
            value={message}
            onChange={handleMessageChange}
            className="form-control form-control-lg rounded-3 shadow-sm my-4 flex-shrink-0"
            placeholder="Введите заголовок статьи..."
        />

          <RichTextEditor />

      </>

  );
}

export default ArticleEditingPage;
