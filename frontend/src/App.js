import logo from './logo.svg';
import './App.css';
import SearchBar from './components/SearchBar';
import React, { useState } from 'react';
import handleAPI from './api';
import Gallery from './components/Gallery';

function App() {

  const [movies, setMovies] = useState([])
  const [loading, setLoading] = useState(false)

  async function handleSearch(query) {
    setLoading(true)
    const data = await handleAPI(query)
    setLoading(false)
    setMovies(data)
  }

  return (
    <div className="container">
      <div className="search-box">
        <SearchBar onSearch={handleSearch} />
      </div>
      {loading ? (
        <div className="loader-container">
          <div className="spinner"></div>
          <p>Finding great movies for you...</p>
        </div>
      ) : (
        <Gallery movies={movies} />
      )}
    </div>
  );
}

export default App;
