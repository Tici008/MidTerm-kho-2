import React from "react";
import "./CardMovie.css";

function CardMovie({ clickMovie, episode, title, description, image }) {
  const extendMovie = () => {
    clickMovie(title, description);
  };
  return (
    <div onClick={extendMovie} className="cardMovie-container">
      <img src={image} />
      <div className="cardMovie-layer"></div>
      <div className="cardMovie-text">
        <p className="cardMovie-episode">Episode {episode}</p>
      </div>
      <div className="titleMovie-container">
        <p className="cardMovie-title">{title}</p>
      </div>
    </div>
  );
}

export default CardMovie;
