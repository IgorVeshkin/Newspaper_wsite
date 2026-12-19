import { useEffect } from "react";

function HomePage() {

  useEffect(() => {
    console.log("Страница загружена")

    return () => {
      console.log("Страница выгружена")
    };
  }, []);


  return (
    <div className="d-flex flex-column justify-content-center align-items-center text-center flex-grow-1">

      <h1>Добро пожаловать на главную страницу!</h1>

      <p className="text-secondary">
        Текст с информацией для главной страницы...        
      </p>

    </div>
  );
}

export default HomePage;
