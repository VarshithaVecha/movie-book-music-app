import React, { useState } from "react";
import BookCard from "../components/BookCard";
import booksData from "../data/books.json";

export default function Books() {
  // Initialize state directly with booksData
  const [items] = useState(booksData);
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(booksData.map((b) => b.category))),
  ];

  const filtered = items.filter((i) => {
    const matchesQuery =
      i.title.toLowerCase().includes(query.toLowerCase()) ||
      i.author.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = category === "All" || i.category === category;
    return matchesQuery && matchesCategory;
  });

  return (
    <div>
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Search books or authors..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          >
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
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
            <BookCard item={item} />
          </div>
        ))}
      </div>
    </div>
  );
}
