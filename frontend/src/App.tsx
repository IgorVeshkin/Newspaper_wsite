import { Routes, Route } from "react-router";

import MainLayout from "./layouts/MainLayout";

import HomePage from "./pages/HomePage";
import ArticlesPage from "./pages/ArticlesPage";
import ArticleDetailedPage from "./pages/ArticleDetailedPage";
import ArticleEditingPage from "./pages/ArticleCreateEditPage";
import DashboardPage from "./pages/DashboardPage";
import AboutPage from "./pages/AboutPage";

import PageNotFound from "./pages/PageNotFound";


function App() {

  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/dashboard" element={<DashboardPage />} />
        
        <Route
          path="/articles/new"
          element={<ArticleEditingPage />}
        />

        <Route
          path="/articles/:articleId/edit"
          element={<ArticleEditingPage />}
        />

        <Route
          path="/articles/:articleId"
          element={<ArticleDetailedPage />}
        />

        <Route
          path="/articles"
          element={<ArticlesPage />}
        />

        <Route
          path="/about"
          element={<AboutPage />}
        />
        <Route path="*" element={<PageNotFound />} />
      </Route>
    </Routes>
  )
}

export default App
