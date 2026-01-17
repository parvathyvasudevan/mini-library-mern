import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";

const Navbar = () => {
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);


  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  const isActive = (path) => location.pathname === path;

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled
          ? "bg-slate-900/90 backdrop-blur-lg shadow-lg border-b border-white/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
         
          <Link to="/" className="group relative flex items-center gap-2">
            <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-tr from-cyan-400 to-blue-600 shadow-lg shadow-cyan-500/20 transition-transform duration-300 group-hover:scale-105">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                className="h-5 w-5 text-white"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
                />
              </svg>
            </div>
            <span className="text-2xl font-bold tracking-tight text-white">
              Mini<span className="text-cyan-400">Library</span>
            </span>
          </Link>

       
          <div className="hidden md:flex items-center gap-8">
            <NavLink to="/" active={isActive("/")}>
              Home
            </NavLink>
            
            {token && (
              <>
                <NavLink to="/my-books" active={isActive("/my-books")}>
                  My Books
                </NavLink>
                <NavLink to="/requests" active={isActive("/requests")}>
                  Requests
                </NavLink>
              </>
            )}
            
            <div className="h-6 w-px bg-white/10" />

            {token ? (
              <div className="flex items-center gap-4">
                 <span className="hidden lg:block text-sm font-medium text-gray-300">
                  Welcome, <span className="text-cyan-400">{JSON.parse(localStorage.getItem("user") || "{}").name}</span>
                </span>
                <button
                  onClick={logout}
                  className="rounded-full bg-white/5 px-6 py-2 text-sm font-semibold text-white transition-all hover:bg-red-500/20 hover:text-red-400 hover:shadow-lg hover:shadow-red-500/10 active:scale-95"
                >
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-4">
                <Link
                  to="/login"
                  className="text-sm font-medium text-gray-300 transition-colors hover:text-white"
                >
                  Log in
                </Link>
                <Link
                  to="/signup"
                  className="group relative overflow-hidden rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-cyan-500/25 transition-all hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:scale-95"
                >
                  <span className="relative z-5">Sign Up</span>
                  <div className="absolute inset-0 -z-0 bg-gradient-to-r from-blue-600 to-cyan-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};


const NavLink = ({ to, children, active }) => (
  <Link
    to={to}
    className={`relative text-sm font-medium transition-colors duration-300 ${
      active ? "text-cyan-400" : "text-gray-300 hover:text-white"
    }`}
  >
    {children}
    <span
      className={`absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-cyan-400 transition-opacity duration-300 ${
        active ? "opacity-100" : "opacity-0"
      }`}
    />
  </Link>
);

export default Navbar;