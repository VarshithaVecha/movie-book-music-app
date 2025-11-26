import React, { useState } from 'react'
import MusicCard from '../components/MusicCard'
import musicData from '../data/music.json'

export default function Music() {
  const [items] = useState(musicData)
  const [query, setQuery] = useState('')
  const [genre, setGenre] = useState('All')

  const genres = ['All', ...Array.from(new Set(musicData.map(m => m.genre)))]

  const filtered = items.filter(i => {
    const matchesQuery = i.title.toLowerCase().includes(query.toLowerCase()) || i.artist.toLowerCase().includes(query.toLowerCase())
    const matchesGenre = genre === 'All' || i.genre === genre
    return matchesQuery && matchesGenre
  })

  return (
    <div>
      <div className="row mb-3">
        <div className="col-md-4 mb-2">
          <input
            className="form-control"
            placeholder="Search music or artist..."
            value={query}
            onChange={e => setQuery(e.target.value)}
          />
        </div>
        <div className="col-md-3 mb-2">
          <select
            className="form-select"
            value={genre}
            onChange={e => setGenre(e.target.value)}
          >
            {genres.map(g => <option key={g} value={g}>{g}</option>)}
          </select>
        </div>
        <div className="col-md-5 mb-2 text-end text-muted align-self-center">
          Showing {filtered.length} results
        </div>
      </div>

      <div className="row row-cols-1 row-cols-md-3 g-3">
        {filtered.map(item => (
          <div className="col" key={item.id}>
            <MusicCard item={item} />
          </div>
        ))}
      </div>
    </div>
  )
}