import React from "react";
import { useLoaderData } from "react-router-dom";
import MovieCard from "../components/ui/MovieCard";

const Movie = () => {
  const moviesData = useLoaderData();

  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-18 p-9 bg-black min-h-screen">
      {moviesData.Search.map((curMovie) => (
        <MovieCard key={curMovie.imdbID} curMovie={curMovie} />
      ))}
    </ul>
  );
};

export default Movie;
