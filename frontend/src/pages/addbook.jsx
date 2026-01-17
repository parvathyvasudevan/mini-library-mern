import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";

export default function AddBook() {
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
  });
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setImage(e.target.files[0]);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!image) {
      setError("Please select a book cover image");
      setLoading(false);
      return;
    }

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("author", formData.author);
      data.append("category", formData.category);
      data.append("image", image);

      await API.post("/book/add", data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/books");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Failed to add book. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 pt-20">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm border border-white/5">
        <h2 className="mb-2 text-3xl font-bold text-white text-center">Add a New Book</h2>
        <p className="mb-8 text-center text-gray-400">Expand the library collection</p>
        
        {error && (
          <div className="mb-6 rounded-lg bg-red-500/10 p-4 text-sm text-red-400 border border-red-500/20">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Book Title</label>
            <input
              name="title"
              required
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-3 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors outline-none"
              placeholder="e.g. The Great Gatsby"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Author</label>
            <input
              name="author"
              required
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-3 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors outline-none"
              placeholder="e.g. F. Scott Fitzgerald"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Category</label>
            <input
              name="category"
              required
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-3 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors outline-none"
              placeholder="e.g. Fiction, History, Science"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Cover Image</label>
            <input
              type="file"
              accept="image/*"
              required
              onChange={handleFileChange}
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-2 text-gray-300 file:mr-4 file:rounded-full file:border-0 file:bg-cyan-500/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-cyan-500 hover:file:bg-cyan-500/20 transition-all cursor-pointer"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 p-3 font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed mt-6"
          >
            {loading ? "Adding Book..." : "Add Book"}
          </button>
        </form>
      </div>
    </div>
  );
}