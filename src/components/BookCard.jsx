import React from "react";

export default function BookCard({ item }) {
  return (
    <div className="card h-100">
      <img
        src={item.image}
        className="card-img-top"
        alt={item.title}
        style={{ height: 180, objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{item.title}</h6>
        <p className="card-text text-muted small mb-2">
          {item.author} • {item.category}
        </p>
        <p className="mb-2 small">{item.description.slice(0, 90)}...</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="badge bg-secondary">{item.pages} pages</span>
          <button className="btn btn-sm btn-outline-primary">Details</button>
        </div>
      </div>
    </div>
  );
}
