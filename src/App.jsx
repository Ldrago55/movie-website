import Card from "./components/Card"
import Search from "./components/Search"
import "./App.css"
import { useState } from "react"

const API_BASE_URL = "https://api.themoviedb.org/3";

const API_KEY = import.meta.env.TMDB_API_KEY;

const API_OPTIONS = {
  method: 'GET',
  headers: {
    accept: 'application/json',
    Authorization: `Bearer ${API_KEY}`
  }
}

function App() {
  const [searchTerm, setSearchTerm] = useState("");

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
    </div>
  )
}

export default App
