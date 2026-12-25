"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { getAudioEngine } from "@/utils/audio";
import DataAnalystModal from "./DataAnalystModal";

const DEFAULT_META = {
  de: {
    tabLabel: "DATA ENGINEER // TELECOMPULSE",
    badge: "FLAGSHIP LAKEHOUSE // END-TO-END",
    headline: "TELECOMPULSE DATA LAKEHOUSE",
    leadPrefix: "End-to-end Milan mobile activity lakehouse reconciling ",
    leadBold: "4.84M observations into 1.44M PostgreSQL facts",
    leadSuffix:
      " with MinIO Bronze, PySpark/Delta Lake 3.3.2, Airflow 5-DAG chaining, Kafka KRaft replay, Metabase BI, and CI.",
    kpis: [
      { num: "4.84M → 1.44M", lbl: "Source Rows → Reconciled Facts" },
      { num: "0 Diffs", lbl: "1,000 Kafka Redeliveries Absorbed" },
      { num: "5 DAGs", lbl: "Linked Airflow Orchestration Chain" },
    ],
    frameTitle: "TELECOMPULSE_LAKEHOUSE // LIVE RECONCILIATION",
    frameTag: "37 TESTS OK",
    checks: [
      { badge: "ATOMIC", title: "MinIO Bronze Manifest-Last Landing", desc: "4,842,625 rows scanned in 24.67s • MD5 ETag verified" },
      { badge: "DELTA 3.3", title: "PySpark Silver → Gold Transforms", desc: "0 quarantined • coverage counts preserved per measure" },
      { badge: "REPLAY OK", title: "Kafka 3.8.0 KRaft Crash Recovery", desc: "5,000 unique + 1,000 redeliveries • 0 Silver diffs" },
      { badge: "ALERTING", title: "Freshness vs. Completeness Monitor", desc: "Exit 2 on missing backfill day • Exit 0 on verified day" },
    ],
    footerText: "DATASET: 4.84M ROWS • 10,000 GRID CELLS",
  },
  da: {
    tabLabel: "DATA ANALYST // OLIST",
    badge: "FLAGSHIP CAPSTONE // TRI-STACK",
    headline: "OLIST MARKETPLACE REVENUE AUDIT",
    leadPrefix: "Enterprise operations audit and revenue recovery engine resolving ",
    leadBold: "R$ 519k in capital exposure",
    leadSuffix:
      " across 99,441 transactional records using SQLite relational warehousing, multivariable regression, and dynamic Excel capacity planning.",
    kpis: [
      { num: "R$ 519k", lbl: "Leakage Identified & Reconciled" },
      { num: "10 Days", lbl: "Backlog Clearance (4 Agents)" },
      { num: "5x Odds", lbl: "Delay Risk from Seller Handoff" },
    ],
    frameTitle: "AUDIT_SYSTEM_v2.0 // LIVE RECONCILIATION",
    frameTag: "9 CHECKS OK",
    checks: [
      { badge: "VERIFIED", title: "Reconciliation View v_recon_discrepancies", desc: "1,425 ledger exceptions flagged • R$ 202k exposure" },
      { badge: "OPTIMIZED", title: "Dynamic Headcount Capacity Model", desc: "1,729 stuck orders triaged • P1/P2/P3 queuing rules" },
      { badge: "MODEL FIT", title: "Multivariable Logistic SLA Classifier", desc: "AUC 0.79 • 73% late orders handed over to carriers on time" },
      { badge: "SHRUNK", title: "Empirical Bayes Seller Risk Engine", desc: "32 high-risk sellers drive 20% of late deliveries" },
    ],
    footerText: "DATASET: 99,441 ORDERS • 9 TABLES",
  },
};

export default function FlagshipSpotlightSection({ project, secondaryProject }) {
  const [selectedKey, setSelectedKey] = useState("primary");
  const [modalOpen, setModalOpen] = useState(false);

  const hasToggle = Boolean(project && secondaryProject);
  const activeProject = selectedKey === "secondary" && secondaryProject ? secondaryProject : project;
  if (!activeProject) return null;

  const isDE = activeProject.id?.includes("telecompulse") || activeProject.repoName === "TelecomPulse";
  const primaryIsDE = project?.id?.includes("telecompulse") || project?.repoName === "TelecomPulse";
  const meta = isDE ? DEFAULT_META.de : DEFAULT_META.da;

  const handleOpenModal = () => {
    try {
      getAudioEngine().playLatch(true);
    } catch (_) {}
    setModalOpen(true);
  };

  const handleSwitch = (key) => {
    if (key === selectedKey) return;
    try {
      getAudioEngine().playSwitch("clicky");
    } catch (_) {}
    setSelectedKey(key);
  };

  return (
    <section className="flagship-spotlight-section cinematic-stage" id="flagship-spotlight">
      <div className="container">
        {hasToggle && (
          <div className="spotlight-track-toggle" role="tablist" aria-label="Switch flagship spotlight">
            <button
              type="button"
              role="tab"
              aria-selected={selectedKey === "primary"}
              className={`spotlight-toggle-btn ${selectedKey === "primary" ? "active is-de" : ""}`}
              onClick={() => handleSwitch("primary")}
            >
              {primaryIsDE ? DEFAULT_META.de.tabLabel : DEFAULT_META.da.tabLabel}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={selectedKey === "secondary"}
              className={`spotlight-toggle-btn ${selectedKey === "secondary" ? "active is-da" : ""}`}
              onClick={() => handleSwitch("secondary")}
            >
              {primaryIsDE ? DEFAULT_META.da.tabLabel : DEFAULT_META.de.tabLabel}
            </button>
          </div>
        )}

        <div className="spotlight-split-grid">
          {/* Left Column: Narrative & Empirical Pillars */}
          <motion.div
            key={activeProject.id}
            className="spotlight-narrative-col"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
          >
            <div className={`spotlight-badge-pill ${isDE ? "is-de-pill" : ""}`}>
              <span className="spotlight-dot" />
              <span>{meta.badge}</span>
            </div>

            <h2 className="spotlight-headline">{meta.headline}</h2>

            <p className="spotlight-lead">
              {meta.leadPrefix}
              <strong>{meta.leadBold}</strong>
              {meta.leadSuffix}
            </p>

            {/* Empirical Metric Grid */}
            <div className="spotlight-metric-cards">
              {meta.kpis.map((k) => (
                <div key={k.lbl} className="spotlight-kpi-card">
                  <span className="spotlight-kpi-num">{k.num}</span>
                  <span className="spotlight-kpi-lbl">{k.lbl}</span>
                </div>
              ))}
            </div>

            {/* Action Bar */}
            <div className="spotlight-cta-row">
              <button
                type="button"
                className="btn yellow spotlight-primary-btn"
                onClick={handleOpenModal}
              >
                OPEN COMPLETE AUDIT DOSSIER →
              </button>
              <a
                href={activeProject.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="btn ghost spotlight-repo-btn"
              >
                GitHub Repository ↗
              </a>
            </div>
          </motion.div>

          {/* Right Column: Ornate Framed Showcase */}
          <motion.div
            key={`${activeProject.id}-frame`}
            className="spotlight-frame-col"
            initial={{ opacity: 0, x: 20, scale: 0.97 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className={`spotlight-ornate-frame ${isDE ? "is-de-frame" : ""}`}>
              {/* Corner Runes */}
              <span className="deck-corner-rune rune-tl" />
              <span className="deck-corner-rune rune-tr" />
              <span className="deck-corner-rune rune-bl" />
              <span className="deck-corner-rune rune-br" />

              {/* Header Bar */}
              <div className="spotlight-frame-header">
                <div className="spotlight-frame-dot-group">
                  <span className="frame-dot dot-red" />
                  <span className="frame-dot dot-yellow" />
                  <span className="frame-dot dot-green" />
                </div>
                <span className="spotlight-frame-title">{meta.frameTitle}</span>
                <span className="spotlight-frame-tag">{meta.frameTag}</span>
              </div>

              {/* 4 Live Audit Monitors */}
              <div className="spotlight-checks-list">
                {meta.checks.map((c) => (
                  <div key={c.title} className="spotlight-check-item">
                    <div className="check-status-badge pass">{c.badge}</div>
                    <div className="check-info">
                      <span className="check-title">{c.title}</span>
                      <span className="check-desc">{c.desc}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Bottom Interactive Strip */}
              <div className="spotlight-frame-footer">
                <div className="footer-metric-pill">
                  <span>{meta.footerText}</span>
                </div>
                <button
                  type="button"
                  className="spotlight-inspect-link"
                  onClick={handleOpenModal}
                >
                  DEEP-DIVE DOSSIER ↗
                </button>
              </div>

              {/* Subtle Atmospheric Lantern Glow */}
              <div className="spotlight-glow-aura" />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Modal */}
      <DataAnalystModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        project={activeProject}
      />
    </section>
  );
}

