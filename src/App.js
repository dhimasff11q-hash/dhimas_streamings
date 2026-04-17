import React from 'react';
import Header from './components/Header';
import MovieCard from './components/MovieCard';
import { movies } from './data/movies';
import './App.css';

function App() {
  return (
    <div className="App">
      <Header />
      
      <main className="main-content">
        <section className="hero">
          <h2 className="hero-title">Welcome to Dhimas-Streaming</h2>
          <p className="hero-subtitle">Watch Your Favorite Movies Anytime, Anywhere</p>
        </section>

        <section className="movies-section">
          <h2 className="section-title">🎥 Popular Movies</h2>
          <div className="movies-grid">
            {movies.map((movie) => (
              <MovieCard key={movie.id} movie={movie} />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer">
        <p>&copy; 2024 Dhimas-Streaming. All rights reserved.</p>
        <p className="footer-note">Hover over any movie to see details!</p>
      </footer>
    </div>
  );
}

export default App;