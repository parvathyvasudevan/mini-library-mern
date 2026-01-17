import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";

const BookDetails = () => {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);
  const [borrowRequest, setBorrowRequest] = useState(null);
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user") || "{}");
  const isOwner = (book?.owner?._id || book?.owner) === user._id;

  useEffect(() => {
    fetchBook();
  }, [id]);

  useEffect(() => {
    if (book) {
      if (isOwner) {
        fetchOwnerRequests();
      } else {
        fetchMyRequests();
      }
    }
  }, [book, isOwner]);

  const fetchBook = async () => {
    try {
      const res = await API.get(`/book/${id}`);
      setBook(res.data);
    } catch (err) {
      console.error("Failed to fetch book", err);
    } finally {
      setLoading(false);
    }
  };

  const fetchOwnerRequests = async () => {
    try {
      const res = await API.get("/borrow/request");
    
      const reqs = res.data.filter(r => r.book._id === id);
      const activeReq = reqs.find(r => ["Requested", "Accepted"].includes(r.status));
      
      const lastReturned = reqs.filter(r => r.status === "Returned").sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0];
      
      setBorrowRequest(activeReq || lastReturned);
    } catch (err) {
      console.error("Failed to fetch request details", err);
    }
  };

  const fetchMyRequests = async () => {
    try {
      const res = await API.get("/borrow/my-requests");
       const reqs = res.data.filter(r => r.book._id === id);
       const activeReq = reqs.find(r => ["Requested", "Accepted"].includes(r.status));
       const lastReturned = reqs.filter(r => r.status === "Returned").sort((a,b) => new Date(b.updatedAt) - new Date(a.updatedAt))[0];

      setBorrowRequest(activeReq || lastReturned);
    } catch (err) {
      console.error("Failed to fetch request details", err);
    }
  };

  const requestBorrow = async () => {
    setBorrowing(true);
    try {
      await API.post(`/borrow/request/${id}`);
      alert("Borrow request sent successfully! 📚");
      navigate("/books");
    } catch (err) {
      console.error(err);
      alert("Failed to request borrow: " + (err.response?.data?.message || err.message));
    } finally {
      setBorrowing(false);
    }
  };

  const handleAction = async (action) => {
    if (!borrowRequest) return;
    try {
      if (action === "accept") {
        await API.patch(`/borrow/accepted/${borrowRequest._id}`);
      } else {
        await API.patch(`/borrow/reject/${borrowRequest._id}`);
      }
      alert(`Request ${action}ed successfully`);
      fetchBook();
      setBorrowRequest(null);
    } catch (err) {
      console.error(err);
      alert(`Failed to ${action} request`);
    }
  };

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>
      </div>
    );
  }

  if (!book) {
    return (
      <div className="flex h-screen items-center justify-center bg-slate-950 text-white">
        <p>Book not found.</p>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-950 p-6 pt-24">
      <div className="flex w-full max-w-5xl flex-col gap-10 overflow-hidden rounded-3xl bg-slate-900/50 p-8 shadow-2xl backdrop-blur-sm border border-white/5 md:flex-row">
        
        <div className="w-full md:w-1/3">
          <div className="aspect-[2/3] w-full overflow-hidden rounded-xl bg-slate-800 shadow-xl shadow-cyan-500/10">
            <img
              src={`http://localhost:5000${book.image}`}
              alt={book.title}
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
              onError={(e) => { e.target.src = "https://placehold.co/400x600?text=No+Cover"; }}
            />
          </div>
        </div>

        <div className="flex w-full flex-col justify-center md:w-2/3">
          <div className="mb-4">
             <span className="rounded-full bg-cyan-500/10 px-3 py-1 text-sm font-semibold text-cyan-400">
              {book.category}
            </span>
          </div>
          
          <h1 className="mb-2 text-4xl font-bold text-white md:text-5xl">{book.title}</h1>
          <p className="mb-6 text-xl text-gray-400">by <span className="text-white font-medium">{book.author}</span></p>
          <p className="truncate text-xs text-gray-500 mt-1">Owner: {book.owner?.name || "Unknown"}</p>

          <div className="mb-8 space-y-4">
            <div className="flex items-center gap-2 text-gray-300">
               <span className={`inline-flex h-3 w-3 rounded-full ${book.status === 'Available' ? 'bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.5)]' : 'bg-amber-500'}`}></span>
               <span className="font-medium">{book.status}</span>
            </div>
          </div>

          <div className="flex gap-4 flex-wrap">
            {isOwner ? (
              <>
                 <button
                  onClick={() => navigate(`/edit-book/${book._id}`)}
                  className="rounded-xl bg-blue-600 px-6 py-3.5 text-lg font-bold text-white shadow-lg transition-all hover:bg-blue-500 active:scale-95"
                >
                  Edit Book
                </button>
                {book.status === "Requested" && borrowRequest?.status === "Requested" ? (
                  <>
                    <button
                      onClick={() => handleAction("accept")}
                      className="rounded-xl bg-green-600 px-6 py-3.5 text-lg font-bold text-white shadow-lg transition-all hover:bg-green-500 active:scale-95"
                    >
                      Accept Request
                    </button>
                    <button
                      onClick={() => handleAction("reject")}
                      className="rounded-xl bg-red-600 px-6 py-3.5 text-lg font-bold text-white shadow-lg transition-all hover:bg-red-500 active:scale-95"
                    >
                      Reject Request
                    </button>
                  </>
                ) : (
                   <button disabled className="rounded-xl bg-slate-800 px-6 py-3.5 text-lg font-bold text-gray-500 cursor-default">
                      {book.status === "Available" ? "You own this book" : `Status: ${book.status}`}
                   </button>
                )
              }
              </>
            ) : (
                book.status === "Available" ? (
                  <button
                    onClick={requestBorrow}
                    disabled={borrowing}
                    className="rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 px-8 py-3.5 text-lg font-bold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:-translate-y-1 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {borrowing ? "Sending Request..." : "Request to Borrow"}
                  </button>
                ) : (
                   <button
                    disabled
                    className="cursor-not-allowed rounded-xl bg-slate-800 px-8 py-3.5 text-lg font-bold text-gray-500"
                  >
                    Currently Unavailable
                  </button>
                )
            )}
            
             <button
                onClick={() => navigate(-1)}
                className="rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-lg font-semibold text-white transition-all hover:bg-white/10 active:scale-95"
              >
                Back
              </button>
          </div>

         
          {borrowRequest && (["Accepted", "Returned"].includes(borrowRequest.status)) && (
            <div className="mt-8 rounded-2xl bg-slate-800/50 p-6 border border-white/5">
              <h3 className="text-xl font-bold text-white mb-4">Borrow Details</h3>
              <div className="flex flex-wrap gap-4">
                 {borrowRequest.issuedDate && (
                  <div className="bg-slate-900 px-4 py-2 rounded-lg border border-white/10">
                    <span className="text-gray-400 text-sm block">Issued Date</span>
                    <span className="text-white font-medium">{new Date(borrowRequest.issuedDate).toLocaleDateString()}</span>
                  </div>
                 )}
                 {borrowRequest.returnDate && (
                  <div className="bg-slate-900 px-4 py-2 rounded-lg border border-white/10">
                    <span className="text-gray-400 text-sm block">Returned Date</span>
                    <span className="text-white font-medium">{new Date(borrowRequest.returnDate).toLocaleDateString()}</span>
                  </div>
                 )}
                 {borrowRequest.status === "Accepted" && isOwner && (
                    <div className="bg-slate-900 px-4 py-2 rounded-lg border border-white/10">
                      <span className="text-gray-400 text-sm block">Borrowed By</span>
                      <span className="text-white font-medium">{borrowRequest.requester?.name || "User"}</span>
                    </div>
                 )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BookDetails;