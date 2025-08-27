"use client";
import { useState } from "react";
import { movies, Movie } from "./data";

const Movies = () => {
  const [category, setCategory] = useState("All");

  const categories = ["All", "Action", "Thriller", "Animation", "Horror", "Drama", "Sci-Fi"];

  const filteredMovies =
    category === "All" ? movies : movies.filter((m) => m.category === category);

  return (
    <div className="p-8 bg-gray-900 min-h-screen">
      <h1 className="text-3xl text-white font-bold mb-6">Movies</h1>

      {/* Category Buttons */}
      <div className="flex flex-wrap gap-4 mb-8">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-4 py-2 rounded-full font-semibold ${
              category === cat ? "bg-blue-500 text-white" : "bg-gray-700 text-gray-300"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filteredMovies.map((movie: Movie) => (
          <div
            key={movie.id}
            className="bg-gray-800 rounded-lg overflow-hidden shadow-lg hover:scale-105 transition-transform duration-300"
          >
            <img
              src={movie.poster_path}
              alt={movie.title}
              className="w-full h-64 object-cover"
            />
            <div className="p-4">
              <h2 className="text-white font-bold text-lg">{movie.title}</h2>
              <p className="text-gray-400 text-sm">{movie.release_date}</p>
              <span className="text-sm mt-2 inline-block bg-blue-500 text-white px-2 py-1 rounded">
                {movie.category}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Movies;
