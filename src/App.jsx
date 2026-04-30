import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import ShopPage from "./pages/ShopPage.jsx";
import DetailPage from "./pages/DetailPage.jsx";
import BoardPage from "./pages/BoardPage.jsx";
import QnaPage from "./pages/QnaPage.jsx";
import LoginPage from "./pages/LoginPage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/detail/:id" element={<DetailPage />} />
        <Route path="/board" element={<BoardPage />} />
        <Route path="/qna" element={<QnaPage />} />
        <Route path="/login" element={<LoginPage />} />
      </Route>
    </Routes>
  );
}

export default App;