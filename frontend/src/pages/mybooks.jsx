import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../api/axios";

const MyBooks = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchMyBooks();
  }, []);

  const fetchMyBooks = async () => {
    try {
      const res = await API.get("/book/my-books");
      setBooks(res.data);
    } catch (err) {
      console.error("Failed to fetch my books", err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this book?")) return;
    try {
      await API.delete(`/book/${id}`);
      setBooks(books.filter((book) => book._id !== id));
      alert("Book deleted successfully!");
    } catch (err) {
      console.error(err);
      alert("Failed to delete book");
    }
  };

  if (loading) {
    return (
      <div className="flex justify-center pt-24 min-h-screen bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 px-4 pb-12 bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold text-white">My Books</h2>
            <Link
                to="/add-book"
                className="bg-cyan-500 hover:bg-cyan-400 text-white font-bold py-2 px-6 rounded-full shadow-lg shadow-cyan-500/20 transition-all hover:-translate-y-0.5 active:scale-95"
            >
                + Add New Book
            </Link>
        </div>

        {books.length === 0 ? (
          <div className="py-20 text-center rounded-xl bg-slate-900/50 border border-white/5">
            <p className="text-xl text-gray-400 mb-4">You haven't added any books yet.</p>
            <Link
              to="/add-book"
              className="text-cyan-400 hover:text-cyan-300 font-semibold underline"
            >
              Share your first book!
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
            {books.map((book) => (
              <div
                key={book._id}
                className="group relative flex flex-col overflow-hidden rounded-xl bg-slate-900 shadow-xl transition-all duration-300 hover:-translate-y-2 hover:shadow-cyan-500/20 border border-white/5"
              >
                <div className="relative aspect-[2/3] w-full overflow-hidden">
                  <img
                    src={`http://localhost:5000${book.image}`}
                    alt={book.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                    onError={(e) => { e.target.src = "https://placehold.co/400x600?text=No+Cover"; }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <div className="mb-2">
                    <span className="rounded-full bg-cyan-500/10 px-2 py-0.5 text-xs font-medium text-cyan-400">
                      {book.category}
                    </span>
                  </div>
                  <h3 className="mb-1 truncate text-lg font-bold text-white" title={book.title}>{book.title}</h3>
                  <p className="truncate text-sm text-gray-400 mb-4">by {book.author}</p>
                  
                  <div className="mt-auto flex gap-2">
                     <Link
                        to={`/book/${book._id}`}
                        className="flex-1 rounded-lg bg-slate-800 py-2 text-center text-xs font-semibold text-white transition-colors hover:bg-slate-700"
                      >
                        View
                      </Link>
                      <Link
                        to={`/edit-book/${book._id}`}
                        className="flex-1 rounded-lg bg-blue-500/10 py-2 text-center text-xs font-semibold text-blue-400 transition-colors hover:bg-blue-500/20 hover:text-blue-300"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => handleDelete(book._id)}
                        className="flex-1 rounded-lg bg-red-500/10 py-2 text-center text-xs font-semibold text-red-400 transition-colors hover:bg-red-500/20 hover:text-red-300"
                      >
                        Delete
                      </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default MyBooks;
