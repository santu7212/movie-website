 import React from "react";
import { NavLink } from "react-router-dom";

const MovieCard = ({ curMovie }) => {
  const { Poster, Title, Year,imdbID } = curMovie;

  return (
    <li className="bg-neutral-900 rounded-md overflow-hidden hover:scale-[1.02] transition-transform duration-300 shadow-sm">
      {/* Poster */}
      <img
        src={
          Poster !== "N/A"
            ? Poster
            : "https://via.placeholder.com/300x400?text=No+Image"
        }
        alt={Title}
        className="w-full aspect-[3/4] object-cover"
      />

      {/* Title + Year */}
      <div className="px-2 py-1 text-center">
        <p className="text-[13px] font-medium text-white truncate leading-tight">
          {Title}
        </p>
        <p className="text-[11px] text-gray-400">{Year}</p>
      </div>

      {/* Watch button */}
      <div className="flex justify-center pb-2">
        <NavLink to={`/movie/${imdbID}`}> 
        <button className="text-[11px] font-semibold text-blue-400 hover:text-blue-300 transition-colors duration-200">
          Watch Now
        </button>
        </NavLink>
      </div>
    </li>
  );
};

export default MovieCard;
