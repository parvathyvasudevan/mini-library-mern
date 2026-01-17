import { useEffect, useState } from "react";
import API from "../api/axios";
import { useNavigate, useParams } from "react-router-dom";

export default function EditBook() {
  const { id } = useParams();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "",
  });
  const [currentImage, setCurrentImage] = useState("");
  const [image, setImage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      const res = await API.get(`/book/${id}`);
      const { title, author, category, image } = res.data;
      setFormData({ title, author, category });
      setCurrentImage(image);
    } catch (err) {
      console.error(err);
      setError("Failed to fetch book details");
    } finally {
      setLoading(false);
    }
  };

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
    setSaving(true);
    setError("");

    try {
      const data = new FormData();
      data.append("title", formData.title);
      data.append("author", formData.author);
      data.append("category", formData.category);
      if (image) {
        data.append("image", image);
      }

      await API.patch(`/book/${id}`, data, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      navigate("/my-books");
    } catch (err) {
      console.error(err);
      setError(
        err.response?.data?.message || "Failed to update book. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  if (loading) return (
    <div className="flex justify-center pt-24 min-h-screen bg-slate-950">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>
    </div>
  );

  return (
    <div className="flex min-h-[80vh] items-center justify-center px-4 pt-20">
      <div className="w-full max-w-lg rounded-2xl bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm border border-white/5">
        <h2 className="mb-2 text-3xl font-bold text-white text-center">Edit Book</h2>
        <p className="mb-8 text-center text-gray-400">Update book details</p>
        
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
              value={formData.title}
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-3 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors outline-none"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Author</label>
            <input
              name="author"
              required
              value={formData.author}
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-3 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors outline-none"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Category</label>
            <input
              name="category"
              required
              value={formData.category}
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-3 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 transition-colors outline-none"
              onChange={handleChange}
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-400">Cover Image</label>
            <div className="flex items-center gap-4 mb-2">
              <img 
                src={`http://localhost:5000${currentImage}`} 
                alt="Current Cover" 
                className="h-16 w-12 object-cover rounded bg-slate-800"
                onError={(e) => { e.target.src = "https://placehold.co/400x600?text=No+Cover"; }}
              />
              <span className="text-sm text-gray-500">Current cover</span>
            </div>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="w-full rounded-lg bg-slate-800 border-slate-700 p-2 text-gray-300 file:mr-4 file:rounded-full file:border-0 file:bg-cyan-500/10 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-cyan-500 hover:file:bg-cyan-500/20 transition-all cursor-pointer"
            />
            <p className="mt-1 text-xs text-gray-500">Leave empty to keep current image</p>
          </div>

          <div className="flex gap-4 mt-6">
            <button
                type="button"
                onClick={() => navigate(-1)}
                className="flex-1 rounded-lg border border-white/10 bg-white/5 p-3 font-semibold text-white transition-all hover:bg-white/10 active:scale-95"
            >
                Cancel
            </button>
            <button
                type="submit"
                disabled={saving}
                className="flex-1 rounded-lg bg-gradient-to-r from-cyan-500 to-blue-600 p-3 font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
                {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
