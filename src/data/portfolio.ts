export type TemplateMode =
  | "creative"
  | "professional"
  | "terminal"
  | "brutalist"
  | "retro"
  | "matrix"
  | "space"
  | "nature";

export const TEMPLATE_MODES: { id: TemplateMode; label: string; tag: string; group: "core" | "funky" }[] = [
  { id: "creative", label: "Creative", tag: "Sketchbook & Lab", group: "core" },
  { id: "professional", label: "Professional", tag: "Editorial Monograph", group: "core" },
  { id: "matrix", label: "Matrix", tag: "Digital Rain CRT", group: "funky" },
  { id: "space", label: "Deep Space", tag: "Warp Starfield & Orbit", group: "funky" },
  { id: "nature", label: "Living Nature", tag: "Botanical & Fireflies", group: "funky" },
  { id: "terminal", label: "Terminal", tag: "Interactive Unix Shell", group: "funky" },
  { id: "brutalist", label: "Brutalist", tag: "Raw Poster Grid", group: "funky" },
  { id: "retro", label: "Retro OS", tag: "Windowed Desktop", group: "funky" },
];

export interface ProjectItem {
  slug: string;
  code: string;
  name: string;
  shortDescription: string;
  problem: string;
  solution: string;
  architecture: string[];
  engineeringDecisions: string[];
  techStack: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
  visibility: "public" | "private";
  featured: boolean;
}

export interface ExperienceItem {
  role: string;
  company: string;
  unit: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export interface SkillGroup {
  category: string;
  origin: "resume" | "beyond" | "mixed";
  items: { name: string; source: "resume" | "beyond" }[];
}

export interface CertificationItem {
  title: string;
  date: string;
  detail: string;
}

export const portfolioData = {
  personal: {
    name: "Jayantha Nayak",
    handle: "jayantha-nayak",
    title: "ETL & Data Engineer",
    secondaryTitle: "Cloud-Native Security & Distributed Systems Builder",
    location: "Bangalore, India",
    email: "jayanthanayak28@gmail.com",
    phone: "+91-9483412141",
    github: "https://github.com/jayantha-nayak",
    leetcode: "https://leetcode.com/u/jayanthaNayak/",
    leetcodeHandle: "jayanthaNayak",
    availability: "Open to Data Engineering, Cloud-Native & Backend/Platform roles",
  },
  hobbies: [
    "Travelling",
    "Reading",
    "Exploring new tech & building side projects",
  ],
  about: {
    creative: [
      "I started in Electronics & Communication Engineering (8.9 CGPA) before spending close to three years at TietoEVRY in the Healthcare & Insurance unit, building Snowflake warehouses, Azure pipelines, and SQL Server automation.",
      "Outside of enterprise ETL, I don't like treating software as a black box. When I want to understand a domain, I build a full system for it: an ML-driven Kubernetes CNAPP security scanner, a Unicode 16.0 Tigalari script & Tulu translation engine, and FastAPI microservices — alongside bare-metal x86 kernels and UDP networking tools.",
      "I care about engineering that holds up under real constraints: sub-millisecond AST scans, 95% faster data validation, and preserving regional linguistic heritage with clean tooling.",
    ],
    professional:
      "Data & ETL Engineer with nearly 3 years of experience at TietoEVRY designing, optimizing, and validating enterprise data pipelines across Snowflake, Azure Data services, Databricks, and SQL Server. Complemented by hands-on systems engineering in Kubernetes security, FastAPI microservices, and TypeScript/Python applications.",
  },
  projects: [
    {
      slug: "k8s-security-assessment",
      code: "k8s_security_assessment",
      name: "Kubernetes ML Security Assessment Platform",
      shortDescription:
        "Enterprise Cloud-Native Application Protection Platform (CNAPP) combining AST static scanning, container layer SBOM inspection, SQLite CVE matching, and unsupervised runtime anomaly detection.",
      problem:
        "Kubernetes clusters often suffer from disconnected security tooling: slow external scanners for manifests, opaque container layers, and static rule engines that miss runtime resource anomalies.",
      solution:
        "Built a unified, pure-Python assessment platform combining a 56-rule AST manifest scanner, in-memory container image layer unpacker for Debian/Ubuntu/Alpine SBOMs, an embedded SQLite CVE database (349+ indexed CVEs), and a GMM + Isolation Forest runtime anomaly detector.",
      architecture: [
        "Ingestion Plane: Parses Kubernetes manifests (Pods, Deployments, Jobs), Docker save streams, and Prometheus runtime metrics (CPU, Memory, Network TX/RX).",
        "Threat Engines: 56-rule Native AST Scanner (Shannon Entropy H > 3.8), Pure-Python Layer Unpacker, Embedded SQLite CVE DB, and Model 12 Anomaly Detector (GMM + Isolation Forest).",
        "Enforcement Plane: Dynamic in-cluster admission enforcement packaged via Helm Chart v2.0.0 and CI security gates.",
      ],
      engineeringDecisions: [
        "Used pure-Python layer unpacking over Docker save streams to avoid external binary dependencies in CI environments.",
        "Embedded an indexed SQLite CVE store for sub-millisecond vulnerability lookups during admission checks.",
        "Paired deterministic AST rules with unsupervised ML (GMM + Isolation Forest) to flag anomalous pod telemetry without labeled attack datasets.",
      ],
      techStack: [
        "Python 3.10+",
        "Kubernetes",
        "Helm / Go Templates",
        "Machine Learning (GMM & Isolation Forest)",
        "SQLite",
        "Prometheus",
        "C",
        "Shell",
        "HTML",
        "Makefile",
      ],
      highlights: [
        "649 passing tests across static, container, and runtime planes",
        "56 AST security rules with secret entropy detection",
        "349+ indexed CVEs in embedded SQLite database",
        "Helm Chart v2.0.0 & CI security gate integration",
      ],
      githubUrl: "https://github.com/jayantha-nayak/K8S_security_assessment",
      visibility: "public",
      featured: true,
    },
    {
      slug: "tulu-model",
      code: "tulu-model",
      name: "Tulu Language Translator & Tigalari Script Engine",
      shortDescription:
        "End-to-end Tulu language transliteration and neural translation platform featuring a Unicode 16.0 Tigalari script engine, 1,000-word lexicon, 1886 Basel Mission Dictionary digitization, and OCR pipeline.",
      problem:
        "Low-resource regional languages like Tulu and historical scripts like Tigalari lack standardized digital tooling, structured parallel corpora, and accessible transliteration pipelines.",
      solution:
        "Engineered a Unicode 16.0 Tigalari script engine paired with a 1,000-word lexicon, an OCR collector for archival sources (including the 1886 Basel Mission Dictionary and AATA Library), and a Tulu-NMT neural machine translation pipeline.",
      architecture: [
        "Archival & Corpus Layer: Digitized 1886 Basel Mission Dictionary entries and AATA Library OCR collector.",
        "Script & Lexicon Layer: Deterministic Unicode 16.0 Tigalari script engine and curated 1,000-word lexicon.",
        "Translation & Web Layer: Tulu-NMT neural translation pipeline surfaced through a JavaScript/HTML/CSS web interface.",
      ],
      engineeringDecisions: [
        "Separated deterministic Unicode 16.0 character mapping from statistical/neural translation so script rendering stays exact.",
        "Built a dedicated OCR ingestion pipeline for 19th-century lexical sources to bootstrap training data for a low-resource language.",
      ],
      techStack: [
        "Python",
        "JavaScript",
        "HTML5",
        "CSS3",
        "Unicode 16.0",
        "OCR",
        "Neural Machine Translation (Tulu-NMT)",
      ],
      highlights: [
        "Unicode 16.0 Tigalari script engine",
        "1,000-word structured Tulu lexicon",
        "1886 Basel Mission Dictionary digitization & AATA OCR collector",
      ],
      githubUrl: "https://github.com/Jayantha1028/Tulu-translator",
      visibility: "public",
      featured: true,
    },
    {
      slug: "ecommerce-microservices",
      code: "ecommerce_microservices",
      name: "High-Availability E-Commerce Microservices",
      shortDescription:
        "Distributed e-commerce microservices platform built with FastAPI, Redis, PostgreSQL, Docker Compose, Kubernetes, and Razorpay live payments.",
      problem:
        "Monolithic commerce backends struggle to isolate payment, catalog, and session workloads under concurrent traffic spikes.",
      solution:
        "Architected independent FastAPI microservices backed by Redis caching and PostgreSQL persistence, orchestrated with Docker Compose for local development and Kubernetes manifests with Go Templates for cluster deployment, integrated with Razorpay.",
      architecture: [
        "Service Layer: Modular FastAPI microservices handling catalog, orders, and checkout workflows.",
        "Data & Cache Layer: Redis for low-latency caching/state alongside PostgreSQL for transactional integrity.",
        "Deployment & Payments: Containerized via Docker Compose & Kubernetes manifests, with live Razorpay payment integration.",
      ],
      engineeringDecisions: [
        "Used Redis in front of PostgreSQL to absorb read-heavy catalog traffic while keeping checkout transactional.",
        "Maintained parity between Docker Compose local stacks and Kubernetes manifests for predictable deployments.",
      ],
      techStack: [
        "Python",
        "FastAPI",
        "Redis",
        "PostgreSQL",
        "Docker & Docker Compose",
        "Kubernetes",
        "Go Templates",
        "Razorpay API",
        "Shell",
        "PowerShell",
      ],
      highlights: [
        "Async FastAPI microservices architecture",
        "Redis caching + PostgreSQL persistence",
        "Docker Compose & Kubernetes deployment manifests",
        "Razorpay payment integration",
      ],
      githubUrl: "https://github.com/jayantha-nayak/ECommerce-Microservices-Docker-Site",
      visibility: "public",
      featured: true,
    },
  ] as ProjectItem[],
  skills: [
    {
      category: "Languages",
      origin: "mixed",
      items: [
        { name: "SQL", source: "resume" },
        { name: "Python", source: "resume" },
        { name: "PySpark", source: "resume" },
        { name: "C", source: "resume" },
        { name: "TypeScript", source: "beyond" },
        { name: "JavaScript (ES6+)", source: "beyond" },
        { name: "Shell / Bash", source: "beyond" },
        { name: "PowerShell", source: "beyond" },
        { name: "x86 Assembly", source: "beyond" },
      ],
    },
    {
      category: "Data, Warehousing & ETL",
      origin: "resume",
      items: [
        { name: "Snowflake", source: "resume" },
        { name: "SQL Server (SSMS)", source: "resume" },
        { name: "MySQL", source: "resume" },
        { name: "Databricks", source: "resume" },
        { name: "Azure Synapse", source: "resume" },
        { name: "AWS Glue", source: "resume" },
        { name: "Informatica Cloud", source: "resume" },
        { name: "SnapLogic", source: "resume" },
        { name: "Power BI", source: "resume" },
        { name: "MongoDB", source: "resume" },
      ],
    },
    {
      category: "Cloud & DevOps",
      origin: "mixed",
      items: [
        { name: "Azure Cloud (Blob, Functions, Analytics)", source: "resume" },
        { name: "Azure DevOps & Pipelines", source: "resume" },
        { name: "Git", source: "resume" },
        { name: "Kubernetes (K8s)", source: "beyond" },
        { name: "Docker & Docker Compose", source: "beyond" },
        { name: "Helm / Go Templates", source: "beyond" },
        { name: "Terraform (HCL)", source: "beyond" },
        { name: "Jenkins", source: "beyond" },
        { name: "GitHub Actions CI/CD", source: "beyond" },
        { name: "Prometheus / OpenMetrics", source: "beyond" },
      ],
    },
    {
      category: "Backend, Frontend & Mobile",
      origin: "beyond",
      items: [
        { name: "FastAPI", source: "beyond" },
        { name: "Redis", source: "beyond" },
        { name: "PostgreSQL", source: "beyond" },
        { name: "SQLite", source: "beyond" },
        { name: "React 18", source: "beyond" },
        { name: "React Native & Expo", source: "beyond" },
        { name: "Tailwind CSS & Vite", source: "beyond" },
        { name: "HTML5 & CSS3", source: "beyond" },
        { name: "Streamlit", source: "beyond" },
        { name: "Razorpay API", source: "beyond" },
      ],
    },
    {
      category: "Security, ML & Systems",
      origin: "beyond",
      items: [
        { name: "CIS Kubernetes Benchmark", source: "beyond" },
        { name: "Admission Webhooks & SBOM", source: "beyond" },
        { name: "SARIF / CycloneDX / SPDX", source: "beyond" },
        { name: "GMM & Isolation Forest", source: "beyond" },
        { name: "Neural Machine Translation (NMT)", source: "beyond" },
        { name: "OCR & Unicode 16.0", source: "beyond" },
        { name: "OS Kernel Dev (Limine / ld)", source: "beyond" },
        { name: "Named Data Networking (UDP)", source: "beyond" },
      ],
    },
  ] as SkillGroup[],
  experience: [
    {
      role: "Associate Software Engineer",
      company: "TietoEVRY",
      unit: "Healthcare & Insurance Business Unit",
      location: "Bangalore, IN",
      period: "October 2023 – August 2025",
      summary:
        "Architected Snowflake data solutions, tuned legacy SQL Server procedures, automated Git deployments, and built enterprise data validation tooling.",
      highlights: [
        "Architected and validated data storage solutions in Snowflake with Azure services and Databricks, improving data processing efficiency by 30%.",
        "Optimized legacy SQL Server stored procedures for data replication and loading, reducing load times by 40%.",
        "Built a Python deployment utility that extracts Snowflake code, enforces version control, and commits to Git — cutting deployment effort by 60%.",
        "Engineered a multi-format Data Validation Tool (XML, JSON, CSV, flat files, S3 to Snowflake, SSMS, Synapse), saving up to 95% of manual validation time.",
        "Orchestrated Azure Pipelines and Azure DevOps workflows under SAFe Agile methodology.",
      ],
    },
    {
      role: "Trainee Engineer",
      company: "TietoEVRY",
      unit: "Digital Innovation — R&D Department",
      location: "Bangalore, IN",
      period: "August 2022 – September 2023",
      summary:
        "Built SQL migration validation suites, entity-relationship models, and an initial ETL Validation Tool.",
      highlights: [
        "Executed SQL queries to validate data migration across SQL Server, MySQL, Informatica Cloud, and Snowflake.",
        "Developed an ETL Validation Tool that reduced validation time by 60%.",
        "Designed entity-relationship models for distributed databases and automated workflows using Python and MS Azure.",
      ],
    },
  ] as ExperienceItem[],
  education: {
    degree: "Bachelor of Engineering in Electronics and Communication Engineering",
    institution: "Mangalore Institute of Technology & Engineering",
    location: "Karnataka, IN",
    period: "2018 – 2022",
    cgpa: "8.9 / 10",
  },
  certifications: [
    {
      title: "Microsoft Certified: Azure Data Fundamentals",
      date: "March 2025",
      detail: "Certification from Microsoft on Azure Data services.",
    },
    {
      title: "Snowflake Badge",
      date: "December 2024",
      detail: "Completed Snowflake Badge.",
    },
    {
      title: "Power BI Workshop Certification",
      date: "September 2024",
      detail: "Completed end-to-end Power BI Proof of Concept.",
    },
    {
      title: "Tech Utsav Award",
      date: "August 2024",
      detail: "Recognized for a successful Proof of Concept for Tech Utsav 2024.",
    },
    {
      title: "Gen AI Fundamentals",
      date: "July 2024",
      detail: "Completed Gen AI Fundamentals Program with Proof of Concept.",
    },
    {
      title: "Team Kudos Award",
      date: "June 2024",
      detail: "Recognized at TietoEVRY for significant achievement and contribution.",
    },
  ] as CertificationItem[],
  journey: [
    {
      step: "01",
      period: "2018 – 2022",
      title: "B.E. Electronics & Communication",
      org: "MITE, Karnataka",
      badge: "CGPA 8.9 / 10",
      summary: "Built foundational engineering skills in C, electronics, and distributed logic.",
      details: [
        "Graduated with 8.9/10 CGPA from Mangalore Institute of Technology & Engineering.",
        "Developed strong problem-solving fundamentals bridging hardware thinking and software.",
      ],
    },
    {
      step: "02",
      period: "Aug 2022 – Sep 2023",
      title: "Trainee Engineer (R&D)",
      org: "TietoEVRY · Bangalore",
      badge: "-60% Validation Time",
      summary: "Digital Innovation R&D — SQL migration validation, ER modeling & ETL tooling.",
      details: [
        "Executed SQL migration validation across SQL Server, MySQL, Informatica Cloud, and Snowflake.",
        "Built an initial ETL Validation Tool reducing validation time by 60%.",
        "Created ER models for distributed databases and automated tasks with Python and MS Azure.",
      ],
    },
    {
      step: "03",
      period: "Oct 2023 – Aug 2025",
      title: "Associate Software Engineer",
      org: "TietoEVRY · Healthcare & Insurance",
      badge: "-95% Validation · -40% Load",
      summary: "Architected Snowflake + Azure + Databricks solutions and enterprise validation suites.",
      details: [
        "Snowflake + Azure + Databricks solutions boosted data processing efficiency by 30%.",
        "Optimized legacy SQL Server stored procedures, cutting load times by 40%.",
        "Built Python Snowflake-to-Git deployment utility (-60% deploy time) and multi-format Data Validation Tool (-95% manual effort).",
      ],
    },
    {
      step: "04",
      period: "2024 – Present",
      title: "Certs & Systems Builder",
      org: "Cloud-Native, ML Security & NLP",
      badge: "6 Credentials · 3 Flagships",
      summary: "Microsoft Azure Data, Snowflake, Gen AI, K8s ML Security, Tulu NMT & Microservices.",
      details: [
        "Earned Microsoft Azure Data Fundamentals (Mar 2025), Snowflake Badge, Power BI, Gen AI, Tech Utsav, and Team Kudos Awards.",
        "Built k8s_security_assessment (649 tests), tulu-model (Unicode 16.0 Tigalari + NMT), and ecommerce_microservices.",
      ],
    },
  ],
};
