"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import StickyNotePad from "./StickyNotePad";
import PencilSketchHead from "./PencilSketchHead";
import DataAnalystModal from "./DataAnalystModal";

const SECTIONS = [
  {
    id: "flagship",
    category: "Flagship",
    title: "FLAGSHIP LAKEHOUSE",
    doodle: "star",
    description:
      "TelecomPulse — End-to-end Milan mobile network lakehouse processing 4.84M observations into 1.44M reconciled PostgreSQL facts with Airflow 5-DAG chaining, Kafka KRaft replay, PySpark, Delta Lake, Metabase, and CI.",
  },
  {
    id: "lakehouse",
    category: "Lakehouse",
    title: "LAKEHOUSE & STREAMING",
    doodle: "sparkle",
    description:
      "Real-world Bronze/Silver/Gold Delta Lakehouse pipelines combining batch APIs, Kafka Structured Streaming, SCD Type 2 warehouses, Telegram DQ alerts, and GCP BigQuery portability.",
  },
  {
    id: "platform",
    category: "Platform",
    title: "PLATFORM & DOCKER LABS",
    doodle: "arrow",
    description:
      "Open-source Data Engineering platform with in-browser DuckDB WASM & Pyodide grading plus 7 Docker-verified labs covering CDC, Terraform S3/IAM, dbt, Kafka, and Spark skew salting.",
  },
  {
    id: "warehouse",
    category: "Warehouse",
    title: "WAREHOUSE & RECONCILIATION",
    doodle: "star",
    description:
      "Normalized 3NF relational warehouses, automated financial reconciliation views, audit triggers, stored procedures, and Pytest CI data integrity checks.",
  },
];

export default function DataEngineerProjectSection({ projects }) {
  const [activeProject, setActiveProject] = useState(null);

  const handleOpenModal = (project) => {
    setActiveProject(project);
  };

  const handleCloseModal = () => {
    setActiveProject(null);
  };

  return (
    <div className="da-projects-wrapper">
      {SECTIONS.map((sec, secIdx) => {
        const secProjects = (projects || []).filter((p) => p.category === sec.category);
        if (secProjects.length === 0) return null;

        return (
          <section key={sec.id} id={sec.id} className="da-section">
            <div className="container">
              <PencilSketchHead title={sec.title} doodle={sec.doodle} />

              <p className="da-section-desc">{sec.description}</p>

              <div className="da-project-cards-stack">
                {secProjects.map((p, pIdx) => {
                  const hasImage = p.images && p.images.length > 0;
                  const thumb = hasImage ? p.images[0].url : null;

                  return (
                    <motion.div
                      key={p.id}
                      className="da-card-motion"
                      initial={false}
                      animate={{ opacity: 1, y: 0, rotateX: 0 }}
                      transition={{
                        duration: 0.2,
                        delay: pIdx * 0.05,
                      }}
                    >
                      <StickyNotePad
                        colorIndex={secIdx * 2 + pIdx}
                        pinned={true}
                        pinColor={p.categoryBadgeColor || "#e03131"}
                      >
                        <div className="paper da-project-card">
                          <div className="da-card-header-bar">
                            <div className="da-card-header-tags">
                              <span
                                className="da-card-cat-chip"
                                style={{ background: p.categoryBadgeColor || "var(--yellow)" }}
                              >
                                {p.categoryLabel || p.category}
                              </span>
                              {p.highlightBadge && (
                                <span className="da-card-badge-chip">
                                  {p.highlightBadge}
                                </span>
                              )}
                            </div>
                            <a
                              href={p.repoUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="da-card-repo-slug"
                            >
                              GitHub ↗
                            </a>
                          </div>

                          <div className="da-card-main-grid">
                            {/* Left content */}
                            <div className="da-card-left">
                              <h3 className="da-card-title">{p.title}</h3>
                              <p className="da-card-subtitle">{p.subtitle}</p>
                              <p className="da-card-overview">{p.overview}</p>

                              {/* KPIs highlight grid */}
                              <div className="da-card-kpi-grid">
                                {p.kpis.slice(0, 4).map((k, ki) => (
                                  <div key={ki} className="da-kpi-item">
                                    <span className="da-kpi-val" style={{ color: k.color || "var(--ink)" }}>
                                      {k.value}
                                    </span>
                                    <span className="da-kpi-lbl">{k.label}</span>
                                    {k.note && <span className="da-kpi-sub">{k.note}</span>}
                                  </div>
                                ))}
                              </div>

                              {/* Key engineering takeaways */}
                              <ul className="da-takeaways-list">
                                {p.findings.slice(0, 2).map((f, fi) => (
                                  <li key={fi}>
                                    <strong>{f.title}:</strong> {f.desc.slice(0, 140)}...
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Right preview & quick actions */}
                            <div className="da-card-right">
                              {thumb ? (
                                <div
                                  className="da-card-thumbnail-wrap"
                                  onClick={() => handleOpenModal(p)}
                                  role="button"
                                  tabIndex={0}
                                  title="Expand architecture & case study"
                                >
                                  <img
                                    src={thumb}
                                    alt={p.title}
                                    className="da-card-thumbnail"
                                    loading="lazy"
                                  />
                                </div>
                              ) : (
                                <div
                                  className="da-card-thumbnail-placeholder de-schema-preview"
                                  onClick={() => handleOpenModal(p)}
                                  role="button"
                                  tabIndex={0}
                                  title="Inspect schema & architecture"
                                >
                                  <div className="de-schema-preview-top">
                                    <span className="de-schema-dot" />
                                    <span>3NF SCHEMA // {p.repoName?.toUpperCase() || "SQL"}</span>
                                  </div>
                                  <div className="de-schema-tables">
                                    {(p.architecture?.sheetLayout || []).slice(0, 4).map((t) => (
                                      <div key={t.sheet} className="de-schema-table-row">
                                        <code>{t.sheet}</code>
                                      </div>
                                    ))}
                                  </div>
                                  <span className="de-schema-hint">Click to inspect SQL &amp; triggers →</span>
                                </div>
                              )}

                              <div className="da-card-cta-group">
                                <button
                                  type="button"
                                  className="btn yellow da-full-case-btn"
                                  onClick={() => handleOpenModal(p)}
                                >
                                  Case Study →
                                </button>

                                {p.liveUrl && (
                                  <a
                                    href={p.liveUrl}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="btn ghost da-gh-btn de-live-btn"
                                  >
                                    Live Site ↗
                                  </a>
                                )}

                                <a
                                  href={p.repoUrl}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="btn ghost da-gh-btn"
                                >
                                  GitHub ↗
                                </a>
                              </div>

                              <div className="da-card-topics">
                                {p.tags.slice(0, 4).map((t) => (
                                  <span key={t} className="topic">#{t}</span>
                                ))}
                              </div>
                            </div>
                          </div>
                        </div>
                      </StickyNotePad>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      {/* Deep-Dive Modal (reuses the exact same modal as Data Analyst) */}
      <DataAnalystModal
        isOpen={Boolean(activeProject)}
        onClose={handleCloseModal}
        project={activeProject}
      />
    </div>
  );
}
