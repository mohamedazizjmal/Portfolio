// ─────────────────────────────────────────────────────────────
//  profile.js — the single source of truth for the whole site.
//  The page renders from it AND the AI assistant answers from it,
//  so anything you add here is automatically known by the chatbot.
//  Fields marked TODO are placeholders: replace them before deploying.
// ─────────────────────────────────────────────────────────────

export const PROFILE = {
  name: "Mohamed Aziz Jmal",
  shortName: "Mohamed",
  displayName: "Aziz", // used in the logo and the assistant's name
  title: "Data science & AI engineering student",
  location: "Ariana, Tunisia",
  pitch:
    "I build data pipelines, predictive models and retrieval-augmented AI systems — and I care about the part most projects skip: making them reliable, explainable and actually used.",
  heroSub:
    "Engineering student in statistics & AI at ESSAI Tunis. I fine-tune LLMs, build RAG systems, train ML models and automate data pipelines.",
  stats: [
    { value: "{projects}", label: "Projects built" },
    { value: "4h/day", label: "Of reporting automated" },
    { value: "0.97", label: "F1 of my fine-tuned LLM" },
  ],
  status:
    "Available now for an internship in data exploration, data cleaning, analysis or applied AI.",

  contact: {
    email: "mohamed.aziz.jmal@essai.ucar.tn",
    phone: "", // optional, e.g. "+216 00 000 000"
    linkedin: "https://www.linkedin.com/in/mohamed-aziz-jmal-7543b0243",
    github: "https://github.com/mohamedazizjmal",
    cv: "cv.pdf", // put your CV in the project folder with this exact name
  },

  education: [
    {
      school: "ESSAI — École Supérieure de la Statistique et de l'Analyse de l'Information",
      place: "Tunis, Tunisia",
      degree: "Engineering degree in statistics and information analysis",
      period: "2025 – present",
      detail: "Currently in 2nd year of the engineering cycle.",
    },
    {
      school: "Faculté des Sciences de Sfax",
      place: "Sfax, Tunisia",
      degree: "Preparatory classes, Mathematics–Physics",
      period: "2023 – 2025",
      detail: "",
    },
    {
      school: "Lycée Khaireddine",
      place: "Tunisia",
      degree: "Baccalaureate in Mathematics",
      period: "2023",
      detail: "",
    },
  ],

  certifications: [
    "Supervised Machine Learning — DeepLearning.AI",
    "Data Analytics with Generative AI — Simplilearn",
  ],

  languages: ["Arabic — native", "French — fluent", "English — fluent"],

  experience: [
    {
      role: "Data & BI intern",
      org: "IMEX Tunisie",
      period: "Jun – Jul 2026",
      summary:
        "Worked on mobile-money transaction data (Comviva platform) and turned a manual reporting routine into an automated, monitored pipeline.",
      points: [
        "Automated a daily Python ETL pipeline (ingestion, transformation, archiving, logging) scheduled with Task Scheduler, with automatic Power BI refresh and a daily e-mail summary. It replaced about 4 hours of manual reporting per day and ran in production for a month without incident.",
        "Designed a multi-page Power BI dashboard on a star schema covering 1,784 transactions and 84 actors: transaction overview, service performance, actor analysis and transaction flows.",
        "Built an inactivity-scoring model (RFM features + Random Forest) validated with a strict temporal split to prevent data leakage — ROC-AUC 0.80.",
        "Proposed the architecture of Maktaba, an AI-first reading platform, to his manager.",
      ],
    },
    {
      role: "Project manager",
      org: "ESSAI Machine Learning Club",
      period: "2026 – present",
      summary:
        "Leads a team writing a three-part ML course for new students (preprocessing, processing, postprocessing) and runs an introductory deep-learning workshop.",
      points: [
        "Wrote the postprocessing course: probability calibration, threshold and decision optimisation, interpretability (SHAP, LIME, feature importance).",
        "Designed a 2-hour deep-learning workshop built around one running example.",
      ],
    },
    {
      role: "Organising team member",
      org: "ASIA — Association de la Statistique et de l'Intelligence Artificielle",
      period: "2026",
      summary:
        "Helped organise the National Forum of Statistics and AI (ESSAI × ASIA, 25 November 2026, Palais des Congrès de Tunis), in charge of finding company partners and sponsors.",
      points: [],
    },
  ],

  projects: [
    {
      tag: "AI & LLMs",
      name: "Invoice extraction agent (French / Arabic)",
      year: "2026",
      kind: "LLM fine-tuning & document AI",
      summary:
        "Reads scanned French, Arabic and mixed Tunisian invoices and returns structured JSON (invoice number, dates, vendor, tax ID, amounts, VAT), with a rule-based layer that flags doubtful extractions for human review.",
      result:
        "On real OCR text, field-level F1 rose from 0.68 (zero-shot Qwen3-8B) to 0.97 after QLoRA fine-tuning on OCR output, and held 0.89 on out-of-distribution invoices.",
      details: [
        "Synthetic data generator for FR/AR/mixed invoices with labels, rendered to images; 419 training, 89 validation, 92 test and 40 out-of-distribution invoices.",
        "OCR pipeline with Tesseract (French + Arabic): deskewing, denoising, binarisation, bidi-control cleanup, and CER/WER scoring.",
        "Evaluation harness with per-field precision/recall/F1 and bootstrap confidence intervals, comparing zero-shot vs fine-tuned and clean text vs real OCR.",
        "Key finding: a model fine-tuned on clean text only reached 0.79 F1 on real OCR; retraining on OCR output closed the gap to 0.97.",
        "QLoRA fine-tuning of Qwen3-8B (4-bit) with Unsloth on Colab.",
        "Deterministic validation layer: format checks on fragile codes (invoice number, tax ID) and arithmetic consistency checks on amounts, so every flag is explainable to a non-technical reviewer.",
      ],
      stack: ["Python", "Qwen3-8B", "QLoRA", "Unsloth", "Tesseract OCR", "OpenCV", "Evaluation"],
      link: "",
      code: "https://github.com/mohamedazizjmal/invoice-agent",
    },
    {
      tag: "AI & LLMs",
      name: "Maktaba",
      year: "2026",
      kind: "Full-stack AI product",
      summary:
        "A social reading platform augmented by AI — web, mobile and API, backed by 20M+ books from Open Library.",
      result: "Deployed with a live demo for $0/month of infrastructure.",
      details: [
        "FastAPI backend with 10 REST modules (library, reviews, social network, book clubs, challenges, notifications) and JWT auth, on PostgreSQL.",
        "Next.js 14 web app and React Native / Expo mobile app.",
        "Hybrid recommender: sentence-transformer embeddings (384-d, cosine similarity weighted by rating and recency) combined with Jaccard collaborative filtering.",
        "RAG chatbot grounded on book metadata through the Groq API, with a spoiler-free mode enforced by the system prompt.",
        "Social layer: follow system, activity feed, book clubs with group chat, yearly reading challenges with a leaderboard.",
        "Hosted entirely on free tiers: Vercel (web), Render (API), Supabase (PostgreSQL), Groq (LLM).",
      ],
      stack: ["FastAPI", "Next.js", "TypeScript", "React Native", "PostgreSQL", "Supabase", "sentence-transformers", "Groq", "RAG"],
      link: "https://maktaba-phi.vercel.app",
      code: "https://github.com/mohamedazizjmal/maktaba",
      api: "https://maktaba-1-28ph.onrender.com/docs",
    },
    {
      tag: "AI & LLMs",
      name: "Local RAG on the history of space exploration",
      year: "2026",
      kind: "Retrieval-augmented generation",
      summary:
        "A question-answering system built from scratch that implements 15 RAG techniques end to end over a 7-document, ~10,000-word corpus — fully local, no paid API, runs on 8 GB of RAM.",
      result: "Recall@5 of 100% on a 20-question test suite; faithfulness raised from 80% to 95% by redesigning the grounding prompt.",
      details: [
        "Heading-based chunking with sentence overlap, plus contextual retrieval (an LLM-written context sentence prepended to each chunk before embedding).",
        "Hybrid search: BM25 and vector search (ChromaDB, nomic-embed-text) fused with Reciprocal Rank Fusion, optional era metadata filter.",
        "Query rewriting, optional HyDE, cross-encoder reranking (20 candidates down to 5) and small-to-big expansion.",
        "Grounded generation with Llama 3 via Ollama: every sentence cited, and a validator checks that cited passages were actually retrieved.",
        "Evaluation script measuring Recall@5 and LLM-as-judge faithfulness; Gradio interface showing which sources were cited.",
      ],
      stack: ["Ollama", "Llama 3", "ChromaDB", "BM25", "Cross-encoder", "Gradio", "Python"],
      link: "",
      code: "https://github.com/mohamedazizjmal/space-exploration-rag",
    },
    {
      tag: "Machine learning",
      name: "Telecom customer churn prediction",
      year: "2026",
      kind: "Machine learning & business value",
      summary:
        "End-to-end churn modelling on 100,000 telecom customers, from a leakage-free preprocessing pipeline to a Dash dashboard that translates model scores into retention budget decisions.",
      result:
        "Targeting the top 20% riskiest customers catches 2,969 churners and doubles retention profit versus random targeting ($236k vs $118k in the simulated campaign).",
      details: [
        "Three-phase pipeline: EDA and cleaning, preprocessing, modelling.",
        "Leakage fixes made explicit: CatBoost encoding instead of target encoding, missingness handling after the split, decision threshold chosen on out-of-fold predictions, correlated features removed on training data only.",
        "Compared 7 models (logistic regression, random forest, XGBoost, LightGBM, CatBoost, Optuna-tuned LightGBM, stacking ensemble) with stratified 5-fold CV; best test ROC-AUC 0.70.",
        "Business analysis: profit and lift curves by share of customers contacted (1.6× lift at the top 10%).",
        "Five-tab Dash dashboard (overview, data explorer, model results, business value, SHAP explainability), deployable with Gunicorn.",
      ],
      stack: ["Python", "LightGBM", "XGBoost", "CatBoost", "Optuna", "SHAP", "Dash"],
      link: "",
      code: "https://github.com/mohamedazizjmal/Churn_Dashboard",
    },
    {
      tag: "Machine learning",
      name: "TradeNova — stock market analysis and forecasting",
      year: "2026",
      kind: "Time series & ML product",
      summary:
        "A Streamlit app that pulls live market data from Yahoo Finance, explores trends and volatility, and compares three forecasting models for next-trading-day prices.",
      result: "Shipped like a product: automated tests, GitHub Actions CI, a methodology document and a model card stating limitations.",
      details: [
        "Three model families compared on out-of-sample data: linear regression baseline, XGBoost on engineered features (lags, returns, moving averages, momentum) and an LSTM on rolling sequences.",
        "Evaluation with MAE, RMSE, MAPE and R²; the app can automatically pick the best model by MAE or MAPE.",
        "Leakage care: scalers fitted on the training period only.",
        "Interactive EDA (trend, volatility, returns), next-day forecast cards and live market snapshots, with cached data fetching.",
        "pytest test suite run on every push via GitHub Actions; model card documents assumptions and that it is not financial advice.",
      ],
      stack: ["Python", "Streamlit", "Plotly", "yfinance", "XGBoost", "TensorFlow / Keras", "pytest", "GitHub Actions"],
      link: "",
      code: "https://github.com/mohamedazizjmal/TradeNova",
    },
    {
      tag: "Data engineering",
      name: "PriceTrace — e-commerce price tracker",
      year: "2026",
      kind: "Data engineering & monitoring",
      summary:
        "A scheduled pipeline that scrapes real product prices from online stores, keeps their full history in a database, and serves trends, anomalies and pipeline health in a Streamlit dashboard.",
      result: "Built with production habits: 96 automated tests, three GitHub Actions workflows, and quality gates on success rate and data freshness.",
      details: [
        "Config-driven scraping of WooCommerce stores with retries, fallback CSS selectors and locale-aware price parsing.",
        "SQLite time-series storage with three tables: price history, structured audit events and per-run pipeline metrics.",
        "Dashboard: price trends, daily min/max/average, 7-day change and volatility, z-score anomaly detection, scraper warnings and errors.",
        "Reliability and freshness gates (e.g. minimum success rate, maximum data age) that fail the run when data quality drops.",
        "Operations scripts for scheduling, backup and restore, data retention cleanup and automated weekly reports.",
        "Responsible scraping: public pages only, polite request rates, respect for robots.txt.",
      ],
      stack: ["Python", "requests", "BeautifulSoup", "pandas", "SQLite", "Streamlit", "Plotly", "pytest", "GitHub Actions"],
      link: "",
      code: "https://github.com/mohamedazizjmal/PriceTrace",
    },
    {
      tag: "Statistics",
      name: "Tunisian online consumer behaviour",
      year: "2026",
      kind: "Statistical analysis (academic)",
      summary:
        "Team study of Tunisian e-commerce consumers using multivariate statistics, written in R Markdown.",
      result: "Consumer segments identified by combining factor analysis and clustering.",
      details: [
        "PCA on two blocks of variables, MCA on categorical and binary variables.",
        "Hierarchical clustering (CAH) and K-Means to segment respondents.",
      ],
      stack: ["R", "R Markdown", "PCA", "MCA", "Clustering"],
      link: "",
    },
  ],

  skills: [
    { group: "Languages", items: ["Python", "R", "SQL"] },
    {
      group: "Machine learning",
      items: ["scikit-learn", "TensorFlow / Keras (LSTM)", "LightGBM", "XGBoost", "CatBoost", "Optuna", "SHAP", "Random Forest", "Stacking"],
    },
    {
      group: "LLMs & RAG",
      items: ["Fine-tuning (QLoRA, Unsloth)", "Retrieval-augmented generation", "Ollama", "ChromaDB", "Groq API", "sentence-transformers", "Hybrid search (BM25 + vectors)", "Reranking"],
    },
    { group: "Document AI", items: ["Tesseract OCR", "Image preprocessing (OpenCV)", "Structured extraction to JSON"] },
    { group: "Statistics", items: ["PCA", "MCA", "Clustering", "Hypothesis testing", "Data cleaning & EDA"] },
    { group: "BI & data engineering", items: ["Web scraping (requests, BeautifulSoup)", "SQLite", "Data quality checks", "Power BI", "Star schema modelling", "ETL automation", "Dash", "Gradio"] },
    { group: "Web & deployment", items: ["Streamlit", "Testing (pytest)", "CI with GitHub Actions", "FastAPI", "Next.js", "React Native", "PostgreSQL", "JWT auth"] },
  ],

  // Facts the page doesn't display but the assistant can use.
  // Add anything a recruiter might ask: languages, availability, interests…
  extraFacts: [
    "Availability: available now for an internship, with a flexible start date.",
    "Also a member of IEEE FSS and JCI Ariana.",
    "Other languages and tools: C, SAS, TypeScript, Tailwind CSS, Zustand, SQLAlchemy, Power Query and DAX, Matplotlib, Jupyter, Linux, Vercel, Render, Supabase.",
    "Mohamed describes himself as a future AI engineer; his recurring focus is preventing data leakage, explaining models (SHAP) and shipping systems at zero cost with free-tier tools.",
    "This portfolio's own assistant is built by Mohamed: a serverless function on Vercel calls an open-weight LLM through the Groq API, grounded only on this profile.",
  ],
};
