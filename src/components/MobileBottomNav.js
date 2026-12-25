"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { getAudioEngine } from "@/utils/audio";

const NAV_ITEMS = [
  {
    href: "/",
    label: "Overview",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <rect x="3" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="3" width="7" height="7" rx="1.5" />
        <rect x="14" y="14" width="7" height="7" rx="1.5" />
        <rect x="3" y="14" width="7" height="7" rx="1.5" />
      </svg>
    ),
  },
  {
    href: "/projects",
    label: "Projects",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <polygon points="12 2 2 7 12 12 22 7 12 2" />
        <polyline points="2 17 12 22 22 17" />
        <polyline points="2 12 12 17 22 12" />
      </svg>
    ),
  },
  {
    href: "/data-analyst",
    label: "Tracks",
    isTrackPicker: true,
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <line x1="18" y1="20" x2="18" y2="10" />
        <line x1="12" y1="20" x2="12" y2="4" />
        <line x1="6" y1="20" x2="6" y2="14" />
      </svg>
    ),
  },
  {
    href: "/background",
    label: "Dossier",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
  {
    href: "/contact",
    label: "Contact",
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
      </svg>
    ),
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();
  const [tracksOpen, setTracksOpen] = useState(false);
  const navRef = useRef(null);

  useEffect(() => {
    setTracksOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!tracksOpen) return;
    const handleOutside = (e) => {
      if (navRef.current && !navRef.current.contains(e.target)) {
        setTracksOpen(false);
      }
    };
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("touchstart", handleOutside);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("touchstart", handleOutside);
    };
  }, [tracksOpen]);

  const handleTabClick = () => {
    setTracksOpen(false);
    try {
      getAudioEngine().playSwitch("clicky");
    } catch (_) {}
  };

  return (
    <nav ref={navRef} className="mobile-bottom-nav" aria-label="Mobile Navigation Bar">
      <AnimatePresence>
        {tracksOpen && (
          <motion.div
            className="mobile-track-popover"
            role="menu"
            aria-label="Choose Role Track"
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.16, ease: "easeOut" }}
          >
            <Link
              href="/data-engineer"
              onClick={handleTabClick}
              className={`mobile-track-option is-de ${pathname === "/data-engineer" ? "active" : ""}`}
              role="menuitem"
            >
              <span className="mobile-track-dot dot-de" />
              <div className="mobile-track-copy">
                <b>Data Engineer</b>
                <span>Airflow · Kafka · Spark · Delta</span>
              </div>
              <span className="mobile-track-arrow">↗</span>
            </Link>
            <Link
              href="/data-analyst"
              onClick={handleTabClick}
              className={`mobile-track-option ${pathname === "/data-analyst" ? "active" : ""}`}
              role="menuitem"
            >
              <span className="mobile-track-dot dot-da" />
              <div className="mobile-track-copy">
                <b>Data Analyst</b>
                <span>SQL · Python · Excel · Power BI</span>
              </div>
              <span className="mobile-track-arrow">↗</span>
            </Link>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mobile-bottom-nav-inner">
        {NAV_ITEMS.map((item) => {
          const isActive = item.isTrackPicker
            ? pathname === "/data-analyst" || pathname === "/data-engineer" || tracksOpen
            : pathname === item.href;

          if (item.isTrackPicker) {
            return (
              <button
                key="tracks-picker"
                type="button"
                onClick={() => {
                  try {
                    getAudioEngine().playSwitch("clicky");
                  } catch (_) {}
                  setTracksOpen((prev) => !prev);
                }}
                className={`mobile-nav-item mobile-nav-btn ${isActive ? "active" : ""} ${pathname === "/data-engineer" ? "is-de-active" : ""}`}
                aria-expanded={tracksOpen}
                aria-haspopup="menu"
              >
                <div className="mobile-nav-icon-wrap">
                  {item.icon}
                  {isActive && (
                    <motion.div
                      layoutId="mobile-nav-active-pill"
                      className="mobile-nav-active-glow"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                </div>
                <span className="mobile-nav-label">
                  {pathname === "/data-engineer" ? "DE Track" : pathname === "/data-analyst" ? "DA Track" : "Tracks"}
                </span>
                {isActive && <span className="mobile-nav-active-dot" />}
              </button>
            );
          }

          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={handleTabClick}
              className={`mobile-nav-item ${isActive ? "active" : ""}`}
              aria-current={isActive ? "page" : undefined}
            >
              <div className="mobile-nav-icon-wrap">
                {item.icon}
                {isActive && (
                  <motion.div
                    layoutId="mobile-nav-active-pill"
                    className="mobile-nav-active-glow"
                    transition={{ type: "spring", stiffness: 450, damping: 35 }}
                  />
                )}
              </div>
              <span className="mobile-nav-label">{item.label}</span>
              {isActive && <span className="mobile-nav-active-dot" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
