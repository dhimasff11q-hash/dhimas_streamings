import React, { useState } from 'react';
import './MovieCard.css';

const MovieCard = ({ movie }) => {
  const [isHovered, setIsHovered] = useState(false);

  // Inline styles untuk dynamic styling
  const cardStyle = {
    transform: isHovered ? 'scale(1.05) rotateY(5deg)' : 'scale(1) rotateY(0deg)',
    boxShadow: isHovered 
      ? '0 20px 40px rgba(233, 69, 96, 0.4)' 
      : '0 5px 15px rgba(0, 0, 0, 0.3)'
  };

  return (
    <div 
      className="movie-card"
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="movie-image-container">
        <img src={movie.image} alt={movie.title} className="movie-image" />
        <div className="movie-rating">⭐ {movie.rating}</div>
      </div>
      
      <div className="movie-info">
        <h3 className="movie-title">{movie.title}</h3>
        <p className="movie-year">{movie.year} • {movie.duration}</p>
        <p className="movie-genre">{movie.genre}</p>
      </div>

      {/* Hover Overlay dengan Deskripsi */}
      <div className={`movie-overlay ${isHovered ? 'show' : ''}`}>
        <div className="overlay-content">
          <h3 className="overlay-title">{movie.title}</h3>
          <p className="overlay-description">{movie.description}</p>
          <div className="overlay-details">
            <div className="detail-item">
              <span className="detail-label">Director:</span>
              <span className="detail-value">{movie.director}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Year:</span>
              <span className="detail-value">{movie.year}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Duration:</span>
              <span className="detail-value">{movie.duration}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Genre:</span>
              <span className="detail-value">{movie.genre}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Rating:</span>
              <span className="detail-value">⭐ {movie.rating}/10</span>
            </div>
          </div>
          <button className="watch-btn">🎬 Watch Now</button>
        </div>
      </div>
    </div>
  );
};

export default MovieCard;