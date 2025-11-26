import React from 'react'
import { Link, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function SidebarLayout() {
  const { user, logout } = useAuth()
  const loc = useLocation()

  // Determine theme class
  const getThemeClass = (path) => {
    if (path.startsWith('/movies')) return 'theme-movies'
    if (path.startsWith('/books')) return 'theme-books'
    if (path.startsWith('/music')) return 'theme-music'
    return 'theme-dashboard'
  }

  return (
    <div className={`app-container d-flex ${getThemeClass(loc.pathname)}`} style={{ position: 'relative', minHeight: '100vh' }}>
      <aside className="sidebar p-3">
        <div className="sidebar-brand mb-4">
          <h2 className="text-primary">MBM</h2>
          <h4>~MovieBookMusic</h4>
          <small className="text-muted">Explore movies, books & music</small>
        </div>

        <nav className="nav flex-column">
          <Link className={`nav-link ${loc.pathname === '/' ? 'active' : ''}`} to="/">Dashboard</Link>
          <Link className={`nav-link ${loc.pathname.startsWith('/movies') ? 'active' : ''}`} to="/movies">Movies</Link>
          <Link className={`nav-link ${loc.pathname.startsWith('/books') ? 'active' : ''}`} to="/books">Books</Link>
          <Link className={`nav-link ${loc.pathname.startsWith('/music') ? 'active' : ''}`} to="/music">Music</Link>
        </nav>

        <div className="mt-auto pt-3">
          <div className="small text-white">Signed in as</div>
          <div className="fw-bold">{user?.name}</div>
          <button className="btn btn-outline-secondary btn-sm mt-2" onClick={logout}>Logout</button>
        </div>
      </aside>

      <main className="content flex-fill p-4">
        <header className="d-flex justify-content-between align-items-center mb-4">
          <h2 className="mb-0">{getTitleFromPath(loc.pathname)}</h2>
        </header>

        <Outlet />
      </main>
    </div>
  )
}

function getTitleFromPath(path) {
  if (path === '/' || path === '') return 'Dashboard'
  if (path.startsWith('/movies')) return 'Movies'
  if (path.startsWith('/books')) return 'Books'
  if (path.startsWith('/music')) return 'Music'
  return ''
}
