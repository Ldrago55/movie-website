import Search from "./components/Search"
import MovieCard from "./components/MovieCard";
import "./App.css"
import { useEffect, useState } from "react"

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchMovies = async () => {
    try {
      const endpoint = `${API_BASE_URL}/discover/movie`;
      // fetch movies
      const response = await fetch(endpoint, API_OPTIONS);

      if (!response.ok) {
        throw new Error('Failed to fetch movies');
      }

      const data = await response.json();
      console.log(data);
      setMovieList(data.results);

    } catch(error) {
      console.error(`Error fetching movies: ${error}`);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    fetchMovies();
  }, [])


  return (
    <div className="min-h-screen bg-[url('./hero-bg.png')] bg-center bg-cover">
      <header className="flex flex-col items-center text-center mb-10">
        <img src="./hero.png" alt="Hero Banner" className="mx-auto mb-6 mt-20 w-80" />
        <h1 className="text-4xl font-bold text-white">
          Find
          <span className="bg-linear-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            {" "}Movies{" "}
          </span>
          You'll Enjoy <br />
          Without the Hassle
        </h1>
      </header>

      <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm} />

      <h3>{searchTerm}</h3>


      {isLoading ? (
        // loading spinner
        <span className="loading loading-spinner"></span>
      ) : (
        <ul>
          {movieList.map((movie) => {
            return (<MovieCard key={movie.id} movie={movie}/>);
          })}
        </ul>
      )}
    </div>
  )
}

export default App
