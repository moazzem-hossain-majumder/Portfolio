import Navbar from "@/components/Navbar";
import DataEngineerHero from "@/components/DataEngineerHero";
import StrategicOverviewSection from "@/components/StrategicOverviewSection";
import Marquee from "@/components/Marquee";
import DataEngineerProjectSection from "@/components/DataEngineerProjectSection";
import Certifications from "@/components/Certifications";
import Timeline from "@/components/Timeline";
import RobotCompanion from "@/components/RobotCompanion";
import Link from "next/link";
import { getProfile } from "@/utils/data";
import { DATA_ENGINEER_PROJECTS, DATA_ENGINEER_CERTIFICATIONS } from "@/../data/dataEngineerProjects";

export const metadata = {
  title: "Data Engineer Portfolio | Moazzem Hossain",
  description:
    "Comprehensive Data Engineer portfolio featuring end-to-end medallion lakehouses, Kafka streaming, Airflow DAG orchestration, PySpark, Delta Lake, PostgreSQL star schemas, and CI/CD pipelines.",
};

export const revalidate = 3600;

const DE_SKILLS = [
  { name: "Apache Airflow", category: "Orchestration" },
  { name: "Apache Kafka (KRaft)", category: "Streaming" },
  { name: "PySpark & Spark Streaming", category: "Compute" },
  { name: "Delta Lake", category: "Lakehouse" },
  { name: "PostgreSQL 16 & MySQL 8.0", category: "Warehouse" },
  { name: "SCD Type 2 & Star Schemas", category: "Modeling" },
  { name: "MinIO S3 & Parquet", category: "Storage" },
  { name: "DuckDB & dbt Core", category: "ELT" },
  { name: "Debezium CDC & WAL", category: "Streaming" },
  { name: "Docker & Compose", category: "DevOps" },
  { name: "GitHub Actions CI/CD", category: "DevOps" },
  { name: "BigQuery & Terraform", category: "Cloud" },
  { name: "Data Quality & Reconciliation", category: "Governance" },
];

export default function DataEngineerPage() {
  const profile = getProfile();

  return (
    <div className="notebook-page-frame da-page-frame de-page-frame">
      <Navbar basics={profile.basics} />

      <main className="multipage-main-container">
        {/* Page Stamped Header */}
        <section className="page-dossier-header-section">
          <div className="container">
            <div className="dossier-header-badge-row">
              <span className="dossier-index-badge">DATA ENGINEER SPECIALIZATION</span>
              <span className="chip dossier-status-chip">
                PRODUCTION DOSSIER
              </span>
            </div>
            <h1 className="dossier-main-title">DATA ENGINEER PORTFOLIO</h1>
            <p className="dossier-sub-text">
              Building resilient lakehouses, idempotent streaming &amp; batch pipelines, and audited star-schema warehouses. Specialized in Airflow orchestration, Kafka recovery, PySpark/Delta Lake, PostgreSQL modeling, and automated data quality CI.
            </p>
          </div>
        </section>

        {/* 1. Data Engineer Hero Banner */}
        <section className="multipage-section" id="de-hero">
          <DataEngineerHero basics={profile.basics} />
        </section>

        {/* 2. Strategic Methodology Overview */}
        <section className="multipage-section" id="de-strategy">
          <StrategicOverviewSection currentTrack="data-engineer" />
        </section>

        {/* 3. Specialized Skills Ticker */}
        <Marquee skills={DE_SKILLS} />

        {/* 4. Complete Data Engineering Systems Catalog */}
        <section className="multipage-section" id="de-projects">
          <div className="container">
            <DataEngineerProjectSection projects={DATA_ENGINEER_PROJECTS} />
          </div>
        </section>

        {/* 5. Verified Data Engineering Certifications */}
        <section className="multipage-section" id="de-certifications">
          <div className="container">
            <Certifications
              certs={DATA_ENGINEER_CERTIFICATIONS}
              credlyUrl={profile.basics.credlyUrl}
            />
          </div>
        </section>

        {/* 6. Education Timeline */}
        <section className="multipage-section" id="de-education">
          <div className="container">
            <Timeline
              title="ACADEMIC BACKGROUND"
              items={profile.education.map((e) => ({
                heading: e.degree,
                org: e.institution,
                period: e.period,
                desc: e.description,
              }))}
            />
          </div>
        </section>

        {/* Cross-Page Navigation Jumper */}
        <section className="page-jumper-section">
          <div className="container">
            <div className="paper jumper-card">
              <div className="jumper-text">
                <h3>NEED SCALABLE PIPELINES OR LAKEHOUSE ARCHITECTURE?</h3>
                <p>Available for data engineering roles, ETL/ELT audits, streaming setups, and warehouse design.</p>
              </div>
              <div className="jumper-actions">
                <Link href="/contact" className="btn yellow">
                  CONTACT ME →
                </Link>
                <Link href="/data-analyst" className="btn secondary">
                  DATA ANALYST TRACK →
                </Link>
                <Link href="/projects" className="btn secondary">
                  VIEW ALL PROJECTS →
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="multipage-footer">
          <div className="container footer-inner">
            <p>
              {profile.basics?.name || "Moazzem Hossain"} • Data Engineer Track • {new Date().getFullYear()}
            </p>
            <div className="footer-links">
              <Link href="/">Overview</Link>
              <span>•</span>
              <Link href="/projects">Projects</Link>
              <span>•</span>
              <Link href="/data-analyst">Data Analyst</Link>
              <span>•</span>
              <Link href="/data-engineer">Data Engineer</Link>
              <span>•</span>
              <Link href="/background">Background</Link>
              <span>•</span>
              <Link href="/contact">Contact</Link>
            </div>
          </div>
        </footer>
      </main>

      <RobotCompanion />
    </div>
  );
}
