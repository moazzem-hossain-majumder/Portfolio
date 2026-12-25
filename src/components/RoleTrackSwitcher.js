"use client";

import Link from "next/link";

export default function RoleTrackSwitcher({ currentTrack = "main" }) {
  return (
    <div className="role-switcher-container">
      <div className="role-switcher-grid">
        {/* DATA ANALYST */}
        <Link
          href="/data-analyst"
          className={`role-track-card ${currentTrack === "data-analyst" ? "active-track" : ""}`}
        >
          <div className="role-track-top">
            <span className="role-track-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="20" x2="18" y2="10" />
                <line x1="12" y1="20" x2="12" y2="4" />
                <line x1="6" y1="20" x2="6" y2="14" />
              </svg>
            </span>
            <span className="role-track-action">
              {currentTrack === "data-analyst" ? "ACTIVE" : "EXPLORE →"}
            </span>
          </div>
          <h3 className="role-track-title">Data Analyst</h3>
          <p className="role-track-desc">SQL · Python · Excel · Power BI</p>
        </Link>

        {/* DATA ENGINEER */}
        <Link
          href="/data-engineer"
          className={`role-track-card de-track-card ${currentTrack === "data-engineer" ? "active-track" : ""}`}
          aria-label="Data Engineer track"
        >
          <div className="role-track-top">
            <span className="role-track-icon" aria-hidden="true">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <ellipse cx="12" cy="5" rx="9" ry="3" />
                <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3" />
                <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5" />
              </svg>
            </span>
            <span className="role-track-action">
              {currentTrack === "data-engineer" ? "ACTIVE" : "EXPLORE →"}
            </span>
          </div>
          <h3 className="role-track-title">Data Engineer</h3>
          <p className="role-track-desc">Airflow · Kafka · Spark · Delta Lake</p>
        </Link>
      </div>
    </div>
  );
}
