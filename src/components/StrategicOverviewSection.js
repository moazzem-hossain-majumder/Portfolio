"use client";

import { motion } from "framer-motion";

export default function StrategicOverviewSection({ currentTrack = "data-analyst" }) {
  const isDataAnalyst = currentTrack === "data-analyst";
  const isDataEngineer = currentTrack === "data-engineer";

  const headline = isDataEngineer
    ? "BUILDING RELIABLE LAKEHOUSES & STREAMING PIPELINES"
    : isDataAnalyst
    ? "TURNING RAW DATA INTO COMMERCIAL DECISIONS"
    : "WHERE DATA ENGINEERING MEETS PRODUCTION ANALYTICS";

  const desc = isDataEngineer
    ? "Pipelines without idempotency and observability silently rot. Every lakehouse in this dossier enforces atomic ingestion, SCD Type 2 history, automated data quality gates, and reproducible CI verification."
    : "Analytics without commercial grounding is decorative. Every case study in this dossier is an empirical investigation engineered to isolate capital leakage, triage unfulfilled backlogs, and deliver reproducible executive clarity.";

  const tenets = isDataEngineer
    ? [
        {
          num: "01",
          title: "Medallion Lakehouse & Idempotent ELT",
          text: "Manifest-last Bronze landing, PySpark + Delta Lake Silver/Gold transforms preserving coverage counts and quarantine tables for auditable recovery.",
        },
        {
          num: "02",
          title: "Streaming Recovery & Orchestration",
          text: "Kafka KRaft replay with manual offset commits after durable S3 writes, plus linked Airflow DAGs with retries, backfills, and freshness-vs-completeness monitoring.",
        },
        {
          num: "03",
          title: "Star-Schema Warehousing & CI/CD",
          text: "Partitioned PostgreSQL warehouses with MD5 row_hash SCD Type 2 dimensions, materialized views, and GitHub Actions verifying lint, pytest, SQL DDL, and Compose.",
        },
      ]
    : [
        {
          num: "01",
          title: "3NF Relational Integrity & Reconciliation",
          text: "Automated SQL views reconciling order checkouts against payment collections to catch silent transactional revenue leakage.",
        },
        {
          num: "02",
          title: "Econometric & Causal Modeling",
          text: "Multivariable logistic regression and Empirical Bayes risk shrinkage to isolate operational SLAs without penalizing low-volume vendors.",
        },
        {
          num: "03",
          title: "Sensitivity & What-If Simulation",
          text: "Dynamic Excel capacity models and interactive Power BI DAX dashboards simulating headcount constraints and SLA contract trade-offs.",
        },
      ];

  const platforms = isDataEngineer
    ? [
        "Apache Airflow",
        "Apache Kafka (KRaft)",
        "PySpark & Delta Lake",
        "PostgreSQL 16",
        "MinIO S3 & BigQuery",
        "Docker & GitHub Actions",
      ]
    : [
        "SQLite & MySQL 8.0",
        "PostgreSQL",
        "Python (Pandas, SciPy)",
        "Microsoft Excel",
        "Power BI & DAX",
        "Git CI/CD",
      ];

  return (
    <section className="strategic-overview-section cinematic-stage" id="strategy">
      <div className="container">
        <div className="strategy-split-grid">
          {/* Left Column: Analytical / Engineering Doctrine */}
          <motion.div
            className="strategy-text-col"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          >
            <div className="strategy-badge-pill">
              <span className="strategy-indicator-dot" />
              <span>DOCTRINE // PRODUCTION ARCHITECTURE</span>
            </div>

            <h2 className="strategy-headline">{headline}</h2>

            <p className="strategy-desc">{desc}</p>

            {/* 3 Core Tenets */}
            <div className="strategy-tenets-list">
              {tenets.map((t) => (
                <div key={t.num} className="strategy-tenet-item">
                  <span className="tenet-number">{t.num}</span>
                  <div className="tenet-content">
                    <h4 className="tenet-title">{t.title}</h4>
                    <p className="tenet-text">{t.text}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Platform Badges */}
            <div className="strategy-platforms-row">
              {platforms.map((tag) => (
                <span key={tag} className="platform-tag">
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Visual Artifact with Warm Lantern Glow */}
          <motion.div
            className="strategy-visual-col"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="strategy-tactile-terminal">
              {/* Corner Runes */}
              <span className="deck-corner-rune rune-tl" />
              <span className="deck-corner-rune rune-tr" />
              <span className="deck-corner-rune rune-bl" />
              <span className="deck-corner-rune rune-br" />

              {/* Lantern Glow Layer */}
              <div className="strategy-lantern-glow" />

              {/* Terminal Title */}
              <div className="strategy-term-topbar">
                <span className="term-circle red" />
                <span className="term-circle yellow" />
                <span className="term-circle green" />
                <span className="strategy-term-title">
                  {isDataEngineer
                    ? "TELECOMPULSE_LAKEHOUSE // ACTIVE"
                    : "MOAZZEM_ANALYTICS_KERNEL // ACTIVE"}
                </span>
              </div>

              {/* Code / Architecture Schema Output */}
              {isDataEngineer ? (
                <div className="strategy-term-body">
                  <div className="code-line comment">-- SCD TYPE 2 DIMENSION UPSERT (DHAKA AQ)</div>
                  <div className="code-line">
                    <span className="keyword">UPDATE</span> dw.dim_station d
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">SET</span> valid_to = <span className="fn">now</span>(), is_current = <span className="keyword">FALSE</span>
                  </div>
                  <div className="code-line">
                    <span className="keyword">FROM</span> oltp.stations s
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">WHERE</span> d.station_id = s.station_id
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">AND</span> d.row_hash &lt;&gt; <span className="fn">md5</span>(concat_ws(<span className="str">&#39;|&#39;</span>, s.name, s.provider));
                  </div>
                  <div className="code-line highlight-line">
                    <span className="keyword">SELECT</span> <span className="str">&#39;4,842,625 ROWS → 1,439,982 FACTS OK&#39;</span>;
                  </div>

                  <div className="strategy-term-stats-badge">
                    <span className="stat-pill-dot" />
                    <span>PIPELINE STATUS: 5 DAGs GREEN • 0 KAFKA DIFFS</span>
                  </div>
                </div>
              ) : (
                <div className="strategy-term-body">
                  <div className="code-line comment">-- PRODUCTION RECONCILIATION ENGINE</div>
                  <div className="code-line">
                    <span className="keyword">WITH</span> order_basket <span className="keyword">AS</span> (
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">SELECT</span> order_id, <span className="fn">SUM</span>(price + freight) <span className="keyword">AS</span> gross_due
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">FROM</span> olist_order_items <span className="keyword">GROUP BY</span> 1
                  </div>
                  <div className="code-line">),</div>
                  <div className="code-line">
                    payments <span className="keyword">AS</span> (
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">SELECT</span> order_id, <span className="fn">SUM</span>(payment_value) <span className="keyword">AS</span> total_collected
                  </div>
                  <div className="code-line indent">
                    <span className="keyword">FROM</span> olist_order_payments <span className="keyword">GROUP BY</span> 1
                  </div>
                  <div className="code-line">)</div>
                  <div className="code-line highlight-line">
                    <span className="keyword">SELECT</span> <span className="str">&#39;R$ 202,683.47 RECONCILED&#39;</span> <span className="keyword">AS</span> capital_verified;
                  </div>

                  <div className="strategy-term-stats-badge">
                    <span className="stat-pill-dot" />
                    <span>AUDIT STATUS: 99,441 ROWS VERIFIED • 0 SCHEMA FAILS</span>
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

