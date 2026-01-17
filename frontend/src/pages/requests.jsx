import { useEffect, useState } from "react";
import API from "../api/axios";

const Requests = () => {
  const [incomingRequests, setIncomingRequests] = useState([]);
  const [myRequests, setMyRequests] = useState([]);
  const [activeTab, setActiveTab] = useState("incoming");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setLoading(true);
    try {
      const [incomingRes, myRes] = await Promise.all([
        API.get("/borrow/request"),
        API.get("/borrow/my-requests")
      ]);
      setIncomingRequests(incomingRes.data);
      setMyRequests(myRes.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async (id, action) => {
    try {
      if (action === "accept") {
        await API.patch(`/borrow/accepted/${id}`);
      } else {
        await API.patch(`/borrow/reject/${id}`);
      }
      fetchData();
      alert(`Request ${action}ed successfully`);
    } catch (err) {
      console.error(err);
      alert(`Failed to ${action} request`);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this request?")) return;
    try {
        await API.delete(`/borrow/request/${id}`);
        fetchData();
        alert("Request deleted successfully");
    } catch (err) {
        console.error(err);
        alert("Failed to cancel request");
    }
  };

  const handleReturn = async (id) => {
    if (!window.confirm("Confirm return of this book?")) return;
    try {
      await API.patch(`/borrow/return/${id}`);
      fetchData();
      alert("Book returned successfully! 📖");
    } catch (err) {
      console.error(err);
      alert("Failed to return book");
    }
  };

  if (loading) return (
    <div className="flex justify-center pt-24 min-h-screen bg-slate-950">
      <div className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-500 border-t-transparent"></div>
    </div>
  );

  return (
    <div className="min-h-screen pt-24 px-4 pb-12 max-w-4xl mx-auto bg-slate-950">
      <h1 className="text-3xl font-bold text-white mb-8 text-center">Manage Requests</h1>
      
      <div className="flex justify-center mb-8 gap-4">
        <button
          onClick={() => setActiveTab("incoming")}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            activeTab === "incoming" 
              ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25" 
              : "bg-slate-800 text-gray-400 hover:text-white"
          }`}
        >
          Incoming Requests
        </button>
        <button
          onClick={() => setActiveTab("sent")}
          className={`px-6 py-2 rounded-full font-medium transition-all ${
            activeTab === "sent" 
              ? "bg-cyan-500 text-white shadow-lg shadow-cyan-500/25" 
              : "bg-slate-800 text-gray-400 hover:text-white"
          }`}
        >
          My Sent Requests
        </button>
      </div>

      {activeTab === "incoming" ? (
        <div className="space-y-4">
          <h2 className="text-xl font-semibold text-gray-300 mb-4">Requests for Your Books</h2>
          {incomingRequests.length === 0 ? (
            <div className="text-center text-gray-500 bg-slate-900/50 p-8 rounded-xl border border-white/5">
              No pending requests found.
            </div>
          ) : (
            incomingRequests.map((req) => (
              <div key={req._id} className="flex flex-col sm:flex-row items-center justify-between bg-slate-900 p-6 rounded-xl border border-white/10 shadow-lg gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{req.book?.title}</h3>
                  <p className="text-gray-400">Requested by: <span className="text-cyan-400 font-medium">{req.requester?.name}</span></p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    <span className={`inline-block px-2 py-1 rounded text-xs font-semibold ${
                      req.status === 'Pending' ? 'bg-amber-500/10 text-amber-400' : 
                      req.status === 'Accepted' ? 'bg-green-500/10 text-green-400' : 
                      req.status === 'Returned' ? 'bg-blue-500/10 text-blue-400' :
                      'bg-red-500/10 text-red-400'
                    }`}>
                      {req.status}
                    </span>
                    {['Accepted', 'Returned'].includes(req.status) && (
                      <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-slate-800 text-gray-400 border border-white/5">
                        Issued: {req.issuedDate ? new Date(req.issuedDate).toLocaleDateString() : 'N/A'}
                      </span>
                    )}

                    {req.status === 'Returned' && req.returnDate && (
                       <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-slate-800 text-gray-400 border border-white/5">
                          Returned: {new Date(req.returnDate).toLocaleDateString()}
                        </span>
                    )}
                  </div>
                </div>
                
                {req.status === 'Pending' && (
                  <div className="flex gap-3 w-full sm:w-auto">
                    <button
                      onClick={() => handleAction(req._id, "accept")}
                      className="flex-1 sm:flex-none px-4 py-2 bg-green-600 hover:bg-green-500 text-white rounded-lg transition-colors font-medium shadow-lg shadow-green-500/20"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleAction(req._id, "reject")}
                      className="flex-1 sm:flex-none px-4 py-2 bg-red-600 hover:bg-red-500 text-white rounded-lg transition-colors font-medium shadow-lg shadow-red-500/20"
                    >
                      Reject
                    </button>
                  </div>
                )}
                {['Rejected', 'Returned'].includes(req.status) && (
                    <button
                        onClick={() => handleDelete(req._id)}
                         className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors font-medium text-sm"
                    >
                        Delete
                    </button>
                )}
              </div>
            ))
          )}
        </div>
      ) : (
        <div className="space-y-4">
           <h2 className="text-xl font-semibold text-gray-300 mb-4">Books You Want to Borrow</h2>
           {myRequests.length === 0 ? (
            <div className="text-center text-gray-500 bg-slate-900/50 p-8 rounded-xl border border-white/5">
              You haven't requested any books yet.
            </div>
          ) : (
            myRequests.map((req) => (
              <div key={req._id} className="flex flex-col sm:flex-row items-center justify-between bg-slate-900 p-6 rounded-xl border border-white/10 shadow-lg gap-4">
                <div>
                  <h3 className="text-xl font-bold text-white">{req.book?.title}</h3>
                  <p className="text-gray-400">Owner: <span className="text-cyan-400 font-medium">{req.owner?.name}</span></p>
                  <div className="flex flex-wrap gap-2 mt-2">
                    {['Accepted', 'Returned'].includes(req.status) && (
                      <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-slate-800 text-gray-400 border border-white/5">
                        Issued: {req.issuedDate ? new Date(req.issuedDate).toLocaleDateString() : 'N/A'}
                      </span>
                    )}

                      {req.status === 'Returned' && req.returnDate && (
                        <span className="inline-block px-2 py-1 rounded text-xs font-semibold bg-slate-800 text-gray-400 border border-white/5">
                            Returned: {new Date(req.returnDate).toLocaleDateString()}
                          </span>
                      )}
                  </div>
                </div>
                
                <div className="flex items-center gap-3 w-full sm:w-auto">
                   <span className={`px-4 py-2 rounded-lg font-bold text-sm text-center flex-1 sm:flex-none ${
                      req.status === 'Pending' ? 'bg-amber-500/20 text-amber-400 border border-amber-500/30' : 
                      req.status === 'Accepted' ? 'bg-green-500/20 text-green-400 border border-green-500/30' : 
                      'bg-red-500/20 text-red-400 border border-red-500/30'
                    }`}>
                      {req.status}
                    </span>
                    
                    {req.status === 'Pending' && (
                      <button 
                        onClick={() => handleDelete(req._id)}
                        className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors font-medium text-sm flex-1 sm:flex-none"
                      >
                        Cancel Request
                      </button>
                    )}

                    {req.status === 'Accepted' && (
                      <button 
                        onClick={() => handleReturn(req._id)}
                        className="px-4 py-2 bg-gradient-to-r from-blue-600 to-cyan-500 text-white rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all font-medium text-sm flex-1 sm:flex-none"
                      >
                        Return Book
                      </button>
                    )}
                    {['Rejected', 'Returned'].includes(req.status) && (
                       <button
                           onClick={() => handleDelete(req._id)}
                            className="px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors font-medium text-sm flex-1 sm:flex-none"
                       >
                           Delete
                       </button>
                   )}
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default Requests;
