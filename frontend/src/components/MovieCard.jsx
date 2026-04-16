import React from "react";

function MovieCard(props){
    return (
        <div>
            <h3>{props.movie.title}</h3>
            <p>{props.movie.overview}</p>
            <small>Genres: {props.movie.genres?.join(", ")}</small>
        </div>
    )
}

export default MovieCard