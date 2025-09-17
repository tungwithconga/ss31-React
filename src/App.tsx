import { Routes, Route, Link } from "react-router-dom";
import PostManager from "./components/PostManager";

function App() {
  return (
    <div className="p-6">
      {/* Thanh menu */}
      <nav className="flex gap-4 mb-6">
        <Link to="/list-post" className="text-blue-600 hover:underline">
          Danh sách bài viết
        </Link>
        <Link to="/" className="text-blue-600 hover:underline">
          Trang chủ
        </Link>
      </nav>

      {/* Router */}
      <Routes>
        <Route path="/" element={<h2 className="text-xl">Trang chủ</h2>} />
        <Route path="/list-post" element={<PostManager />} />
      </Routes>
    </div>
  );
}

export default App;
