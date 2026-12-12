import { Routes, Route } from "react-router";

import HomePage from "./pages/HomePage";
import ArticleEditingPage from "./pages/ArticleEditingPage";

function App() {

  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/edit" element={<ArticleEditingPage />} />
    </Routes>
  )
}

export default App
