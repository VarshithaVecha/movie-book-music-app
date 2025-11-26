import React, { useState } from "react";
import moviesData from "../data/movies.json";
import MovieCard from "../components/MovieCard";

export default function Movies() {
  const [items] = useState(moviesData);
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('All');

  const genres = [
    "All",
    ...Array.from(new Set(moviesData.map((m) => m.genre))),
  ];

  const filtered = items.filter((i) => {
    const matchesQuery = i.title.toLowerCase().includes(query.toLowerCase());
    const matchesGenre = genre === "All" || i.genre === genre;
    return matchesQuery && matchesGenre;
  });

  return (
    <div>
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Search movies..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
          >
            {genres.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <div className="col-md-5 mb-2 text-end text-muted align-self-center">
          Showing {filtered.length} results
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-3">
        {filtered.map((item) => (
          <div className="col" key={item.id}>
            <MovieCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
