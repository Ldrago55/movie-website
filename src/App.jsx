import Card from "./components/Card"
import Search from "./components/Search"
import "./App.css"

function App() {
  return (
    <div className="min-h-screen bg-[url('./hero-bg.png')] bg-center bg-cover">
      <header className="flex flex-col items-center text-center">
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

      <Search />
    </div>
  )
}

export default App
