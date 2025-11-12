import React from "react";

const getMovieData = async () => {
  try {
    const response = await fetch(import.meta.env.VITE_MOVIE_API);
    const data = response.json();
    return data;
  } catch (error) {
    console.log(error.message);
  }
};

export default getMovieData;
