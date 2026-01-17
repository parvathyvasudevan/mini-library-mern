import { useEffect, useState } from "react";
import API from "../api/axios";
import { Link } from "react-router-dom";

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBooks = async () => {
      setLoading(true);
      try {
        const res = await API.get(`/book/read?search=${search}&category=${category}`);
        setBooks(res.data);
      } catch (err) {
        console.error("Failed to fetch books", err);
      } finally {
        setLoading(false);
      }
    };

    const timer = setTimeout(() => {
      fetchBooks();
    }, 500);

    return () => clearTimeout(timer);
  }, [search, category]);

  return (
    <div className="min-h-screen pt-24 px-4 pb-12 max-w-7xl mx-auto">
      <div className="mb-10 text-center">
        <h1 className="text-4xl font-bold text-white mb-2">Explore Our Collection</h1>
        <p className="text-gray-400 mb-8">Find your next favorite book</p>
        
        <div className="flex flex-col md:flex-row justify-center gap-4 max-w-2xl mx-auto">
          <div className="relative w-full">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z" />
            </svg>
            <input
              className="w-full rounded-full bg-slate-900 border border-slate-700 py-3 pl-10 pr-4 text-white placeholder-gray-500 focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all"
              placeholder="Search title or author..."
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <select
            className="w-full md:w-48 rounded-full bg-slate-900 border border-slate-700 py-3 px-4 text-white focus:border-cyan-500 focus:ring-1 focus:ring-cyan-500 outline-none transition-all appearance-none cursor-pointer"
            onChange={(e) => setCategory(e.target.value)}
            value={category}
          >
            <option value="">All Categories</option>
            <option value="Fiction">Fiction</option>
            <option value="Science">Science</option>
            <option value="History">History</option>
            <option value="Biography">Autobiography</option>
            
          </select>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>
        </div>
      ) : books.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {books.map((book) => (
            <div key={book._id} className="group relative overflow-hidden rounded-xl bg-slate-900 border border-white/5 transition-all hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/10">
              <div className="aspect-[2/3] w-full overflow-hidden bg-slate-800 relative">
                <img
                  src={`http://localhost:5000${book.image}`}
                  alt={book.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  onError={(e) => { e.target.src = "https://placehold.co/400x600?text=No+Cover"; }}
                />
                
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex items-end p-4">
                   <Link
                    to={`/book/${book._id}`}
                    className="w-full rounded-lg bg-cyan-500 py-2 text-center text-sm font-semibold text-white shadow-lg transition-transform hover:bg-cyan-400 active:scale-95 translate-y-4 group-hover:translate-y-0 duration-300"
                  >
                    View Details
                  </Link>
                </div>
              </div>

              <div className="p-4">
                <div className="mb-2 flex items-center justify-between">
                  <span className="rounded-full bg-cyan-500/10 px-2.5 py-0.5 text-xs font-medium text-cyan-400">
                    {book.category}
                  </span>
                  <span className={`text-xs font-medium ${book.status === 'Available' ? 'text-green-400' : 'text-amber-400'}`}>
                    {book.status}
                  </span>
                </div>
                <h3 className="mb-1 truncate text-lg font-bold text-white" title={book.title}>{book.title}</h3>
                <p className="truncate text-sm text-gray-400">by {book.author}</p>
                <p className="truncate text-xs text-gray-500 mt-1">Owner: {book.owner?.name || "Unknown"}</p>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center">
          <div className="mb-4 rounded-full bg-slate-800 p-4">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="h-8 w-8 text-gray-500">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-white">No books found</h3>
          <p className="text-gray-400 mt-2">Try adjusting your search or category filter.</p>
        </div>
      )}
    </div>
  );
};

export default BookList;