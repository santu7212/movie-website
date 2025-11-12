 import React from "react";
import { useLoaderData, useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

const MovieDetails = () => {
  const movieData = useLoaderData();
  const navigate = useNavigate();

  if (!movieData) {
    return (
      <div className="flex items-center justify-center h-screen bg-neutral-900 text-white text-lg">
        <p>Loading movie details...</p>
      </div>
    );
  }

  const {
    Title,
    Year,
    Poster,
    Plot,
    Genre,
    Director,
    Actors,
    BoxOffice,
    imdbRating,
  } = movieData;

  return (
    <div className="min-h-screen bg-gradient-to-b from-neutral-900 via-neutral-950 to-black text-white flex items-center justify-center px-4 py-10">
      <div className="max-w-4xl w-full bg-neutral-900/70 backdrop-blur-lg rounded-2xl shadow-xl overflow-hidden border border-neutral-800">
        {/* Header section with back button */}
        <div className="flex items-center justify-between p-4 border-b border-neutral-800">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 text-gray-400 hover:text-white transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="text-sm font-medium">Back</span>
          </button>
          <h1 className="text-xl font-bold tracking-wide text-white">{Title}</h1>
        </div>

        {/* Content area */}
        <div className="flex flex-col md:flex-row p-6 gap-6">
          {/* Poster */}
          <div className="flex-shrink-0 mx-auto md:mx-0">
            <img
              src={Poster !== "N/A" ? Poster : "/placeholder.jpg"}
              alt={Title}
              className="w-72 h-auto rounded-xl shadow-md hover:scale-105 transition-transform duration-300"
            />
          </div>

          {/* Movie info */}
          <div className="flex flex-col justify-center space-y-4">
            <h2 className="text-3xl font-extrabold text-white">{Title}</h2>
            <p className="text-gray-400 italic">{Genre} • {Year}</p>
            <p className="text-gray-300 text-sm leading-relaxed">{Plot}</p>

            <div className="flex flex-col gap-2 text-gray-400 text-sm">
              <p>
                <span className="text-gray-300 font-semibold">Director:</span>{" "}
                {Director}
              </p>
              <p>
                <span className="text-gray-300 font-semibold">Actors:</span>{" "}
                {Actors}
              </p>
              {BoxOffice && (
                <p>
                  <span className="text-gray-300 font-semibold">Box Office:</span>{" "}
                  {BoxOffice}
                </p>
              )}
              {imdbRating && (
                <p>
                  <span className="text-gray-300 font-semibold">IMDb Rating:</span>{" "}
                  ⭐ {imdbRating}/10
                </p>
              )}
            </div>

            {/* Gradient line */}
            <div className="h-1 w-32 bg-gradient-to-r from-blue-500 to-red-500 rounded-full mt-4"></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MovieDetails;
