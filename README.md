Project Overview:

MovieBookMusic is a full-stack platform where users can track and manage movies, books, and music items. It offers authentication, dynamic dashboard counts, CRUD operations, and a clean UI.

i. Setup steps
        Prerequisites
            Node.js (v16+ recommended)
            npm (or yarn)
        clone repo
            git clone https://github.com/<your-username>/movie-book-music.git
            cd movie-book-music
            npm install
        Run locally (development)
            npm run dev
        # open http://localhost:5173 (Vite dev URL displayed in terminal)
Notes about environment variables
This project uses local JSON and localStorage only — no backend required.
If you later integrate a backend, update API base URL in the places you call the API (e.g., in src/pages/Dashboard.jsx or other components you add). There is no .env currently required.

ii. Tech stack used

        Frontend
            React (v18) + Vite
            React Router v6
            Bootstrap 5 (utility classes + components)
        State & utilities
            React useState, useEffect, createContext (AuthContext)
            localStorage (mock users & token)
        Styling
            src/styles/global.css (custom theme variables, responsive rules)Google Fonts (Poppins + Roboto)
        Icons
            react-icons (e.g. FaFilm, FaBook, FaMusic) 
        Mock data
            src/data/movies.json, books.json, music.json

iii. screenshots
        movie-book-app/assets/screenshots/
        inside the above path the screenshorts of the website available


iV. Any assumptions or bonus features implemented

        Themed page backgrounds (different image per section)
        authentication and authorization 
        Glassmorphism auth cards with overlay for readability
        Hover & shadow micro-interactions on cards and buttons
        Icons (optional react-icons) in dashboard cards
        Instructions and README content for deploy & screenshots

