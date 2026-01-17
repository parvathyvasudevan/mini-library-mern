import React from "react";
import { Link } from "react-router-dom";
import floating from "../assets/books.jpg";

const Home = () => {
  return (
    <div 
      className="flex h-screen flex-col items-center justify-center bg-slate-950 px-4 text-center"
      style={{
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.7), rgba(0, 0, 0, 0.7)), url(${floating

        })`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed'
      }}
    >
      <h1 className="mb-6 text-5xl font-bold tracking-tight text-white md:text-7xl">
        Mini<span className="text-cyan-400">Library</span>
      </h1>
      <p className="mb-10 max-w-2xl text-lg text-gray-400 md:text-xl">
        Manage your book collection with elegance and ease. Track your reading, organize your shelves, and discover your next adventure.
      </p>
      
      <div className="flex flex-col gap-4 sm:flex-row">
        <Link
          to="/books"
          className="rounded-full bg-cyan-500 px-8 py-3 text-lg font-semibold text-white transition-all hover:bg-cyan-400 hover:shadow-lg hover:shadow-cyan-500/25 active:scale-95"
        >
          Browse Books
        </Link>
        <Link
          to="/signup"
          className="rounded-full border border-white/20 bg-white/5 px-8 py-3 text-lg font-semibold text-white transition-all hover:bg-white/10 active:scale-95"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default Home;
