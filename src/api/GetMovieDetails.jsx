 import React from "react";

const getMovieDetails = async ({ params }) => {
  try {
    const id = params.movieID;

    // 👇 fetch single movie using dynamic ID and API key from .env
    const response = await fetch(
      `https://www.omdbapi.com/?i=${id}&apikey=${import.meta.env.VITE_API_KEY}`
    );

    if (!response.ok) {
      throw new Error("Failed to fetch movie details");
    }

    // ✅ must await the response.json()
    const data = await response.json();

    return data;
  } catch (error) {
    console.error("Error fetching movie details:", error.message);
    return null;
  }
};

export default getMovieDetails;
