import React from "react";


function MovieCard({ movie }) {
    const IMAGE_BASE = "https://image.tmdb.org/t/p/w500";
    const imageUrl = movie.poster_path
        ? `${IMAGE_BASE}${movie.poster_path}`
        : "https://via.placeholder.com/500x750?text=No+Image";

    return (
        <div className="card">
            <img src={imageUrl} alt={movie.title} />

            <div className="overlay">
                <h3>{movie.title}</h3>
                <p>{movie.overview.slice(0, 80)}...</p>
            </div>
        </div>
    );
}

export default MovieCard;
