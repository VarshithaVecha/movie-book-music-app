import React from 'react'

export default function MusicCard({ item }) {
  return (
    <div className="card h-100 shadow-sm">
      <img
        src={item.image}
        className="card-img-top"
        alt={item.title}
        style={{ height: 180, objectFit: 'cover', borderTopLeftRadius: '10px', borderTopRightRadius: '10px' }}
      />
      <div className="card-body d-flex flex-column">
        <h6 className="card-title">{item.title}</h6>
        <p className="card-text text-muted small mb-2">{item.artist} • {item.genre}</p>
        <p className="mb-2 small">{item.description.slice(0, 90)}...</p>
        <div className="mt-auto d-flex justify-content-between align-items-center">
          <span className="badge bg-secondary">{item.rating} ★</span>
          <button className="btn btn-sm btn-outline-primary">Listen</button>
        </div>
      </div>
    </div>
  )
}