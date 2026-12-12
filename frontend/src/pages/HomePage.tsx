import { useEffect } from "react";

function HomePage() {

  useEffect(() => {
    console.log("Страница загружена")

    return () => {
      console.log("Страница выгружена")
    };
  }, []);


  return (
    <div>

      <h1>Добро пожаловать на главную страницу!</h1>

      <h2>Тест с информацией для главной страницы...</h2>

    </div>
  );
}

export default HomePage;
