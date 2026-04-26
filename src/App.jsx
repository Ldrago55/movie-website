import Card from "./components/Card"
import "./App.css"

function App() {
  return (
    <div>
      <header className="flex flex-col items-center">
        <img src="./hero.png" alt="Hero Banner" />
        <h1 className="text-4xl font-bold">
          Find
          <span className="bg-linear-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
            {" "}Movies{" "}
          </span>
          You'll Enjoy Without the Hassle
        </h1>
      </header>
    </div>
  )
}

export default App
