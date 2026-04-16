import logo from './logo.svg';
import './App.css';
import SearchBar from './components/SearchBar';
import React, { useState } from 'react';
import handleAPI from './api';
import Gallery from './components/Gallery';

function App() {

  const [movies, setMovies] = useState([])

  async function handleSearch(query) {
    const data = await handleAPI(query)
    setMovies(data)
  }

  return (
    <div>
      <SearchBar onSearch={handleSearch} />
      <Gallery movies={movies} />
    </div>
  );
}

export default App;
