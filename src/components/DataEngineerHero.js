"use client";

import { motion } from "framer-motion";
import RoleTrackSwitcher from "./RoleTrackSwitcher";

const fadeUp = {
  hidden: { opacity: 0, y: 16 },
  show: (i) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.25, ease: "easeOut" },
  }),
};

export default function DataEngineerHero({ basics }) {
  const first = basics?.name?.split(" ")[0]?.toUpperCase() || "MOAZZEM";
  const rest = basics?.name?.split(" ").slice(1).join(" ")?.toUpperCase() || "HOSSAIN";

  return (
    <section className="hero da-hero cinematic-stage" id="home">
      <div className="container" style={{ position: "relative" }}>
        <motion.div className="hero-name-wrap" variants={fadeUp} initial="hidden" animate="show" custom={0}>
          <div className="hero-calligraphy-watermark" aria-hidden="true">モアゼム</div>
          <h1 className="hero-name">
            <span className="hero-name-first">{first}</span>
            <span className="hero-name-last">{rest}</span>
          </h1>
          <span className="hero-tag hero-tag-tl" style={{ background: "var(--yellow)" }}>
            Airflow &amp; Kafka
          </span>
          <span className="hero-tag hero-tag-tr" style={{ background: "var(--green)" }}>
            Data Engineer
          </span>
          <span className="hero-tag hero-tag-bl" style={{ background: "var(--blue)" }}>
            PySpark &amp; Delta
          </span>
          <span className="hero-tag hero-tag-br" style={{ background: "var(--pink)" }}>
            PostgreSQL &amp; CI
          </span>
        </motion.div>

        <motion.h2 className="hero-sub" variants={fadeUp} initial="hidden" animate="show" custom={1}>
          Engineering <span className="hl">reliable lakehouses</span>,{" "}
          <span className="hl">streaming pipelines</span> &amp; audited star-schema warehouses.
        </motion.h2>

        <motion.p className="hero-desc" variants={fadeUp} initial="hidden" animate="show" custom={2}>
          Specialized Data Engineer track showcasing end-to-end medallion lakehouses, Kafka at-least-once
          streaming recovery, Airflow DAG orchestration, SCD Type 2 warehousing, and automated data quality CI.
        </motion.p>

        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={3}>
          <span className="status-pill">
            <span className="status-dot" />
            AVAILABLE FOR DATA ENGINEER ROLES
          </span>
        </motion.div>

        {/* ECOSYSTEM PLATFORMS STRIP */}
        <motion.div className="hero-platforms-strip" variants={fadeUp} initial="hidden" animate="show" custom={3.5}>
          {[
            "Apache Airflow",
            "Apache Kafka",
            "PySpark",
            "Delta Lake",
            "PostgreSQL 16",
            "MinIO S3",
            "Docker & CI",
          ].map((tech) => (
            <span key={tech} className="hero-platform-pill">
              <span className="hero-platform-dot" />
              {tech}
            </span>
          ))}
        </motion.div>

        {/* Career Track Switcher */}
        <motion.div variants={fadeUp} initial="hidden" animate="show" custom={4} style={{ marginTop: "24px" }}>
          <RoleTrackSwitcher currentTrack="data-engineer" />
        </motion.div>

        {/* Action Buttons */}
        <motion.div className="hero-cta" style={{ marginTop: "24px" }} variants={fadeUp} initial="hidden" animate="show" custom={5}>
          <a className="btn yellow" href={`mailto:${basics?.email || "moazzemhossain1510@gmail.com"}`}>
            CONTACT
          </a>
          <a className="btn ghost" href={basics?.githubUrl || "https://github.com/moazzem-hossain-majumder"} target="_blank" rel="noreferrer">
            GITHUB
          </a>
          {basics?.resumeUrl && (
            <a className="btn ghost" href={basics.resumeUrl} target="_blank" rel="noopener noreferrer">
              RESUME
            </a>
          )}
        </motion.div>

        {/* Tailored Verified Stats */}
        <motion.div
          className="stats"
          initial="hidden"
          animate="show"
          variants={{ show: { transition: { staggerChildren: 0.06, delayChildren: 0.3 } } }}
        >
          {[
            ["5", "DE systems & warehouses"],
            ["4.9M+", "rows processed"],
            ["150", "handbook lessons"],
            ["7", "Docker-verified labs"],
          ].map(([num, label]) => (
            <motion.div
              key={label}
              className="paper stat-card retro-block-card"
              variants={{
                hidden: { opacity: 0, y: 12 },
                show: { opacity: 1, y: 0, transition: { duration: 0.2, ease: "easeOut" } },
              }}
            >
              <div className="stat-num">{num}</div>
              <div className="stat-label">{label}</div>
            </motion.div>
          ))}
        </motion.div>

        {/* SCROLL DISCOVERY CUE */}
        <div className="hero-scroll-cue-wrap">
          <a
            href="#strategy"
            className="hero-scroll-cue"
            onClick={(e) => {
              e.preventDefault();
              document.getElementById("strategy")?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            <span className="scroll-cue-txt">SCROLL TO DISCOVER</span>
            <span className="scroll-cue-arrow">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
