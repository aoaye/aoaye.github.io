import profilePic from "../assets/profile_pic.jpg"
import kinglyFeature from "../assets/kingly/feature.png"
import versaiFeature from "../assets/versai/feature.png"
import puredentFeature from "../assets/puredent/feature.png"
import carvisionFeature from "../assets/carvision/feature.png"
import blwireFeature from "../assets/blwire/feature.png"
import jobfindFeature from "../assets/jobfind/feature.png"

import blwireShot80 from "../assets/blwire/Screenshot (80).png"
import blwireShot81 from "../assets/blwire/Screenshot (81).png"
import blwireShot82 from "../assets/blwire/Screenshot (82).png"
import blwireShot83 from "../assets/blwire/Screenshot (83).png"
import blwireShot85 from "../assets/blwire/Screenshot (85).png"
import blwireShot86 from "../assets/blwire/Screenshot (86).png"

import jobfindShot20260328_015512 from "../assets/jobfind/Screenshot 2026-03-28 015512.png"
import jobfindShot20260328_015528 from "../assets/jobfind/Screenshot 2026-03-28 015528.png"
import jobfindShot85 from "../assets/jobfind/Screenshot (85).png"
import jobfindShot86 from "../assets/jobfind/Screenshot (86).png"
import jobfindShot87 from "../assets/jobfind/Screenshot (87).png"
import jobfindShot88 from "../assets/jobfind/Screenshot (88).png"

const kinglyGlob = import.meta.glob("../assets/kingly/*.{png,jpg,jpeg}", { eager: true, import: "default" })
const carvisionGlob = import.meta.glob("../assets/carvision/*.{png,jpg,jpeg}", { eager: true, import: "default" })
const versaiGlob = import.meta.glob("../assets/versai/*.{png,jpg,jpeg}", { eager: true, import: "default" })
const puredentGlob = import.meta.glob("../assets/puredent/*.{png,jpg,jpeg}", { eager: true, import: "default" })

const blwireGalleryImages = [
  blwireShot80,
  blwireShot81,
  blwireShot82,
  blwireShot83,
  blwireShot85,
  blwireShot86,
]

const jobfindGalleryImages = [
  jobfindShot20260328_015512,
  jobfindShot20260328_015528,
  jobfindShot85,
  jobfindShot86,
  jobfindShot87,
  jobfindShot88,
]

function galleryUrls(glob, { excludeFeature = true } = {}) {
  return Object.entries(glob)
    .filter(([path]) => !excludeFeature || !path.includes("feature"))
    .map(([, url]) => url)
    .sort()
}

export const heroContent = {
  name: "Aoaye Imoagene",
  email: "aoayeisaac@gmail.com",
  role: "Software Engineer | Full-Stack & Applied AI/ML Engineer",
  status: "BSc (Hons) Computing (1.1) | Dublin, Ireland | Open to Work",
  summary:
    "Building production web, mobile, desktop, and applied AI/ML systems—from on-device speech and semantic retrieval to scalable full-stack platforms.",
  coreStack: ["TypeScript", "React / Next.js", "React Native", "Python", "PyTorch", "Docker", "AWS"],
  profileImage: profilePic,
  socials: [
    { type: "github", href: "https://github.com/aoaye" },
    { type: "linkedin", href: "https://www.linkedin.com/in/aoaye-imoagene/" },
    { type: "x", href: "https://x.com/aoaye_i?s=09" },
  ],
}

export const aboutContent =
  "I’m a Software and Applied AI/ML Engineer (First-Class Honours BSc in Computing — Data Analytics, Dublin Business School) focused on shipping real-world systems across web, mobile, desktop, and machine learning. My work spans directing frontend architecture across 63+ screens in a 13-person cross-functional team, delivering live multilingual Next.js/PostgreSQL platforms with 99 Desktop Lighthouse performance, and engineering local-first AI pipelines—from quantised dual-pass speech recognition and semantic vector retrieval to containerised computer-vision APIs on AWS. I’m also a two-time Qubators Hackathon finalist (1st Runner-Up in 2025 for VerseVentures/VersAI; 2nd Runner-Up in 2021 for CoinGora)."

export const techStackContent = {
  languages: ["TypeScript", "JavaScript", "Python", "SQL", "C#", "PHP", "R", "HTML", "CSS"],
  frameworks: [
    "React",
    "Next.js",
    "React Native",
    "Electron",
    "Tailwind CSS",
    "Node.js",
    "Express",
    "FastAPI",
    "Flutter",
    ".NET (WPF, ASP.NET)",
    "PyTorch",
    "TensorFlow",
    "Keras",
    "Scikit-learn",
    "Zod",
  ],
  mlData: [
    "Pandas",
    "NumPy",
    "SciPy",
    "OpenCV",
    "ONNX Runtime",
    "sherpa-onnx (Zipformer, Whisper)",
    "Silero VAD",
    "Hugging Face",
    "Transformers.js",
    "Vector Embeddings (BGE, MiniLM)",
    "Int8 Quantisation",
    "RAG",
    "ResNet50",
  ],
  tools: [
    "Docker",
    "Git",
    "GitHub",
    "GitHub Actions (CI/CD)",
    "AWS (EC2, S3, ECR, App Runner, SES)",
    "Railway",
    "Vercel",
    "Playwright",
    "Vitest",
    "Jest",
    "Streamlit",
    "Jupyter Notebook",
  ],
  databases: ["PostgreSQL", "Supabase (RLS)", "SQLite (FTS5)", "MariaDB", "MySQL", "SQL Server"],
  design: ["Figma", "UI/UX Design", "Design Systems", "Prototyping", "Responsive UI"],
}

export const footerContent = {
  email: "aoayeisaac@gmail.com",
  linkedin: "https://www.linkedin.com/in/aoaye-imoagene/",
  github: "https://github.com/aoaye",
  stackNote: "Built with React, Tailwind CSS, and Vite.",
}

export const projects = [
  {
    title: "Kingly (formerly known as SoundCode) - Multi-Platform Media & Creator Ecosystem",
    date: "May 2026 - Present",
    description:
      "Frontend lead and full-stack contributor for a commercial multi-platform audio, podcast, and creator ecosystem spanning mobile, Creator Studio, and Staff Admin portals.",
    highlights: [
      "Directed frontend architecture and delivery in a 13-person cross-functional team across 63+ screens for React Native mobile, Creator Studio, and Staff Admin portals.",
      "Owned end-to-end frontend integration for 35+ core REST API endpoints covering OAuth, subscriptions, billing, analytics, telemetry, playback, offline downloads, and discovery.",
      "Executed a full cloud infrastructure migration from AWS S3 to S3-compatible Ceflix Scepter Cloud (CSC), alongside Amazon SES and GitHub Actions CI/CD reconfiguration.",
    ],
    useCase:
      "Provides listeners with a cross-platform streaming experience for faith-based music, podcasts, and live streams while giving creators studio upload, backstage analytics, and monetisation tools.",
    targetUsers: "Global listeners, independent Christian artists and podcasters, and internal media operations teams.",
    keyFeatures: [
      "63+ responsive screens across mobile, tablet, Creator Studio, and Staff Admin web portals",
      "End-to-end OAuth (Google & KingsChat), subscriptions, billing, and personalised discovery feeds",
      "Creator Studio upload flows and Backstage analytics dashboard (plays, followers, listeners, revenue)",
      "Automated Jest/Vitest suites paired with continuous emulator and physical device QA",
    ],
    stack: [
      "React Native",
      "React",
      "TypeScript",
      "REST APIs",
      "GitHub Actions (CI/CD)",
      "AWS S3",
      "Amazon SES",
      "Jest",
      "Vitest",
    ],
    video: null,
    demoImage: kinglyFeature,
    images: galleryUrls(kinglyGlob),
    links: [
      { type: "website", label: "Marketing Site", href: "https://thekinglyapp.com" },
      { type: "website", label: "Listener App", href: "https://app.thekinglyapp.com" },
    ],
    challenges: [
      {
        title: "Cross-team API contract alignment (Discovery feed)",
        problem: "Initial discovery endpoints lacked critical payload fields needed by the UI before ranking algorithms were finalised.",
        cause: "Frontend user journeys and backend API specifications evolved in parallel across a 13-person team.",
        solution: "Translated UX journeys into explicit JSON payload specs (cover art, track duration, core metadata) and aligned contracts with backend engineers upfront.",
        outcome: "Unblocked parallel frontend/backend delivery and enabled clean integration of 35+ production REST endpoints.",
      },
      {
        title: "Cloud object storage migration (AWS S3 to Ceflix Scepter Cloud)",
        problem: "The organisation mandated migrating media object storage from AWS S3 to a proprietary S3-compatible platform (CSC).",
        cause: "Proprietary bucket conventions and unfamiliar provider semantics risked breaking media uploads and playback.",
        solution: "Cross-referenced AWS S3 and CSC documentation to map shared S3-compatible primitives and re-bound storage clients cleanly.",
        outcome: "Completed storage migration with zero disruption to media operations across portals.",
      },
      {
        title: "Transactional email and CI/CD reconfiguration",
        problem: "Infrastructure changes required re-wiring transactional email delivery, secrets, and deployment pipelines.",
        cause: "Domain verification, API credentials, and GitHub Actions environment bindings had to stay in sync across environments.",
        solution: "Configured Amazon SES end-to-end and updated GitHub Actions workflows, secrets, and access policies.",
        outcome: "Delivered reliable transactional email and automated deployment pipelines ready for launch cohorts.",
      },
    ],
    featured: true,
  },
  {
    title: "VersAI - Local-First AI Presentation & AV Platform",
    date: "Apr 2026 - Present",
    description:
      "A local-first desktop AV presentation platform combining multi-display projection controls with real-time on-device speech recognition and semantic scripture retrieval.",
    highlights: [
      "Isolated local AI inference inside an Electron UtilityProcess, achieving 0% dropped frames in live presentation benchmarks (vs. 0.48% on the main thread).",
      "Engineered a 168.3 MB offline dual-pass sherpa-onnx ASR pipeline: streaming Zipformer Int8 (~227 ms first-token latency, 0.133 RTF) + offline Whisper tiny.en Int8 (<0.5 RTF) with Silero VAD and two-tier BPE hotwords.",
      "Built semantic retrieval over a 31,102-verse corpus (BGE-small-en: 0.925 Recall@1 exact, 0.717 noisy ASR, 0.650 paraphrase across a 740-query harness) with Int8 quantisation compressing embeddings to 11.4 MiB.",
      "Maintained across 184 automated test-suite files (179 unit/integration + 5 Playwright E2E); earlier prototype (VerseVentures) won 1st Runner-Up at Qubators Hackathon (2025).",
    ],
    useCase:
      "Eliminates manual scripture lookup lag during live sermons and events without cloud STT latency, recurring API costs, or internet-outage risk.",
    targetUsers: "Church media/AV operators, event production teams, and live broadcast engineers.",
    keyFeatures: [
      "Electron / React / TypeScript multi-window architecture with dual Live/Preview workflows and audience/stage/transparent stream outputs",
      "SQLite (FTS5) persistence, FFmpeg media processing, PowerPoint import, and fault-tolerant autosave/crash recovery",
      "Dual-pass offline ASR with reference-aware reconciliation so offline refinement never erases hotword-detected Bible books",
      "Single-pivot cross-translation semantic search with Int8 vector quantisation and low-power mode",
    ],
    stack: [
      "Electron",
      "React",
      "TypeScript",
      "SQLite (FTS5)",
      "FFmpeg",
      "sherpa-onnx",
      "Whisper",
      "ONNX Runtime",
      "Playwright",
      "Vitest",
    ],
    video: null,
    demoImage: versaiFeature,
    images: galleryUrls(versaiGlob),
    links: [],
    challenges: [
      {
        title: "Zero dropped frames during live AI inference",
        problem: "Running neural speech recognition and embedding retrieval inside a desktop presentation app risked stuttering live projector output.",
        cause: "CPU-bound ONNX inference blocked the Electron main process (0.48% dropped frames) and renderer Web Workers (0.46% dropped frames).",
        solution: "Isolated all local AI inference inside a dedicated Electron UtilityProcess communicating over IPC.",
        outcome: "Achieved 0% dropped frames in live presentation benchmarks across multi-display outputs.",
      },
      {
        title: "Dual-pass on-device ASR replacing windowed Moonshine",
        problem: "Earlier sliding-window ASR suffered 1–2 s latency, 2x redundant compute, boundary word cuts, and no hotword biasing for rare Bible books.",
        cause: "Windowed inference lacked frame-synchronous streaming and domain-specific vocabulary biasing.",
        solution: "Built a bundled offline sherpa-onnx dual-pass pipeline pairing streaming Zipformer Int8 + Silero VAD + BPE hotwords with endpoint-triggered Whisper tiny.en Int8 and reference-aware reconciliation.",
        outcome: "Cut first-token latency to ~227 ms (0.133 RTF) within a 168.3 MB offline bundle and bounded 960 KB PCM buffer.",
      },
      {
        title: "Rigorous semantic retrieval evaluation & Int8 vector quantisation",
        problem: "Needed high-accuracy verse retrieval under noisy ASR transcripts while keeping desktop memory footprint small.",
        cause: "Float32 384-dim embeddings over 31,102 verses consumed unnecessary RAM and required systematic benchmarking against real ASR errors.",
        solution: "Built a 740-query evaluation harness (260 human queries + 480 deterministic noisy ASR variants) to benchmark BGE-small-en and MiniLM, and implemented Int8 quantisation.",
        outcome: "Compressed 31,102 embeddings to 11.4 MiB while preserving Float32 Recall@1 parity on MiniLM and reaching 0.925 exact / 0.717 noisy ASR Recall@1 on BGE-small-en.",
      },
    ],
    featured: true,
  },
  {
    title: "Puredent (Marpe Wellness) - Multilingual Web Platform & Custom CMS",
    date: "Feb 2026 - May 2026",
    description:
      "Live commercial web platform and custom headless CMS for a consumer health brand, supporting 9 locales and full non-technical staff publishing.",
    highlights: [
      "Architected and shipped puredent.co in Next.js and React spanning 18 public page templates, 20 custom admin views, and 9 locales.",
      "Built a custom operations portal across 8 content types backed by Supabase/PostgreSQL with Row-Level Security (RLS), OTP admin auth, Zod validation, and on-demand cache revalidation.",
      "Achieved live Google Lighthouse scores of 99 Desktop / 87 Mobile Performance, 100 SEO, and 96 Accessibility (0.5 s FCP, 0.8 s LCP, 0 ms TBT, 0 CLS).",
    ],
    useCase:
      "Enables a commercial health brand to run regional marketing, SEO-driven multilingual publishing, store-location discovery, and future e-commerce without developer intervention.",
    targetUsers: "International consumers, retail partners, and non-technical marketing/operations staff.",
    keyFeatures: [
      "Type-safe message bundles and locale-aware routing across 9 languages",
      "Custom CMS managing articles, authors, FAQs, products/SKUs, store locations, inquiries, media, and site settings",
      "Interactive store-location search/filtering, localised SEO metadata, and sanitised rich-text rendering",
      "Extensible product/SKU relational model engineered for future commerce",
    ],
    stack: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "PostgreSQL",
      "Supabase (RLS)",
      "Zod",
      "Figma",
    ],
    video: null,
    demoImage: puredentFeature,
    images: galleryUrls(puredentGlob),
    links: [{ type: "website", label: "Live Site", href: "https://puredent.co" }],
    challenges: [
      {
        title: "Multilingual architecture across 9 locales",
        problem: "The brand required consistent regional publishing across 9 languages without fragile translation drift or duplicated layouts.",
        cause: "Manual locale handling across 18 templates easily breaks routing, SEO metadata, and fallback behaviour.",
        solution: "Implemented type-safe message bundles with locale-aware Next.js routing and localised metadata generation.",
        outcome: "Enabled non-technical staff to publish across all 9 locales independently with 100 SEO Lighthouse scores.",
      },
      {
        title: "Custom headless CMS security & cache freshness",
        problem: "Staff needed instant content updates across 8 operational types while keeping admin data strictly protected.",
        cause: "Public read access and admin mutations share the same PostgreSQL database and cached Next.js routes.",
        solution: "Enforced Supabase Row-Level Security (RLS), OTP-based admin auth, Zod schema validation on Server Actions/Route Handlers, and on-demand cache revalidation.",
        outcome: "Delivered secure self-serve publishing with immediate live updates and zero manual deployments.",
      },
      {
        title: "Core Web Vitals & Lighthouse optimisation",
        problem: "Rich imagery, localised fonts, and dynamic content risked slow mobile paint times and layout shifts.",
        cause: "Unoptimised media sizing and client-side hydration overhead degrade LCP and TBT.",
        solution: "Optimised server rendering, asset delivery, and responsive layout stability across desktop and mobile viewports.",
        outcome: "Recorded 99 Desktop / 87 Mobile Performance, 0.5 s FCP, 0.8 s LCP, 0 ms TBT, and 0 CLS on live production.",
      },
    ],
    featured: true,
  },
  {
    title: "BLW Ireland - Live Service Platform & Operations Portal",
    date: "Jan 2026 - Sep 2026",
    description:
      "Production church web platform and admin portal powering live Sunday service broadcasts, attendance tracking, CSV reporting, and fellowship operations.",
    highlights: [
      "Built 3 public pages and an admin portal covering 8 operational workflows including YouTube livestream management, attendance analytics, CSV exports, events, fellowships, and media uploads.",
      "Eliminated concurrent attendance write-collision losses during live Sunday traffic spikes using an asynchronous promise-lock queue, atomic JSON writes, and automated backup recovery.",
      "Configured containerised Railway deployments with mounted persistent volumes so 100% of records and uploaded media survive redeployments.",
    ],
    useCase:
      "Centralises live Sunday service participation, event announcements, and fellowship attendance reporting for church members and administrators.",
    targetUsers: "Church visitors, remote service attendees, and church administrative staff.",
    keyFeatures: [
      "Admin portal covering 8 operational workflows with secure HTTPS session-cookie authentication",
      "Dynamic YouTube livestream configuration without custom RTMP server overhead",
      "Viewer registration, historical stream records, and individual/aggregate CSV reporting exports",
      "Promise-lock concurrency queue and atomic file writes with automated backup recovery",
    ],
    stack: ["Node.js", "JavaScript", "Express", "HTML", "CSS", "Railway"],
    video: null,
    demoImage: blwireFeature,
    images: blwireGalleryImages,
    links: [
      { type: "website", label: "Website", href: "https://blwirelandzone.org/" },
      { type: "github", label: "GitHub", href: "https://github.com/aoaye/blw_ireland_website" },
    ],
    challenges: [
      {
        title: "Concurrent write race conditions during live broadcasts",
        problem: "Bursty Sunday broadcast attendance updates risked race conditions and corrupted JSON records.",
        cause: "Simultaneous async file writes from multiple viewer check-ins overlapped on the lightweight file-backed store.",
        solution: "Engineered an asynchronous promise-lock queue paired with atomic write operations and automated backup recovery.",
        outcome: "Eliminated concurrent viewership data loss during active weekly Sunday services.",
      },
      {
        title: "Persistent data loss on container redeployment",
        problem: "Uploaded media and attendance records were wiped whenever a new container deployed.",
        cause: "Railway’s default container filesystem is ephemeral across deployments.",
        solution: "Mounted Railway persistent-volume storage with environment-driven data and upload paths.",
        outcome: "Preserved 100% of application records and uploaded media across continuous redeployments.",
      },
      {
        title: "Secure production session handling behind HTTPS proxy",
        problem: "Admin login sessions failed inconsistently under production HTTPS.",
        cause: "Cookie security flags and reverse-proxy trust headers were misaligned.",
        solution: "Configured express-session with secure cookies, proxy trust, and environment-driven secrets.",
        outcome: "Established reliable, secure admin authentication in weekly production use.",
      },
    ],
    featured: true,
  },
  {
    title: "CarVision - End-to-End & Hierarchical Vehicle Recognition",
    date: "Jan 2025 - Aug 2025",
    description:
      "End-to-end computer vision system for fine-grained vehicle recognition, deployed as a real-time AWS cloud API and scaled to 136k+ hierarchical CompCars images.",
    highlights: [
      "Stage 1: Trained and deployed a ResNet50 vehicle classifier achieving ~92% accuracy across 196 classes (16k+ images), served via FastAPI + Docker on AWS (ECR & App Runner) to Flutter and Streamlit clients.",
      "Stage 2: Scaled training to the full CompCars dataset (136,726 images across 163 makes and 1,716 models) with a hierarchical multi-head ResNet50 architecture (make, model, year).",
      "Engineered automated MATLAB .mat metadata parsing, make-stratified train/val/test splits, validation-driven LR scheduling, early stopping, and periodic checkpointing.",
    ],
    useCase:
      "Enables instant vehicle identification for automotive enthusiasts, insurance verification workflows, and automated marketplace listing validation.",
    targetUsers: "Car enthusiasts, dealerships, automotive marketplaces, and insurance professionals.",
    keyFeatures: [
      "Real-time image upload and top-3 vehicle predictions with confidence scores",
      "Cross-platform Flutter mobile client and Streamlit web interface backed by AWS App Runner",
      "Hierarchical multi-head ResNet50 predicting make, model, and year across 1,716 models",
      "Containerised FastAPI inference pipeline with reproducible preprocessing",
    ],
    stack: [
      "Python",
      "PyTorch",
      "TensorFlow",
      "Keras",
      "ResNet50",
      "OpenCV",
      "FastAPI",
      "Docker",
      "AWS (ECR, App Runner)",
      "Flutter",
      "Streamlit",
    ],
    video: null,
    demoImage: carvisionFeature,
    images: galleryUrls(carvisionGlob),
    links: [
      { type: "streamlit", label: "Streamlit", href: "https://carvision.streamlit.app/" },
      { type: "github", label: "GitHub", href: "https://github.com/aoaye/Capstone_Project_CompSci25" },
    ],
    challenges: [
      {
        title: "MATLAB .mat annotation parsing and label alignment",
        problem: "Dataset labels were stored in nested MATLAB .mat structures and used 1-based class indices.",
        cause: "Raw .mat files lacked direct tabular readability and caused shifted class indices against 0-based deep learning frameworks.",
        solution: "Built automated SciPy parsing scripts, verified structures in Octave, and normalised 0-based class mappings across training and inference.",
        outcome: "Created a reliable, leak-free image-to-label pipeline powering ~92% classification accuracy.",
      },
      {
        title: "Scaling to 136,726 hierarchical CompCars images",
        problem: "Fine-grained classification across 1,716 models suffered severe class imbalance and visual similarity.",
        cause: "Flat single-head classification failed to leverage make/model/year hierarchy and risked uneven splits.",
        solution: "Architected a multi-head ResNet50 (make/model/year) with make-stratified splits, augmentation, LR scheduling, early stopping, and checkpointing.",
        outcome: "Successfully scaled the training pipeline across 163 makes and 1,716 models.",
      },
      {
        title: "Production cloud deployment with Docker and AWS",
        problem: "Academic CV models rarely prove real-time multi-client cloud inference.",
        cause: "Packaging model weights, OpenCV dependencies, and HTTP serving cleanly for both web and mobile clients requires careful containerisation.",
        solution: "Containerised the FastAPI inference service in Docker and deployed via AWS ECR and AWS App Runner.",
        outcome: "Delivered a live hosted inference backend serving both Flutter mobile and Streamlit web clients.",
      },
    ],
    featured: true,
  },
  {
    title: "Premier League Match Outcome Predictor",
    date: "Jul 2025 - Sep 2025",
    description:
      "Leak-free end-to-end tabular machine learning pipeline predicting 3-class football match outcomes across 33 years of Premier League data (12,160 matches).",
    highlights: [
      "Compiled and cleaned 12,160 historical Premier League matches (1993–2025) with strict time-aware validation splits to prevent temporal data leakage.",
      "Benchmarked Logistic Regression, Random Forest, Gradient Boosting, and SVC on a strictly held-out 969-match test set.",
      "Achieved 62.64% 3-class accuracy (Gradient Boosting) and 0.580 macro F1-score (Logistic Regression), surfaced via an interactive Streamlit analytics dashboard.",
    ],
    useCase:
      "Delivers data-driven pre-match outcome probabilities and model comparisons for sports analysts and football enthusiasts.",
    targetUsers: "Sports analysts, football enthusiasts, and data-driven match insight users.",
    keyFeatures: [
      "3-class match outcome prediction (Home Win, Draw, Away Win) over 33 seasons",
      "Strict chronological train/validation/test splitting with zero future leakage",
      "Reproducible scikit-learn pipeline with KNN imputation, feature scaling, and categorical encoding",
      "Interactive Streamlit dashboard visualising fixture predictions and classifier comparisons",
    ],
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "KNN Imputation", "Streamlit"],
    video: null,
    demoImage: null,
    images: [],
    // Add Streamlit URL here once confirmed
    links: [],
    challenges: [
      {
        title: "Preventing temporal data leakage across 33 seasons",
        problem: "Standard random train/test splits leak future team strength and seasonal trends into historical training folds.",
        cause: "Sports outcomes are non-stationary time series where tactics, squads, and league dynamics evolve each season.",
        solution: "Enforced strict season-based chronological splits with a held-out 969-match test set and pipeline-scoped KNN imputation.",
        outcome: "Produced realistic, trustworthy out-of-sample evaluation metrics across all four classifier families.",
      },
      {
        title: "Draw class imbalance vs headline accuracy",
        problem: "Flexible tree models optimised overall accuracy by under-predicting draws.",
        cause: "Draws are less frequent and represent ambiguous, tightly contested match states.",
        solution: "Evaluated models jointly on 3-class accuracy and macro F1-score alongside probability calibration.",
        outcome: "Exposed the trade-off clearly: Gradient Boosting led accuracy (62.64%) while Logistic Regression led balanced macro F1 (0.580).",
      },
    ],
    featured: true,
  },
  {
    title: "JobFind - Full-Stack Recruitment Platform",
    date: "Apr 2024",
    description:
      "Dual-sided recruitment platform with normalised relational database architecture, role-based dashboards, and SQL-driven salary insights.",
    highlights: [
      "Designed a normalised multi-table MariaDB schema connecting recruiters, candidates, job roles, applications, and saved listings via strict primary/foreign key constraints.",
      "Built session-based authentication with role-based routing separating recruiter portals from job-seeker dashboards.",
      "Engineered SQL aggregation queries powering a Glassdoor-inspired salary insights feature.",
    ],
    useCase:
      "Centralises job posting, applicant tracking, role discovery, and transparent salary benchmarking in one web application.",
    targetUsers: "Job seekers and recruiters/employers.",
    keyFeatures: [
      "Recruiter portal for posting listings and reviewing applicants",
      "Job-seeker dashboard with saved listings and persistent application tracking",
      "SQL-aggregated salary insights across job roles",
      "Shared login with role-aware session authentication and routing",
    ],
    stack: ["PHP", "MariaDB", "SQL", "HTML", "CSS", "JavaScript"],
    video: null,
    demoImage: jobfindFeature,
    images: jobfindGalleryImages,
    links: [
      { type: "website", label: "Live Site", href: "https://jobfind.infinityfreeapp.com/" },
      { type: "github", label: "GitHub", href: "https://github.com/aoaye/jobfind" },
    ],
    challenges: [
      {
        title: "Normalised relational schema & referential integrity",
        problem: "Dual-sided recruitment data required strict consistency across users, listings, applications, and saved roles.",
        cause: "Denormalised tables risk orphaned applications and inconsistent recruiter/candidate relationships.",
        solution: "Architected a normalised multi-table MariaDB schema enforced with primary and foreign keys.",
        outcome: "Maintained clean relational integrity across all recruiter and candidate workflows.",
      },
      {
        title: "Role-based authentication and SQL salary analytics",
        problem: "Recruiters and candidates needed separate dashboards plus meaningful compensation context.",
        cause: "Single-portal flows lacked role isolation and salary transparency.",
        solution: "Built session-based RBAC routing and SQL aggregation queries computing dynamic role salary insights.",
        outcome: "Delivered seamless role-specific navigation and automated salary benchmarking.",
      },
    ],
    featured: false,
  },
  {
    title: "DBS Credit Union - Desktop Banking Application",
    date: "Apr 2023",
    description:
      "Layered C# WPF desktop banking application for member account management, validated financial transactions, and auditable transfer history.",
    highlights: [
      "Implemented a strict three-layer architecture separating Presentation (WPF), Business Logic, and Data Access (ADO.NET).",
      "Secured all financial operations through parameterised SQL Server stored procedures and defensive input validation.",
      "Built account creation, deposits, withdrawals, internal transfers, and persistent transaction audit tracking.",
    ],
    useCase:
      "Simulates front-desk credit union operations with strict separation of concerns, financial rule enforcement, and transaction traceability.",
    targetUsers: "Credit union staff and enterprise OOP/database workflows.",
    keyFeatures: [
      "Staff authentication with restricted UI access",
      "Member account creation, deposits, withdrawals, and internal transfers",
      "Business-layer validation for account types, overdraft limits, and regex-checked numeric fields",
      "Persistent transfer audit history per account via SQL Server stored procedures",
    ],
    stack: ["C#", ".NET (WPF, ASP.NET)", "ADO.NET", "SQL Server", "Stored Procedures"],
    video: null,
    demoImage: null,
    images: [],
    links: [
      {
        type: "github",
        label: "GitHub",
        href: "https://github.com/aoaye/dbs_creditunion",
      },
    ],
    challenges: [
      {
        title: "Three-layer separation & stored-procedure security",
        problem: "Financial desktop workflows must prevent UI code from directly manipulating raw database records.",
        cause: "Tightly coupled UI and SQL logic compromises security, validation, and maintainability.",
        solution: "Separated Presentation (WPF), Business Logic (validation & financial rules), and Data Access (ADO.NET calling parameterised SQL Server stored procedures).",
        outcome: "Delivered a maintainable, auditable banking system with consistent balance updates.",
      },
    ],
    featured: false,
  },
]

export const designWork = [
  {
    title: "Puredent - E-commerce and Brand Experience Design",
    date: "Feb 2026",
    description:
      "End-to-end UI/UX and design system for a fluoride-alternative consumer health brand, designed in Figma and shipped into live production at puredent.co.",
    mainImage: puredentFeature,
    links: [
      {
        type: "website",
        label: "Live Site",
        href: "https://puredent.co",
      },
      {
        type: "website",
        label: "Figma File",
        href: "https://www.figma.com/design/IwYH6bWQBCN6qmBO8Vff5z/Puredent?node-id=0-1&t=cJkIxkmIrdoMeTxZ-1",
      },
      {
        type: "website",
        label: "Prototype",
        href: "https://www.figma.com/proto/IwYH6bWQBCN6qmBO8Vff5z/Puredent?node-id=1-2&p=f&viewport=372%2C272%2C0.07&t=bBASKax2QZ2AaC3A-1&scaling=min-zoom&content-scaling=fixed&starting-point-node-id=1%3A2&page-id=0%3A1",
      },
    ],
    details: {
      overview:
        "Designed a clean, conversion-focused interface balancing product discovery, educational content, and campaign storytelling—later engineered into the live 9-locale Next.js production platform.",
      focusAreas: [
        "Product discovery and clear CTA hierarchy for commercial conversion",
        "Educational content integration to build consumer trust",
        "Campaign visibility for charity initiatives",
        "Mobile-first responsive layouts across 18 public templates and 20 admin views",
      ],
      designSystem: [
        "Reusable component library for multi-locale consistency and scalability",
        "Brand-aligned typography and colour tokens",
        "Figma Auto Layout for responsive composition",
        "Interactive prototype transitions and linked flows",
      ],
      tools: ["Figma"],
      status: "Design completed and shipped into live production at puredent.co.",
    },
    images: galleryUrls(puredentGlob),
  },
]
