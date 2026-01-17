import { Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Home from "./pages/Home";
import Login from "./pages/login";
import Signup from "./pages/signup";
import AddBook from "./pages/addbook";
import EditBook from "./pages/editbook";
import BookList from "./pages/booklist";
import BookDetails from "./pages/bookdetails";
import Requests from "./pages/requests";
import MyBooks from "./pages/mybooks";

const App = () => {
  return (
    <div className="bg-slate-950 min-h-screen text-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/books" element={<BookList />} />
        <Route path="/book/:id" element={<BookDetails />} />
        <Route path="/add-book" element={<AddBook />} />
        <Route path="/edit-book/:id" element={<EditBook />} />
        <Route path="/my-books" element={<MyBooks />} />
        <Route path="/requests" element={<Requests />} />
      </Routes>
    </div>
  );
};

export default App;

