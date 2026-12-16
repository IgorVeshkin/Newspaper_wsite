import React, { useState, useEffect } from "react";

import RichTextEditor from "../components/editor/RichTextEditor";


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
    <div>

      <h1>{message}</h1>

      <input 
        value={message} 
        onChange={handleMessageChange} 
        />

        <RichTextEditor />

    </div>
  );
}

export default ArticleEditingPage;
