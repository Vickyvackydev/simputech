import { Routes, Route, Navigate } from "react-router-dom";
import MainPage from "./layout";
import AdminPage from "./ui/admin";
import ArticleView from "./ui/article";

function App() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />} />
      <Route path="/admin" element={<AdminPage />} />
      <Route path="/admin/*" element={<AdminPage />} />
      <Route path="/insights/:slug" element={<ArticleView />} />
      {/* Fallback redirect */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
