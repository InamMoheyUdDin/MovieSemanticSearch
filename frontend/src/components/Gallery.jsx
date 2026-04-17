import React from "react";
import MovieCard from "./MovieCard";

function Gallery(props) {
    if (props.movies.length === 0) {
        return <p>No movies found</p>;
    }

    return (
        <div className="gallery">
            {props.movies.map((movie, index) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}
        </div>
    )
}

export default Gallery