import { useState } from "react";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import MovieList from "./components/MovieList.jsx";
import { movies } from "./data/movies.js";

function App() {
  const [onlyAvailable, setOnlyAvailable] = useState(false);
  const [sortByRating, setSortByRating] = useState(false);

  const topRated = movies.filter((movie) => movie.rating >= 8.5);
  const shownMovies = onlyAvailable
    ? movies.filter((movie) => movie.available)
    : movies;
  const displayedMovies = sortByRating
  ? [...shownMovies].sort((a, b) => b.rating - a.rating)
  : shownMovies; 

  return (
    <>
      <Header />
      <main>
        <section>
          <h2>המומלצים ביותר</h2>
          <MovieList movies={topRated} />
        </section>

        <section>
          <div className="toolbar">
            <h2>כל הסרטים</h2>
            <button
              className={`btn ${onlyAvailable ? "btn--active" : ""}`}
              onClick={() => setOnlyAvailable(!onlyAvailable)}
            >
              רק זמינים לצפייה
            </button>
          </div>
          <MovieList movies={shownMovies} />
        </section>
      </main>
      <Footer />
    </>
  );
}

export default App;

