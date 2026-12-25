// Authentic Data Engineer Portfolio Data
// All projects, metrics, schemas, SQL snippets, and screenshots strictly sourced
// from Moazzem Hossain's public GitHub repositories.

export const DATA_ENGINEER_PROJECTS = [
  // =========================================================================
  // 0. FLAGSHIP CASE STUDY: TELECOMPULSE (END-TO-END LAKEHOUSE & STREAMING)
  // =========================================================================
  {
    id: "flagship-telecompulse-lakehouse",
    category: "Flagship",
    categoryLabel: "Airflow • Kafka • PySpark • Delta • Postgres",
    categoryBadgeColor: "var(--yellow)",
    title: "TelecomPulse: End-to-End Telecom Data Lakehouse",
    subtitle:
      "Audited Medallion Lakehouse Processing 4.84M Milan Mobile Activity Observations into 1.44M Reconciled PostgreSQL Star-Schema Facts",
    repoUrl: "https://github.com/moazzem-hossain-majumder/TelecomPulse",
    repoName: "TelecomPulse",
    highlightBadge: "Flagship Lakehouse • 4.84M Rows • Airflow 5-DAG • Kafka KRaft",
    featured: true,
    overview:
      "An end-to-end, locally reproducible Telecom Data Lakehouse turning raw mobile network activity in Milan into an audited PostgreSQL 16 star-schema warehouse. Combines idempotent MinIO Bronze ingestion (conditional S3 PUTs + MD5 manifests), PySpark & Delta Lake 3.3.2 Bronze→Silver→Gold transformations preserving coverage counts, five linked Airflow 3.2.2 DAGs with deferrable triggers, rate-limited Kafka 3.8.0 (KRaft) replay with crash-before-commit redelivery recovery, a read-only Metabase Open Source dashboard verified row-for-row against SQL, GitHub Actions CI, and freshness-vs-completeness monitoring.",
    problemStatement:
      "High-volume telecommunications event feeds arrive with sparse nulls (47.6% missing internet measures), multi-country codes per grid cell, repeated daylight-saving local clock slots, and crash-prone streaming consumers. Naive ETL pipelines silently turn unreported nulls into zeros, overwrite partial uploads before completion, duplicate facts on Kafka restarts, or confuse a healthy scheduler run with a complete historical backfill.",
    businessQuestions: [
      "How can raw multi-million-row TSV drops be landed idempotently into object storage so downstream consumers never read partial files?",
      "How should Silver preserve multi-country observation grain while Gold tracks exact non-null coverage counts per measure?",
      "Can an at-least-once Kafka consumer survive a hard interrupt before offset commit and reconcile zero discrepancies against batch Silver?",
      "Why must operational freshness (last DAG run succeeded) be monitored separately from historical interval completeness?",
      "Which Milan grid squares and 10-minute intervals show peak internet activity and sudden step-changes using verified analytical SQL?",
    ],
    dataset: {
      name: "Telecom Italia — Telecommunications SMS, Call, Internet (MI)",
      scale:
        "4,842,625 source observations (322.87 MB, MD5 658c49f8e3c7910bd3bb2bafbf62cdce) → 1,439,982 warehouse facts across 10,000 grid squares (1 Nov 2013)",
      sources: "Harvard Dataverse v1.3 (DOI: 10.7910/DVN/EGZHFV), ODbL 1.0",
      cleaningNotes:
        "Binary-safe TSV parsing preserving trailing empty fields as NULL (never zero); exact SQLite duplicate tracking; country_code retained in Silver grain; event_time_utc included in fact PK for DST safety; conflict quarantine enabled.",
    },
    kpis: [
      { label: "Source Observations", value: "4.84M", note: "24.67s Bronze scan • 0 duplicates", color: "var(--blue)" },
      { label: "Warehouse Facts", value: "1.44M", note: "10,000 Milan grid squares reconciled", color: "var(--green)" },
      { label: "Silver → Gold Time", value: "89.6s / 8.7s", note: "1.92–2.02 GiB peak RAM (Delta 3.3.2)", color: "var(--yellow)" },
      { label: "Kafka Redeliveries", value: "1,000 / 0 Diffs", note: "Crash-before-commit fully reconciled", color: "var(--purple)" },
      { label: "Airflow DAG Chain", value: "5 Linked DAGs", note: "tp_bronze → tp_silver → tp_gold → dw → dq", color: "var(--pink)" },
      { label: "Automated Tests", value: "37 Passing", note: "31 unit + 6 integration + SQL/Compose CI", color: "var(--green)" },
    ],
    findings: [
      {
        title: "Zero-Discrepancy Medallion Reconciliation",
        desc: "On 1 November 2013, 4,842,625 valid source observations produced 4,842,625 Silver Delta rows (0 quarantined, 0 conflicts) and 1,439,982 Gold square-interval facts (2,353,999 internet coverage count), matching all 5 measure sums and coverages inside PostgreSQL 16.",
        metric: "0 Conflicts / 0 Diffs",
      },
      {
        title: "At-Least-Once Kafka Crash Recovery Proof",
        desc: "Replaying 5,000 real lines plus 3 malformed payloads at 1,000 events/s and interrupting prior to consumer.commit() produced 6,000 persisted accepted rows (5,000 distinct + 1,000 redeliveries) and 3 rejected events — deduplicated by (source_md5, line_number) with 0 Silver/warehouse mismatches.",
        metric: "5,000 Unique + 1,000 Redelivered",
      },
      {
        title: "Manifest-Last Atomic Bronze Design",
        desc: "Raw objects land in MinIO via conditional S3 PUTs; JSON manifests are emitted last only after verifying byte length and MD5 ETag, guaranteeing downstream Airflow DAGs and Spark jobs never consume half-written uploads.",
        metric: "Atomic S3 Receipt Pattern",
      },
      {
        title: "Freshness vs. Completeness Alerting",
        desc: "Requesting range 2013-11-01..2013-11-02 triggers ALERT (completeness_pct=50.0, failed_stage=bronze on 2013-11-02, exit 2) even when the latest 2013-11-01 DAG succeeded; scoping back restores OK (100.0%, exit 0).",
        metric: "Exit 2 Alert → Exit 0 OK",
      },
      {
        title: "Verified Milan Grid Analytical Results",
        desc: "Grid square 5161 ranked #1 for internet activity with 237,230.39 proportional units from 1,313 contributing observations (2,307 total across 144 intervals). Largest 10-minute jump occurred in square 4344 at 18:40 Milan time (+1,231.26 units).",
        metric: "Cell 5161: 237,230.39 units",
      },
    ],
    architecture: {
      description:
        "Dockerized multi-profile Lakehouse combining MinIO S3-compatible Bronze, PySpark + Delta Lake 3.3.2 Silver/Gold, PostgreSQL 16 star schema, Kafka 3.8.0 KRaft streaming, Airflow 3.2.2 orchestration, Metabase read-only BI, and GitHub Actions CI.",
      sheetLayout: [
        { sheet: "MinIO Bronze + SQLite", focus: "Conditional S3 PUTs, exact duplicate accounting, manifest-last atomic receipts" },
        { sheet: "Silver Delta (PySpark)", focus: "Observation grain (cell_id, interval_start_ms, country_code), conflict quarantine, DST-safe UTC" },
        { sheet: "Gold Delta (PySpark)", focus: "Square-interval aggregates preserving non-null coverage counts per measure" },
        { sheet: "PostgreSQL 16 DW", focus: "dim_cell, dim_date, dim_time, fact_network_activity, load_receipt, COPY staging & SCD2 demo" },
        { sheet: "Airflow 3.2.2 (5 DAGs)", focus: "tp_bronze → tp_silver → tp_gold → tp_warehouse → tp_quality with deferrable triggers" },
        { sheet: "Kafka 3.8.0 (KRaft)", focus: "Rate-limited replay, manual sync offset commit after durable MinIO write, DLQ routing" },
        { sheet: "Metabase + CI", focus: "Read-only role tp_analytics verified against SQL; ruff, pytest, Compose, DDL/SCD2 GitHub Actions" },
      ],
      codeSnippet: `-- TelecomPulse: Verified Milan Top Grid Squares & 10-Min Internet Spike Detection
-- Primary key (cell_key, event_time_utc) keeps repeated DST local slots distinct.
WITH changes AS (
    SELECT c.cell_id, event_time_utc, internet_activity,
           lag(event_time_utc) OVER w AS prior_time,
           lag(internet_activity) OVER w AS prior_activity,
           lead(internet_activity) OVER w AS next_observed_activity
    FROM warehouse.fact_network_activity f
    JOIN warehouse.dim_cell c USING (cell_key)
    JOIN warehouse.dim_date d USING (date_key)
    WHERE d.calendar_date = :'day'
    WINDOW w AS (PARTITION BY f.cell_key ORDER BY event_time_utc)
), ranked AS (
    SELECT *, internet_activity - prior_activity AS increase,
           row_number() OVER (
             PARTITION BY cell_id
             ORDER BY internet_activity - prior_activity DESC, event_time_utc
           ) AS rank_in_square
    FROM changes
    WHERE event_time_utc - prior_time = interval '10 minutes'
      AND internet_activity > prior_activity
)
SELECT cell_id, event_time_utc, increase, next_observed_activity
FROM ranked
WHERE rank_in_square = 1
ORDER BY increase DESC, cell_id
LIMIT 10;`,
      language: "PostgreSQL 16 & PySpark",
    },
    recommendations: [
      {
        role: "Platform Engineering",
        text: "Enforce manifest-last writes and idempotent composite keys (source_md5, line_number) across every streaming and batch ingestion job to make retries safe by default.",
      },
      {
        role: "Data Quality & Reliability",
        text: "Separate operational freshness SLAs from historical backfill completeness checks so alerting catches missing partition gaps even when the newest DAG run turns green.",
      },
      {
        role: "Analytics & BI Governance",
        text: "Pair every summed metric with a contributing observation coverage column so downstream Metabase/SQL analysts never confuse unreported NULLs with measured zero traffic.",
      },
      {
        role: "Production Scaling Path",
        text: "Upgrade local Compose single-node services (Kafka RF=1, Spark local[2], Airflow LocalExecutor) to Kubernetes/managed clusters with multi-day partition pruning and replicated object storage.",
      },
    ],
    images: [
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/TelecomPulse/main/docs/screenshots/airflow-dags.png",
        caption: "Airflow 3.2.2 orchestration console displaying all 5 linked TelecomPulse DAGs (tp_bronze → tp_silver → tp_gold → tp_warehouse → tp_quality).",
        alt: "TelecomPulse Airflow 5-DAG Chain",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/TelecomPulse/main/docs/screenshots/bronze-runs.png",
        caption: "Airflow Bronze run history proving controlled missing-file failure, automatic retry, and isolated backfill recovery.",
        alt: "TelecomPulse Bronze Run History",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/TelecomPulse/main/docs/screenshots/warehouse-reconciliation.png",
        caption: "reconcile_live_facts task verifying PostgreSQL fact counts, observation totals, and all 5 measure sums against Gold Delta.",
        alt: "TelecomPulse Live Warehouse Reconciliation",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/TelecomPulse/main/docs/screenshots/streaming-replay.png",
        caption: "Kafka 3.8.0 KRaft replay summary: 5,000 events + 3 malformed + 1,000 crash-before-commit redeliveries reconciled with 0 Silver diffs.",
        alt: "TelecomPulse Kafka Replay Reconciliation",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/TelecomPulse/main/docs/screenshots/metabase-dashboard.png",
        caption: "Read-only Metabase Open Source dashboard for 1 Nov 2013 showing daily summary, 24-hour Milan activity, call intensity, and spikes.",
        alt: "TelecomPulse Metabase Dashboard",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/TelecomPulse/main/docs/screenshots/metabase-filtered-5161.png",
        caption: "Metabase dashboard filtered to top grid square cell_id = 5161 matching direct PostgreSQL SQL totals and coverage counts.",
        alt: "TelecomPulse Metabase Filtered Cell 5161",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/TelecomPulse/main/docs/screenshots/monitoring-report.png",
        caption: "Monitoring CLI raising ALERT (50% completeness, exit 2) on missing 2013-11-02 and recovering to OK (100%, exit 0) on verified day.",
        alt: "TelecomPulse Monitoring Alert & Recovery Report",
      },
    ],
    tags: ["PySpark", "Delta Lake", "Apache Airflow", "Apache Kafka", "PostgreSQL 16", "MinIO S3", "Metabase", "Docker", "GitHub Actions"],
  },

  // =========================================================================
  // 1. LAKEHOUSE & STREAMING
  // =========================================================================
  {
    id: "lakehouse-dhaka-air-quality",
    category: "Lakehouse",
    categoryLabel: "Airflow • Kafka • Spark • Delta • BigQuery",
    categoryBadgeColor: "var(--green)",
    title: "Dhaka Air Quality Lakehouse",
    subtitle:
      "Real-World Bronze/Silver/Gold Delta Lakehouse Combining OpenAQ v3, ERA5 Weather & World Bank APIs with SCD Type 2 Postgres Warehouse",
    repoUrl: "https://github.com/moazzem-hossain-majumder/dhaka_air_quality_lakehouse",
    repoName: "dhaka_air_quality_lakehouse",
    highlightBadge: "Real APIs • 49 Stations • SCD Type 2 • 0.3ms Mat-View",
    featured: true,
    overview:
      "An end-to-end production-style data engineering pipeline on real Dhaka air quality data combining three public APIs (OpenAQ v3 hourly PM2.5/PM10/NO2/O3, Open-Meteo ERA5 weather archive, and World Bank Bangladesh indicators). Processes batch history through Delta Lake Bronze/Silver/Gold layers with PySpark, ingests live readings through Kafka + Spark Structured Streaming, orchestrates via Airflow (`dhaka_aq_batch`) with exponential backoff, loads a year-partitioned PostgreSQL star schema with SCD Type 2 station history, includes optional GCP Cloud Storage/BigQuery sync and Databricks notebook compatibility, and alerts failures via Telegram.",
    problemStatement:
      "Dhaka consistently ranks among the world's most polluted cities, yet real-world environmental feeds suffer from dynamic station registries, late-arriving sensor reports, missing hourly gaps, and implausible negative values. Ad-hoc scripts break on restarts, silently drop corrupt records, and fail to preserve historical station metadata when sensors relocate or rename.",
    businessQuestions: [
      "How do you ingest rate-limited, late-reporting environmental APIs without hard-coding station lists or losing backfill progress?",
      "How should implausible sensor readings be isolated while maintaining full auditability of cleaning rules?",
      "How can station renames or relocations preserve accurate point-in-time historical attribution in the warehouse?",
      "What query speedups are unlocked by materialized views, yearly fact partitioning, and partial indexes on unhealthy PM2.5 hours?",
      "How do Dhaka PM2.5 levels vary across hour of day, Bangladesh Friday–Saturday weekends, and monsoon seasons?",
    ],
    dataset: {
      name: "OpenAQ v3 + Open-Meteo ERA5 + World Bank Bangladesh Indicators",
      scale:
        "92,597 initial backfill rows (60 days across 49 dynamically discovered Dhaka stations): 26,533 air quality + 65,856 weather + 232 World Bank + 64 Kafka live stream rows",
      sources: "OpenAQ v3 API, Open-Meteo ERA5 Reanalysis Archive, World Bank API (100% public, zero synthetic data)",
      cleaningNotes:
        "3-hour overlap watermarks absorb late reports; Silver deduplicates and routes invalid rows to silver/quarantine with explicit reasons; gaps preserved honestly without interpolation.",
    },
    kpis: [
      { label: "Stations Discovered", value: "49", note: "Dynamic OpenAQ v3 registry (OLTP)", color: "var(--blue)" },
      { label: "Bronze Backfill", value: "92,597 Rows", note: "329.2s initial • 89.6s incremental", color: "var(--green)" },
      { label: "Silver Observations", value: "26,509", note: "26,509 facts • 1,217 daily aggs", color: "var(--yellow)" },
      { label: "Mat-View Speedup", value: "30x Faster", note: "0.3ms vs 9.0ms raw fact query", color: "var(--purple)" },
      { label: "Peak PM2.5 Hour", value: "129.5 µg/m³", note: "00:00 local vs 66.9 µg/m³ at 15:00", color: "var(--red)" },
      { label: "Weekend Effect", value: "110.7 vs 92.3", note: "Workdays vs Fri/Sat PM2.5 µg/m³", color: "var(--pink)" },
    ],
    findings: [
      {
        title: "Materialized Views & Partition Pruning Benchmarks",
        desc: "Automated benchmark suite (`make benchmark`) measured daily station mean from `dw.mv_daily_station_aqi` at 0.3 ms vs 9.0 ms on raw `fact_air_quality_hourly`. One-month partition pruning scanned exactly 1 partition (1.4 ms), and a partial index on unhealthy hours cut runtime from 4.6 ms to 2.9 ms.",
        metric: "0.3ms vs 9.0ms (30x)",
      },
      {
        title: "SCD Type 2 Station History Integrity",
        desc: "`dw.dim_station` tracks MD5 `row_hash` changes across name, locality, provider, coordinates, and monitor type. Changed stations close their prior version (`is_current = FALSE`) and insert a new active row while historical hourly readings keep the metadata valid at ingestion time.",
        metric: "Full Point-in-Time History",
      },
      {
        title: "Quarantine-First Data Quality & Telegram Alerts",
        desc: "Silver checks verify row counts, null/duplicate keys, PM2.5 bounds (critical), quarantine rate, and freshness (warning). Warehouse checks enforce AQI band completeness and exactly one current row per station, persisting results in `ops.dq_results` and firing Telegram alerts on critical stops.",
        metric: "ops.dq_results + ops.pipeline_run_log",
      },
      {
        title: "Diurnal, Weekend & Seasonal Pollution Insights",
        desc: "Midnight (00:00 local) averaged 129.5 µg/m³ PM2.5 — nearly double the 15:00 afternoon trough (66.9 µg/m³). Workdays averaged 110.7 µg/m³ versus 92.3 µg/m³ on Fri/Sat weekends; post-monsoon recorded 105.7 µg/m³ (78.8% unhealthy hours).",
        metric: "78.8% Unhealthy Hours",
      },
      {
        title: "Cloud & Databricks Portability",
        desc: "Spark transforms accept only a `SparkSession` and lake path, running identically on local Docker and Databricks (`databricks/`), while a single env var activates `cloud/gcp_sync.py` to publish Gold tables to Google Cloud Storage and BigQuery.",
        metric: "Local + GCP + Databricks",
      },
    ],
    architecture: {
      description:
        "Hybrid batch & streaming Delta Lakehouse orchestrated by Airflow with OLTP/OLAP PostgreSQL separation, Kafka Structured Streaming, optional HDFS/GCP/Databricks targets, GitHub Actions CI + GHCR Docker releases, and Streamlit UI.",
      sheetLayout: [
        { sheet: "src/dhaka_aq/", focus: "API extractors, resumable sensor watermarks, PySpark lake jobs, Kafka producer/stream, DQ checks" },
        { sheet: "sql/02_scd2_dim_station.sql", focus: "MD5 row_hash SCD Type 2 upsert closing changed station versions cleanly" },
        { sheet: "sql/03–05_*.sql", focus: "Incremental lookback fact load, 9 analytical queries (gaps & islands streaks), partitions & indexes" },
        { sheet: "airflow/dags/", focus: "dhaka_aq_batch daily DAG + weekly maintenance with exponential backoff & run logging" },
        { sheet: "cloud/ & databricks/", focus: "One-flag GCP GCS/BigQuery publisher + unmodified Spark jobs on Databricks notebook" },
        { sheet: "dashboard/ & .github/", focus: "Streamlit live dashboard + CI lint/tests/Postgres SQL verification + GHCR container build" },
      ],
      codeSnippet: `-- SCD Type 2 load for dw.dim_station from the OLTP registry.
UPDATE dw.dim_station d
SET valid_to = now(), is_current = FALSE
FROM oltp.stations s
WHERE d.station_id = s.station_id
  AND d.is_current
  AND d.row_hash <> md5(concat_ws('|',
    s.name, s.locality, s.provider, s.latitude, s.longitude, s.is_monitor
  ));

INSERT INTO dw.dim_station
  (station_id, name, locality, provider, latitude, longitude,
   is_monitor, row_hash, valid_from, valid_to, is_current)
SELECT s.station_id, s.name, s.locality, s.provider, s.latitude, s.longitude,
       s.is_monitor,
       md5(concat_ws('|', s.name, s.locality, s.provider, s.latitude, s.longitude, s.is_monitor)),
       CASE WHEN EXISTS (SELECT 1 FROM dw.dim_station x WHERE x.station_id = s.station_id)
            THEN now() ELSE TIMESTAMPTZ '1970-01-01 00:00:00+00' END,
       TIMESTAMPTZ '9999-12-31 00:00:00+00',
       TRUE
FROM oltp.stations s
WHERE NOT EXISTS (
    SELECT 1 FROM dw.dim_station d WHERE d.station_id = s.station_id AND d.is_current
);`,
      language: "PostgreSQL SCD2 & PySpark",
    },
    recommendations: [
      {
        role: "Pipeline Engineering",
        text: "Persist per-sensor watermarks with a 3-hour lookback overlap so rate-limited API backfills resume safely and absorb late sensor reporting without losing data.",
      },
      {
        role: "Data Quality Governance",
        text: "Route implausible readings into `silver/quarantine` with explicit reason strings rather than silently dropping rows so audits remain reproducible.",
      },
      {
        role: "Database Optimization",
        text: "Use yearly range partitioning on hourly facts alongside materialized views and partial indexes on critical thresholds (unhealthy AQI hours) for sub-millisecond dashboarding.",
      },
      {
        role: "Cloud Evolution",
        text: "Swap local Silver full rebuilds for partition-scoped Delta MERGE and move Airflow from standalone SQLite to Celery/KubernetesExecutor when scaling beyond metro volumes.",
      },
    ],
    images: [
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/dhaka_air_quality_lakehouse/main/docs/architecture.png",
        caption: "End-to-end architecture: OpenAQ v3, Open-Meteo ERA5 & World Bank flowing through Kafka, Spark, Delta Lake, Postgres, GCP BigQuery & Streamlit.",
        alt: "Dhaka Air Quality Lakehouse Architecture Diagram",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/dhaka_air_quality_lakehouse/main/docs/star_schema.png",
        caption: "OLAP star schema featuring year-partitioned fact_air_quality_hourly, SCD Type 2 dim_station, Bangladesh-season dim_date, and US EPA AQI bands.",
        alt: "Dhaka Air Quality Star Schema",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/dhaka_air_quality_lakehouse/main/docs/screenshots/dashboard.png",
        caption: "Live Streamlit air quality dashboard presenting real hourly PM2.5 trends, seasonal breakdowns, and station comparisons across Dhaka.",
        alt: "Dhaka Air Quality Streamlit Dashboard",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/dhaka_air_quality_lakehouse/main/docs/screenshots/airflow_graph.png",
        caption: "Airflow DAG dhaka_aq_batch task graph covering ingestion, Spark bronze/silver/gold transforms, DQ gates, and Postgres warehouse loads.",
        alt: "Dhaka Air Quality Airflow DAG Graph",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/dhaka_air_quality_lakehouse/main/docs/screenshots/pipeline_health.png",
        caption: "Pipeline health telemetry dashboard displaying task run logs (ops.pipeline_run_log) and persisted DQ check statuses (ops.dq_results).",
        alt: "Dhaka Air Quality Pipeline Health View",
      },
    ],
    tags: ["Delta Lake", "PySpark", "Apache Airflow", "Apache Kafka", "Structured Streaming", "PostgreSQL", "SCD Type 2", "BigQuery", "Streamlit"],
  },

  // =========================================================================
  // 2. DATA PLATFORM, INTERACTIVE LABS & CURRICULUM
  // =========================================================================
  {
    id: "platform-de-handbook",
    category: "Platform",
    categoryLabel: "DuckDB WASM • Pyodide • CDC • Terraform • Labs",
    categoryBadgeColor: "var(--blue)",
    title: "Data Engineering Handbook & 7 Docker Labs",
    subtitle:
      "Open-Source Interactive Data Engineering Platform with 150 Lessons, 290 In-Browser Graded Problems, 12 Parquet Datasets & 7 Docker-Verified Labs",
    repoUrl: "https://github.com/moazzem-hossain-majumder/data-engineering-handbook",
    liveUrl: "https://moazzem-hossain-majumder.github.io/data-engineering-handbook/",
    repoName: "data-engineering-handbook",
    highlightBadge: "Live App • 150 Lessons • 290 Problems • 7 Docker Labs",
    featured: true,
    overview:
      "A self-contained, open-source interactive Data Engineering learning platform deployed live on GitHub Pages (https://moazzem-hossain-majumder.github.io/data-engineering-handbook/). Covers 5 tracks and 20 modules (150 lessons) spanning SQL, Python, dimensional modeling, ETL/ELT, Spark, Trino, Kafka, Airflow, dbt, Delta Lake, Databricks, Snowflake, ClickHouse/Pinot/Druid, Kubernetes, AWS/Azure/GCP, governance, and system design — powered by zero-backend DuckDB WASM and Pyodide execution engines plus 7 real Docker Compose labs including Debezium Postgres WAL CDC and Terraform S3/IAM plans.",
    problemStatement:
      "Data engineering learning resources are typically fragmented across passive blogs, paywalled cloud sandboxes, and toy CSV examples without real automated grading, local CDC/streaming labs, or production system-design tradeoffs.",
    businessQuestions: [
      "How can 163 SQL problems and 79 Python (`pandas`/`polars`/`pyarrow`) exercises be executed and graded 100% client-side with zero server cost?",
      "How do learners safely practice production patterns like PySpark skewed-join salting, Debezium WAL CDC, and Terraform S3/IAM planning locally?",
      "How do you guarantee content and code quality across 150 lessons, 290 problems, and 12 real Parquet datasets on every build?",
    ],
    dataset: {
      name: "12 Curated Open Parquet Datasets",
      scale:
        "NYC Yellow Taxi, USGS Earthquakes, Open-Meteo weather, GitHub Archive events, Wikimedia hourly pageviews, World Bank indicators, Telco churn & retail tables",
      sources: "Permissively licensed public sources cataloged in DATA_SOURCES.md with reproducible Python fetcher scripts",
      cleaningNotes:
        "Converted to typed Parquet files under public/data/; verified automatically via pnpm verify:content, pnpm verify:code, and Vitest grader suites.",
    },
    kpis: [
      { label: "Lessons & Tracks", value: "150 Lessons", note: "5 tracks • 20 structured modules", color: "var(--blue)" },
      { label: "Graded Problems", value: "290", note: "163 SQL • 79 Py • 28 Model • 20 Design", color: "var(--green)" },
      { label: "Docker Local Labs", value: "7 Labs", note: "CDC, Kafka, dbt, Spark skew, Terraform", color: "var(--yellow)" },
      { label: "Parquet Datasets", value: "12 Open", note: "Real NYC Taxi, USGS, Wikimedia, etc.", color: "var(--purple)" },
      { label: "End-to-End Capstones", value: "3 Specs", note: "100-pt grading rubrics & diagrams", color: "var(--pink)" },
      { label: "Runtime Backend", value: "Zero Server", note: "DuckDB WASM 1.28 + Pyodide 0.27.7", color: "var(--orange)" },
    ],
    findings: [
      {
        title: "Zero-Backend Browser Execution Engines",
        desc: "Embeds `@duckdb/duckdb-wasm@1.28.0` for all 163 SQL problems over real Parquet datasets and Pyodide `v0.27.7` for all 79 Python (`pandas`, `polars`, `pyarrow`) exercises inside CodeMirror 6 React islands.",
        metric: "DuckDB WASM + Pyodide",
      },
      {
        title: "7 Docker-Verified Production Engineering Labs",
        desc: "Includes starter, solution, and `pytest` verification for Postgres 16 watermark upsert, Airflow retries/backfills/DQ, dbt Core + DuckDB SCD2 snapshots, PySpark skewed-join salting, Redpanda windowed Kafka + DLQ, Debezium Postgres WAL CDC → Delta Lake, and offline Terraform S3/IAM plans.",
        metric: "7 Self-Contained Labs",
      },
      {
        title: "Automated Content & Code Verification Gates",
        desc: "Ships strict build gates (`pnpm verify:content`, `pnpm verify:code`, `astro check`, `tsc --noEmit`, ESLint, Vitest) that execute every single SQL/Python problem and check the curriculum DAG is acyclic before deploying to GitHub Pages.",
        metric: "100% Executable Exercises",
      },
    ],
    architecture: {
      description:
        "Astro + MDX Content Collections (Zod-validated) paired with interactive React islands, build-time Mermaid architecture diagrams, Pagefind static search, and 7 Docker Compose engineering labs.",
      sheetLayout: [
        { sheet: "labs/01-postgres-python-ingestion", focus: "Idempotent Postgres 16 upsert ingestion with watermarks" },
        { sheet: "labs/02-airflow-retries-backfill-dq", focus: "Airflow DAG retries, chunked backfills & data quality gates" },
        { sheet: "labs/03-dbt-duckdb-warehouse", focus: "dbt Core staging, marts, SCD2 snapshots & tests on DuckDB" },
        { sheet: "labs/04-pyspark-skewed-join", focus: "PySpark skewed-join diagnosis and key-salting fix" },
        { sheet: "labs/05-kafka-windowed-aggregation", focus: "Redpanda (Kafka API) keyed producer, watermarks, DLQ & tumbling windows" },
        { sheet: "labs/06-debezium-postgres-cdc-lake", focus: "PostgreSQL 16 logical WAL + Debezium Connect CDC into Delta Lake" },
        { sheet: "labs/07-terraform-s3-iam-plan", focus: "Offline plan-only Terraform HCL for encrypted S3 lakes & least-privilege IAM" },
      ],
      codeSnippet: `# Automated Quality & Execution Pipeline (data-engineering-handbook)
pnpm check            # astro check + tsc --noEmit
pnpm lint             # ESLint & Prettier verification
pnpm verify:content   # Validate 150 lessons & acyclic curriculum DAG
pnpm verify:code      # Execute all 163 SQL + 79 Python exercises
pnpm test             # Vitest unit & grader test suites
pnpm build            # Static site bundle + Pagefind search index`,
      language: "Platform Engineering & CI",
    },
    recommendations: [
      {
        role: "Engineering Teams",
        text: "Adopt the 7 Docker labs as self-paced onboarding exercises covering idempotency, CDC, skew mitigation, and IaC security without risking cloud sandbox spend.",
      },
      {
        role: "Self-Taught Data Engineers",
        text: "Follow the acyclic 5-track DAG sequentially and test every SQL/Python concept directly against the 12 real Parquet datasets inside the browser.",
      },
      {
        role: "Open-Source Maintainers",
        text: "Use automated `verify:code` execution checks in CI so educational code snippets and practice datasets never drift silently.",
      },
    ],
    images: [
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/data-engineering-handbook/main/docs/screenshots/home-desktop.png",
        caption: "Curriculum Map (Light Mode): 5 structured tracks, 20 modules, 150 lessons, and integrated progress tracking.",
        alt: "Data Engineering Handbook Curriculum Map",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/data-engineering-handbook/main/docs/screenshots/lesson-dark.png",
        caption: "System Design Lesson (Dark Mode): Build-time rendered architecture diagrams, tradeoffs, and interactive exercises.",
        alt: "Data Engineering Handbook Dark Mode Lesson",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/data-engineering-handbook/main/docs/screenshots/capstone-desktop.png",
        caption: "Capstone 03 Architecture & 100-Point Rubric: Production multi-modal data platform specification.",
        alt: "Data Engineering Handbook Capstone Architecture",
      },
    ],
    tags: ["DuckDB WASM", "Pyodide", "dbt", "Debezium CDC", "Terraform", "PySpark", "Redpanda", "Astro", "Open Source"],
  },

  // =========================================================================
  // 3. RELATIONAL WAREHOUSES & AUTOMATED RECONCILIATION
  // =========================================================================
  {
    id: "warehouse-olist-reconciliation",
    category: "Warehouse",
    categoryLabel: "SQLite • Python • Pytest CI • Reconciliation",
    categoryBadgeColor: "var(--purple)",
    title: "Olist Marketplace SQL Warehouse & Reconciliation Engine",
    subtitle:
      "Modular SQLite Relational Warehouse, 9 Automated Financial Reconciliation Views & Pytest CI Pipeline Auditing 99,441 Orders",
    repoUrl: "https://github.com/moazzem-hossain-majumder/olist-marketplace-intelligence",
    repoName: "olist-marketplace-intelligence",
    highlightBadge: "99,441 Orders • 9 SQL Checks • Pytest CI • R$519k Flagged",
    featured: true,
    overview:
      "The data engineering backbone behind Olist Marketplace Intelligence: a modular SQLite relational warehouse spanning 9 normalized tables (1M+ geolocations, 112k items, 103k payments), 9 automated SQL order-to-cash reconciliation exception views detecting R$ 202k in discrepancies and 1,729 stuck backlog orders, deterministic Python ETL/feature pipelines with Haversine geocoding, and a Pytest CI suite asserting financial integrity and Empirical Bayes risk calculations.",
    problemStatement:
      "Scaling multi-vendor e-commerce marketplaces creates silent drift across order checkouts, payment settlements, and carrier tracking webhooks. Without automated SQL reconciliation checks and CI-verified pipelines, finance discovers leakage months late and broken carrier timestamps corrupt downstream SLA reporting.",
    businessQuestions: [
      "How do you reconcile multi-seller order baskets against split installment payments in SQL without double-counting?",
      "Which automated views catch missing line items, overpayments, and carrier-before-purchase timestamp anomalies?",
      "How can pipeline invariants and reconciliation math be verified automatically on every code push via Pytest?",
    ],
    dataset: {
      name: "Brazilian E-Commerce Public Dataset by Olist",
      scale: "99,441 orders, 112,650 items, 103,886 payments, 99,224 reviews, 3,095 sellers, 1M+ geolocations",
      sources: "Olist public dataset (CC BY-NC-SA 4.0, Sep 2016 – Oct 2018)",
      cleaningNotes:
        "Indexed SQLite schema with foreign key checks; v_primary_seller resolves multi-seller orders; UTF-8 category mapping; zip-code centroid geocoding for Haversine distances.",
    },
    kpis: [
      { label: "Warehouse Scale", value: "99,441", note: "9 relational tables • 1M+ geos", color: "var(--blue)" },
      { label: "SQL Check Views", value: "9 Automated", note: "1,425 ledger exceptions caught", color: "var(--green)" },
      { label: "Capital Flagged", value: "R$ 519k", note: "R$ 202k recon + R$ 317k stuck", color: "var(--red)" },
      { label: "Timestamp Drift", value: "166 Orders", note: "Isolated post-April 2018 API shift", color: "var(--yellow)" },
      { label: "CI Testing", value: "Pytest Suite", note: "Automated financial invariants", color: "var(--purple)" },
      { label: "SLA Risk Factor", value: "4.88x Odds", note: "Late handoff vs carrier transit", color: "var(--pink)" },
    ],
    findings: [
      {
        title: "Automated Exception View Caught R$ 162.6k Stock-Out Leak",
        desc: "`v_recon_exceptions` isolated 1,425 anomalies totaling R$ 202k; 80% (R$ 162.6k across 775 orders) stemmed from paid orders whose line items disappeared on stock-out without automated refunds.",
        metric: "1,425 Exceptions Flagged",
      },
      {
        title: "Post-April 2018 Carrier API Timestamp Regression",
        desc: "Anomaly checks caught 166 orders where carrier pickup timestamps preceded purchase timestamps, isolated strictly to post-April 2018 ingestion records — pointing to an uncoordinated timezone/API migration.",
        metric: "166 Drift Events Caught",
      },
      {
        title: "Reproducible Multi-Seller Fanout Elimination",
        desc: "Dedicated views (`v_order_value`, `v_order_payment`, `v_primary_seller`) aggregate line items and installment payments separately before joining to orders, eliminating classic SQL fanout errors.",
        metric: "Zero Join Fanout",
      },
    ],
    architecture: {
      description:
        "Indexed SQLite warehouse driven by modular SQL views, reproducible Python transforms, automated Pytest CI tests, and Excel command-center outputs.",
      sheetLayout: [
        { sheet: "v_order_value / v_order_payment", focus: "Pre-aggregated order basket and payment CTE views preventing join fanout" },
        { sheet: "v_primary_seller", focus: "Deterministic seller attribution across multi-seller orders" },
        { sheet: "v_recon_exceptions", focus: "9 automated check views (missing items, over/underpayments, timestamp inversions)" },
        { sheet: "Python ETL & Pytest CI", focus: "Geocoding, Empirical Bayes shrinkage, Logistic SLA pipeline, automated assertions" },
      ],
      codeSnippet: `-- Automated Order-to-Cash Exception Detection View
CREATE VIEW v_recon_exceptions AS
WITH base AS (
    SELECT o.order_id, o.order_status, o.order_purchase_timestamp,
           ov.basket_value, op.paid_value, op.max_installments, op.payment_types
    FROM orders o
    LEFT JOIN v_order_value ov   ON ov.order_id = o.order_id
    LEFT JOIN v_order_payment op ON op.order_id = o.order_id
)
SELECT order_id, order_status, 'C1_order_without_items' AS check_id,
       paid_value AS amount_at_stake, payment_types, max_installments,
       'Payment recorded but no line items' AS description
FROM base WHERE basket_value IS NULL
UNION ALL
SELECT order_id, order_status, 'C3_overpaid_vs_basket',
       ROUND(paid_value - basket_value, 2), payment_types, max_installments,
       'Collected more than items + freight'
FROM base WHERE paid_value - basket_value > 0.01;`,
      language: "SQL & Pytest",
    },
    recommendations: [
      {
        role: "Data Engineering",
        text: "Always pre-aggregate one-to-many child tables (items, payments) into grain-safe CTEs/views before joining to an order header fact table.",
      },
      {
        role: "Platform / API Engineering",
        text: "Standardize carrier webhook timestamps to UTC and enforce schema contract tests on ingestion to stop post-migration timestamp inversions.",
      },
    ],
    images: [
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/olist-marketplace-intelligence/main/images/sql_reconciliation_summary.png",
        caption: "SQL 9-Check Order-to-Cash Financial Audit reconciling orders, line items, payments, and reviews.",
        alt: "Olist SQL Reconciliation Summary",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/olist-marketplace-intelligence/main/images/p1_recon_checks.png",
        caption: "Exception breakdown quantifying R$ 202k leakage across 1,425 caught ledger anomalies.",
        alt: "Olist Reconciliation Exception Checks",
      },
      {
        url: "https://raw.githubusercontent.com/moazzem-hossain-majumder/olist-marketplace-intelligence/main/images/excel_command_center_demo.gif",
        caption: "Downstream operational consumer: 5-sheet Excel Command Center powered by verified SQL outputs.",
        alt: "Olist Command Center Walkthrough",
      },
    ],
    tags: ["SQLite", "SQL", "Python", "ETL", "Data Reconciliation", "Pytest CI", "Data Quality"],
  },

  {
    id: "warehouse-mysql-ios-3nf",
    category: "Warehouse",
    categoryLabel: "MySQL 8.0 • 3NF • Triggers • Stored Procedures",
    categoryBadgeColor: "var(--pink)",
    title: "iOS App Store MySQL 8.0 3NF Warehouse",
    subtitle:
      "Normalized Production MySQL 8.0 Schema with Staging Deduplication, Audit Triggers, Stored Procedures & Telemetry Fact Table",
    repoUrl: "https://github.com/moazzem-hossain-majumder/ios_appstore_product_analytics_mysql",
    repoName: "ios_appstore_product_analytics_mysql",
    highlightBadge: "MySQL 8.0 • 3NF Schema • Procedures & Audit Triggers",
    featured: false,
    overview:
      "A normalized 3NF MySQL 8.0 warehouse engineered over 7,197 real iOS apps and 5,000 subscription telemetry events. Demonstrates staging-to-production ETL in pure SQL: permissive staging loads, in-situ ROW_NUMBER() deduplication, generated columns (`size_mb`, `net_revenue`), automated price-change audit triggers, deterministic SQL functions, parameterized stored procedures, and BI-ready executive views.",
    problemStatement:
      "Flat CSV spreadsheets break down under concurrent updates, duplicate catalog drops, and subscription event auditing. Engineering teams need relational integrity, automated change audit logs, and repeatable SQL transformations directly inside the RDBMS.",
    businessQuestions: [
      "How do you safely deduplicate raw catalog CSVs in-situ using window functions inside MySQL 8.0?",
      "How can price changes be automatically logged with old/new deltas, user attribution, and timestamps?",
      "Which generated columns and BI views eliminate redundant reporting logic downstream?",
    ],
    dataset: {
      name: "Apple iTunes Search API & Subscription Telemetry",
      scale: "7,197 catalog apps + 7,197 descriptions + 5,000 user telemetry events (1,763 unique users)",
      sources: "Apple iTunes Search API + Granular Subscription Telemetry",
      cleaningNotes:
        "Permissive staging load followed by CTE ROW_NUMBER() deduplication, REGEXP_REPLACE iOS version parsing, currency normalization, and check constraints.",
    },
    kpis: [
      { label: "Apps Modeled", value: "7,197", note: "100% 3NF relational integrity", color: "var(--blue)" },
      { label: "Telemetry Facts", value: "5,000", note: "1,763 unique users tracked", color: "var(--green)" },
      { label: "Audit Trail", value: "Triggers", note: "Automated price-change ledger", color: "var(--yellow)" },
      { label: "Paid Conversion", value: "10.21%", note: "5-stage SQL funnel view", color: "var(--purple)" },
      { label: "Crash Churn Link", value: "50% vs 21.3%", note: "Doubled paid cancellation rate", color: "var(--red)" },
      { label: "SQL Objects", value: "SP + Fn + VW", note: "Stored procs, functions & views", color: "var(--pink)" },
    ],
    findings: [
      {
        title: "Staging-to-Warehouse Window Deduplication",
        desc: "Eliminated duplicate catalog records inside `stg_apple_store` using chained `ROW_NUMBER()` partitions ranked by rating count prior to enforcing primary key and check constraints on `dim_ios_apps`.",
        metric: "Zero Duplicate Keys",
      },
      {
        title: "Automated Trigger-Based Price Auditing",
        desc: "`audit_price_changes` trigger automatically captures previous price, new price, exact diff, MySQL user, and timestamp on every catalog update without relying on application-layer logging.",
        metric: "100% DB-Level Audit",
      },
      {
        title: "Stored Generated Revenue & Funnel Views",
        desc: "Stored generated `net_revenue` column inside `fact_user_telemetry` and executive views (`vw_executive_genre_kpis`) guarantee consistent net-after-Apple-cut calculations across all queries.",
        metric: "Single Source of Truth",
      },
    ],
    architecture: {
      description:
        "Normalized 3NF MySQL 8.0 warehouse with staging table, constrained dimension/fact tables, audit triggers, stored procedures, and BI views.",
      sheetLayout: [
        { sheet: "stg_apple_store", focus: "Permissive raw staging table for bulk CSV ingestion" },
        { sheet: "dim_ios_apps", focus: "3NF dimension with check constraints and generated size_mb column" },
        { sheet: "dim_app_descriptions", focus: "Long-text metadata linked via ON DELETE CASCADE" },
        { sheet: "fact_user_telemetry", focus: "Subscription event fact table with stored generated net_revenue" },
        { sheet: "audit_price_changes", focus: "Automated BEFORE/AFTER update audit trail trigger table" },
        { sheet: "Views & Procedures", focus: "vw_executive_genre_kpis, sp_get_genre_monetization_report, fn_calculate_app_visibility_score" },
      ],
      codeSnippet: `-- In Situ Deduplication using Chained Window Functions (MySQL 8.0)
WITH cte_duplicate_apps AS (
    SELECT id, ROW_NUMBER() OVER (
        PARTITION BY id ORDER BY rating_count_tot DESC, row_idx ASC
    ) AS ranking_val
    FROM stg_apple_store
    WHERE id IS NOT NULL
)
DELETE target_table
FROM stg_apple_store target_table
INNER JOIN cte_duplicate_apps ranking_ref
    ON target_table.id = ranking_ref.id
WHERE ranking_ref.ranking_val > 1;`,
      language: "MySQL 8.0 DDL & ETL",
    },
    recommendations: [
      {
        role: "Database Engineering",
        text: "Keep ingestion staging tables permissive and enforce strict foreign keys, check constraints, and generated columns only when promoting into normalized warehouse tables.",
      },
      {
        role: "Audit & Compliance",
        text: "Enforce immutable change-log tables via database triggers so pricing and catalog changes are auditable regardless of which service issues the update.",
      },
    ],
    images: [],
    tags: ["MySQL 8.0", "3NF Schema", "ETL", "Stored Procedures", "Triggers", "Data Modeling", "SQL"],
  },
];

// Filtered strictly from Moazzem Hossain's verified profile.json certifications
export const DATA_ENGINEER_CERTIFICATIONS = [
  {
    title: "Introduction to PySpark",
    issuer: "DataCamp",
    year: "2026",
    credentialId: "49,567,426",
    link: "https://www.datacamp.com/statement-of-accomplishment/course/fc27d3cc3967c642954bbde00da2cc600118a6b3?raw=1",
    skills: ["PySpark", "Apache Spark"],
    pinned: true,
  },
  {
    title: "Databases and SQL for Data Science with Python",
    issuer: "IBM",
    year: "2026",
    credentialId: "36VP4VBS8RR8",
    link: "https://www.coursera.org/account/accomplishments/records/36VP4VBS8RR8",
    skills: ["SQL", "Databases", "Python", "Relational Databases"],
    pinned: true,
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    year: "2026",
    credentialId: "PQDW53B9YW2Y",
    link: "https://www.coursera.org/account/accomplishments/verify/PQDW53B9YW2Y",
    skills: ["Python", "APIs", "Data Structures"],
    pinned: true,
  },
  {
    title: "CS50's Introduction to Programming with Python",
    issuer: "Harvard University",
    year: "2023",
    credentialId: "",
    link: "https://certificates.cs50.io/80971ce2-bab7-478b-b165-68c275f334cd.pdf?size=letter",
    skills: ["Python", "OOP", "Algorithms", "Unit Testing"],
    pinned: true,
  },
  {
    title: "IBM Data Analyst Professional Certificate",
    issuer: "IBM",
    year: "2026",
    credentialId: "H7HSE38VZ9IJ",
    link: "https://www.coursera.org/account/accomplishments/specialization/H7HSE38VZ9IJ",
    skills: ["Data Analysis", "Python", "SQL", "Dashboards"],
    pinned: false,
  },
  {
    title: "Developing AI Applications with Python and Flask",
    issuer: "IBM",
    year: "2026",
    credentialId: "4CTAJBTZLNU9",
    link: "https://www.coursera.org/account/accomplishments/verify/4CTAJBTZLNU9",
    skills: ["Flask", "Python", "REST APIs"],
    pinned: false,
  },
  {
    title: "Data Analysis with Python",
    issuer: "IBM",
    year: "2026",
    credentialId: "MKH4PAM4SL3Y",
    link: "https://www.coursera.org/account/accomplishments/verify/MKH4PAM4SL3Y",
    skills: ["Pandas", "NumPy", "Data Wrangling"],
    pinned: false,
  },
  {
    title: "Python Project for Data Science",
    issuer: "IBM",
    year: "2026",
    credentialId: "6ACJ9INBUEEW",
    link: "https://www.coursera.org/account/accomplishments/records/6ACJ9INBUEEW",
    skills: ["Python", "Web Scraping", "Data Ingestion"],
    pinned: false,
  },
  {
    title: "Feature Engineering for Machine Learning in Python",
    issuer: "DataCamp",
    year: "2026",
    credentialId: "49,288,864",
    link: "https://www.datacamp.com/statement-of-accomplishment/course/84d6f700d105077ee458be58e9701b2dc4e19211?raw=1",
    skills: ["Feature Engineering", "Pipelines"],
    pinned: false,
  },
  {
    title: "Time Series Analysis in Python",
    issuer: "DataCamp",
    year: "2026",
    credentialId: "49,316,914",
    link: "https://www.datacamp.com/statement-of-accomplishment/course/38a805abcfe77f728c762580ded53955eb84ec7d?raw=1",
    skills: ["Time Series", "Python"],
    pinned: false,
  },
  {
    title: "Exploratory Data Analysis in Python",
    issuer: "DataCamp",
    year: "2026",
    credentialId: "48,618,232",
    link: "https://www.datacamp.com/statement-of-accomplishment/course/70e415276e933a7d8b855ead1bc42b88c79fac5f?raw=1",
    skills: ["EDA", "Python"],
    pinned: false,
  },
  {
    title: "Introduction to Data Analytics",
    issuer: "IBM",
    year: "2026",
    credentialId: "1GY694LIRWS3",
    link: "https://www.coursera.org/account/accomplishments/records/1GY694LIRWS3",
    skills: ["Data Analytics", "ETL", "Data Mining"],
    pinned: false,
  },
  {
    title: "Introduction to Data Science",
    issuer: "Cisco",
    year: "2026",
    credentialId: "",
    link: "https://www.credly.com/badges/d39ae5b0-e539-4de4-8d6e-db31d45ec1ff/linked_in_profile",
    skills: ["Data Science", "Data Literacy"],
    pinned: false,
  },
  {
    title: "Deloitte Australia - Data Analytics Job Simulation",
    issuer: "Forage",
    year: "2026",
    credentialId: "FNrkPmStDF94S627q",
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_6a1d2313b7f842cbd888f171_1780688358088_completion_certificate.pdf",
    skills: ["Data Analytics", "Forensic Analytics"],
    pinned: false,
  },
];
