import React from "react";
import { FaFilm, FaBook, FaMusic } from "react-icons/fa";

export default function Dashboard() {
  return (
    <div>
      <div className="row mb-4 dashboard-stats">
        <div className="col-md-4">
          <div className="card dashboard-card p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6>Total Movies</h6>
                <div className="display-6">120</div>
              </div>
              <FaFilm className="icon-style" />
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card dashboard-card p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6>Total Books</h6>
                <div className="display-6">305</div>
              </div>
              <FaBook className="icon-style" />
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card dashboard-card p-3">
            <div className="d-flex justify-content-between align-items-center">
              <div>
                <h6>Total Music Tracks</h6>
                <div className="display-6">250</div>
              </div>
              <FaMusic className="icon-style" />
            </div>
          </div>
        </div>
      </div>

      <div className="card p-3 dashboard-welcome">
        <h5>🎉 Welcome to MovieBookMusic Dashboard</h5>
        <p className="text-muted">
          Navigate through <strong>Movies</strong>, <strong>Books</strong> and <strong>Music</strong>. 
          Enjoy powerful search, filtering & themed experiences!
        </p>
      </div>
    </div>
  );
}
