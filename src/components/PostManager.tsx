import { useEffect, useState } from "react";
import axios from "axios";

interface Post {
  id?: number;
  title: string;
  image: string;
  content: string;
  date: string;
  status: string;
}

export default function PostManager() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");

  const API_URL = "http://localhost:3000/posts";

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    try {
      const res = await axios.get<Post[]>(API_URL);
      setPosts(res.data);
    } catch (error) {
      console.error("Lỗi khi lấy danh sách:", error);
    }
  };

  const handleAddPost = async () => {
    if (!title || !image || !content) {
      alert("Vui lòng nhập đầy đủ thông tin!");
      return;
    }

    const newPost: Post = {
      title,
      image,
      content,
      date: new Date().toLocaleDateString("vi-VN"),
      status: "Đã xuất bản"
    };

    try {
      await axios.post(API_URL, newPost);
      fetchPosts();
      setTitle("");
      setImage("");
      setContent("");
    } catch (error) {
      console.error("Lỗi khi thêm bài viết:", error);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa?")) return;

    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchPosts();
    } catch (error) {
      console.error("Lỗi khi xóa bài viết:", error);
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Quản lý bài viết</h2>

      <div className="max-w-lg mx-auto bg-white p-6 rounded-xl shadow-md mb-8">
        <h3 className="text-lg font-semibold mb-4">Thêm mới bài viết</h3>
        <input
          className="w-full p-2 mb-3 border rounded-lg focus:ring focus:ring-blue-300"
          placeholder="Tiêu đề"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="w-full p-2 mb-3 border rounded-lg focus:ring focus:ring-blue-300"
          placeholder="Hình ảnh (URL)"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <textarea
          className="w-full p-2 mb-3 border rounded-lg focus:ring focus:ring-blue-300"
          placeholder="Nội dung"
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button
          onClick={handleAddPost}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Thêm bài viết
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full border-collapse bg-white shadow-md rounded-xl overflow-hidden">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 border">STT</th>
              <th className="p-3 border">Tiêu đề</th>
              <th className="p-3 border">Hình ảnh</th>
              <th className="p-3 border">Ngày viết</th>
              <th className="p-3 border">Trạng thái</th>
              <th className="p-3 border">Chức năng</th>
            </tr>
          </thead>
          <tbody>
            {posts.map((post, index) => (
              <tr key={post.id} className="text-center hover:bg-gray-50">
                <td className="p-3 border">{index + 1}</td>
                <td className="p-3 border font-medium">{post.title}</td>
                <td className="p-3 border">
                  <img
                    src={post.image}
                    alt=""
                    className="w-16 h-16 object-cover rounded-md mx-auto"
                  />
                </td>
                <td className="p-3 border">{post.date}</td>
                <td className="p-3 border">
                  <span className="px-3 py-1 text-sm rounded-full bg-green-100 text-green-700">
                    {post.status}
                  </span>
                </td>
                <td className="p-3 border space-x-2">
                  <button
                    onClick={() => handleDelete(post.id!)}
                    className="bg-red-500 text-white px-3 py-1 rounded-lg hover:bg-red-600 transition"
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
