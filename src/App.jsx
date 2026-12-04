import "./App.css"
import { useState } from "react"
import { Analytics } from '@vercel/analytics/react'

const App = () => {
  const [search, setSearch] = useState("");
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function searchMovie(e) {
    e.preventDefault();
    let apiKey="98a85e7f";
    let url = `https://www.omdbapi.com/?apikey=${apiKey}&s=${encodeURIComponent(search)}`;
    try {
      setLoading(true);
      const res = await fetch(url);
      if (!res.ok) throw new Error("Movie not found");
      const data = await res.json();
      setResult(data);
    }
    catch (err) {
      setError(err.message)
    }
    finally {
      setLoading(false);
    }
  }

  return (<>
    <div className="container">
      <h1>Movie Search App</h1>
      <form onSubmit={searchMovie}>
        <input type="search" value={search}
          onChange={(e) => setSearch(e.target.value)} />
        <button>Search</button>
      </form>
      {error && <span>{Error}</span>}
      {loading && <span>Loading....</span>}
      <div className="movie-List">
        {result && (
          result.Search.map((val) => (
            <div className="movie">
              <img src={val.Poster} alt="image" />
              <h2>{val.Title}</h2>
            </div>
          ))
        )}
      </div>
    </div>
    <Analytics />
  </>)
}
export default App