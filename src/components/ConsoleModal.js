"use client";

import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ConsoleModal({ isOpen, onClose, modalData, basics, profile, repos }) {
  const modalRef = useRef(null);
  const previousActiveElement = useRef(null);

  useEffect(() => {
    if (isOpen) {
      previousActiveElement.current = document.activeElement;
      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          onClose();
        }
      };
      window.addEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "hidden";

      // Focus close button or modal container
      setTimeout(() => {
        if (modalRef.current) {
          const focusable = modalRef.current.querySelector("button, [href], input");
          if (focusable) focusable.focus();
        }
      }, 50);

      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
        if (previousActiveElement.current && typeof previousActiveElement.current.focus === "function") {
          previousActiveElement.current.focus();
        }
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen || !modalData) return null;

  const scrollToSection = (id) => {
    onClose();
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 150);
  };

  return (
    <AnimatePresence>
      <div className="console-modal-overlay" onClick={onClose} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <motion.div
          className="console-modal-card"
          ref={modalRef}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.94, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.94, y: 20 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Header Bar */}
          <div className="modal-header">
            <div className="modal-header-meta">
              <span className="modal-pill-tag">TERMINAL // 0x{(modalData.id || "KEY").toUpperCase()}</span>
              <span className="modal-status-dot" />
              <span className="modal-sys-name">{modalData.sublabel || "CONSOLE"}</span>
            </div>
            <button className="modal-close-btn" onClick={onClose} aria-label="Close dialog">
              ✕
            </button>
          </div>

          {/* Modal Content */}
          <div className="modal-body">
            <h2 id="modal-title" className="modal-title">
              {modalData.title}
            </h2>
            <p className="modal-tagline">{modalData.tagline}</p>

            {/* Custom Content based on modalType */}
            {modalData.modalType === "projects" && (
              <div className="modal-content-section">
                <p className="modal-desc">
                  Curated highlights in Data Engineering lakehouses, streaming pipelines, and Data Analytics architectures.
                </p>
                <div className="modal-chips-grid">
                  {(profile?.pinnedProjects || []).slice(0, 4).map((pin) => (
                    <div key={pin.repo || pin.name} className="modal-item-box">
                      <b>{pin.repo || pin.name}</b>
                      <p>{pin.note}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modalData.modalType === "about" && (
              <div className="modal-content-section">
                <div className="modal-author-row">
                  {basics?.photo && (
                    <img src={basics.photo} alt={basics.name} className="modal-avatar" />
                  )}
                  <div>
                    <h3 style={{ fontSize: "1.2rem", fontWeight: 700 }}>{basics?.name}</h3>
                    <p style={{ color: "var(--muted)", fontSize: "0.9rem" }}>{basics?.headline}</p>
                  </div>
                </div>
                <p className="modal-desc" style={{ marginTop: "1rem" }}>
                  Focused on building resilient data engineering pipelines, medallion lakehouses, and high-trust analytics systems.
                </p>
              </div>
            )}

            {modalData.modalType === "skills" || modalData.modalType === "services" ? (
              <div className="modal-content-section">
                <p className="modal-desc">Core competencies & technologies in daily active use:</p>
                <div className="modal-tag-cloud">
                  {(profile?.skills || []).map((s) => (
                    <span key={s.name} className="modal-skill-tag">
                      {s.name} <small>({s.category})</small>
                    </span>
                  ))}
                </div>
              </div>
            ) : null}

            {modalData.modalType === "education" && (
              <div className="modal-content-section">
                <div className="modal-chips-grid">
                  {(profile?.education || []).map((edu) => (
                    <div key={edu.institution} className="modal-item-box">
                      <b>{edu.degree}</b>
                      <p style={{ color: "var(--amber)", fontWeight: 600 }}>{edu.institution} ({edu.period})</p>
                      <p>{edu.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {modalData.modalType === "repositories" && (
              <div className="modal-content-section">
                <p className="modal-desc">
                  Showing latest active open-source &amp; collaborative repositories from GitHub (@{basics?.githubUsername}):
                </p>
                <div className="modal-chips-grid">
                  {(repos || []).slice(0, 4).map((r) => (
                    <a key={r.id} href={r.html_url} target="_blank" rel="noreferrer" className="modal-item-box clickable">
                      <b>{r.name} {r.isCollaborator ? "(Collaborator)" : ""} {r.isPrivate ? "(Private)" : ""}</b>
                      <p>{r.description || "No description provided."}</p>
                      <small style={{ color: "var(--amber)" }}>stars: {r.stars} | {r.language || "Code"}</small>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {modalData.modalType === "lakehouse" && (
              <div className="modal-content-section">
                <p className="modal-desc">
                  Production lakehouses, streaming pipelines, and hands-on Data Engineering labs:
                </p>
                <div className="modal-chips-grid">
                  <a href="/data-engineer#flagship" className="modal-item-box clickable">
                    <b>TelecomPulse Data Lakehouse</b>
                    <p>4.84M Milan observations → 1.44M PostgreSQL facts via MinIO Bronze, PySpark, Delta Lake 3.3.2, Airflow 5-DAG &amp; Kafka KRaft.</p>
                  </a>
                  <a href="/data-engineer#lakehouse" className="modal-item-box clickable">
                    <b>Dhaka Air Quality Lakehouse</b>
                    <p>Real OpenAQ v3, ERA5 &amp; World Bank APIs through Delta Lake, SCD Type 2 Postgres DW, Kafka Streaming &amp; BigQuery.</p>
                  </a>
                  <a href="/data-engineer#platform" className="modal-item-box clickable">
                    <b>Data Engineering Handbook &amp; 7 Labs</b>
                    <p>150 lessons, 290 DuckDB WASM / Pyodide exercises &amp; Docker labs (CDC, dbt, Spark skew, Terraform).</p>
                  </a>
                  <a href="/data-engineer" className="modal-item-box clickable">
                    <b>Open Full Data Engineer Dossier →</b>
                    <p>Browse all 5 warehouse &amp; lakehouse case studies, SQL snippets, and verified benchmarks.</p>
                  </a>
                </div>
              </div>
            )}

            {modalData.modalType === "research" && (
              <div className="modal-content-section">
                <p className="modal-desc">
                  Audited benchmarks, empirical studies, and peer-reviewed engineering investigations:
                </p>
                <div className="modal-chips-grid">
                  <a href="https://github.com/moazzem-hossain-majumder/TelecomPulse" target="_blank" rel="noreferrer" className="modal-item-box clickable">
                    <b>TelecomPulse Reconciliation Study</b>
                    <p>Freshness-vs-completeness monitoring &amp; zero-loss Kafka crash-before-commit replay verification.</p>
                  </a>
                  <a href="/data-analyst#flagship" className="modal-item-box clickable">
                    <b>Olist Marketplace SLA Audit</b>
                    <p>Multivariable logistic regression (AUC 0.79) &amp; Empirical Bayes risk scoring across 99,441 orders.</p>
                  </a>
                  <a href="https://github.com/moazzem-hossain-majumder/DeepSenseV2V" target="_blank" rel="noreferrer" className="modal-item-box clickable">
                    <b>DeepSenseV2V Beam Prediction</b>
                    <p>Multi-task neural network with online conformal risk control cutting probing overhead by 93%.</p>
                  </a>
                </div>
              </div>
            )}

            {modalData.modalType === "contact" && (
              <div className="modal-content-section">
                <p className="modal-desc">
                  Open to software engineering roles, data analytics positions, and research collaborations.
                </p>
                <div className="modal-contact-links">
                  <a className="btn yellow" href={`mailto:${basics?.email}`}>
                    Email: {basics?.email}
                  </a>
                  {basics?.resumeUrl && (
                    <a className="btn ghost" href={basics.resumeUrl} target="_blank" rel="noopener noreferrer">
                      View Resume / CV ↗
                    </a>
                  )}
                  {basics?.linkedinUrl && (
                    <a className="btn ghost" href={basics.linkedinUrl} target="_blank" rel="noopener noreferrer">
                      LinkedIn Profile ↗
                    </a>
                  )}
                  {basics?.githubUrl && (
                    <a className="btn ghost" href={basics.githubUrl} target="_blank" rel="noopener noreferrer">
                      GitHub ↗
                    </a>
                  )}
                </div>
              </div>
            )}

            {modalData.modalType === "hub" && (
              <div className="modal-content-section">
                <div className="modal-stats-row">
                  <div className="modal-stat-pill">
                    <span className="stat-num">{profile?.pinnedProjects?.length || 4}</span>
                    <span className="stat-label">Featured Projects</span>
                  </div>
                  <div className="modal-stat-pill">
                    <span className="stat-num">{profile?.certifications?.length || 15}</span>
                    <span className="stat-label">Certifications</span>
                  </div>
                  <div className="modal-stat-pill">
                    <span className="stat-num">{repos?.length || 20}+</span>
                    <span className="stat-label">Repositories</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Modal Footer */}
          <div className="modal-footer">
            {modalData.sectionId && (
              <button
                className="btn yellow"
                onClick={() => scrollToSection(modalData.sectionId)}
              >
                Go to Full Section ↓
              </button>
            )}
            <button className="btn ghost" onClick={onClose}>
              Close (Esc)
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
