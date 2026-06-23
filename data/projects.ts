export type ProjectLink = {
  label: string;
  url: string;
  /** primary = filled style; secondary = outlined */
  primary?: boolean;
};

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  period: string;
  /** 1-2 sentence headline shown on the card */
  summary: string;
  /** Longer multi-paragraph description shown when the card is expanded */
  description: string[];
  /** Bullet metrics / highlights shown under the summary */
  highlights?: string[];
  stack: string[];
  links: ProjectLink[];
  status: "live" | "open-source" | "demo-only" | "private";
};

export const projects: Project[] = [
  {
    slug: "boardgames-rag",
    title: "Boardgames RAG — Agentic Q&A over Rulebooks",
    tagline: "Hybrid retrieval + LangGraph agent loop over 10 board game rulebooks",
    period: "May 2026",
    status: "live",
    summary:
      "Ask a natural-language rules question about Catan, Magic: The Gathering or eight other games and get a grounded, cited answer with the agent's reasoning streamed live. Hybrid BM25 + dense retrieval, cross-encoder reranking, and a LangGraph plan → retrieve → critique → generate loop. Deployed on HuggingFace Spaces.",
    highlights: [
      "10 rulebooks → 1,014 indexed chunks · 241 tests passing · 100% test-set coverage",
      "Measured reranker ablation: +0.10 faithfulness, +0.09 context recall — earns its cost",
      "Agent matches linear pipeline on output quality after killing a web-fallback that regressed faithfulness by −0.16",
    ],
    description: [
      "An agentic Retrieval-Augmented Generation system over ten board game rulebooks — Catan, Ticket to Ride, Carcassonne, Azul, 7 Wonders, Wingspan, Scythe, Terraforming Mars, Brass: Birmingham, plus the Magic: The Gathering Comprehensive Rules. Ingest parses PDFs and plain-text rules with heading-aware chunking, embeds with BAAI/bge-small-en-v1.5, and stores them in Qdrant alongside a parallel BM25 index. Retrieval is hybrid — lexical + semantic candidates fused via Reciprocal Rank Fusion, with a cross-encoder reranker (bge-reranker-base) on top.",
      "The agentic path is a LangGraph state machine: plan, retrieve, critique, then either generate a grounded answer or loop with a reformulated query when the critic flags insufficient context (bounded by a max-attempts cap). The linear baseline shares retrieval and generation primitives. A FastAPI service streams agent events over SSE; the web UI runs a side-by-side linear-vs-agent comparison and a Chart.js dashboard of the eval experiments.",
      "Three measured Ragas ablations — judged by gemini-2.5-flash on a 30-question test set with full coverage — drove the design. The reranker improves every metric. The agent matches linear on output quality once a wayward DuckDuckGo web-fallback (which fed off-domain snippets to the generator and tanked faithfulness by −0.16) was disabled. Judge quality materially shapes the conclusion, so the harness keeps the judge configurable. Develops fully local on Ollama for $0; the deployed Space flips to Groq's free llama-3.3-70b-versatile because HuggingFace's free CPU tier can't run Ollama at usable speed.",
    ],
    stack: [
      "Python 3.12",
      "uv",
      "Qdrant",
      "LangGraph",
      "Ragas",
      "BAAI/bge-small-en-v1.5",
      "bge-reranker-base",
      "BM25",
      "Reciprocal Rank Fusion",
      "Ollama",
      "Groq (llama-3.3-70b)",
      "FastAPI",
      "SSE",
      "Chart.js",
      "Docker",
      "HuggingFace Spaces",
    ],
    links: [
      { label: "Live demo", url: "https://huggingface.co/spaces/Malvenoak/boardgames-rag", primary: true },
      { label: "GitHub", url: "https://github.com/Kaushik1128/boardgames-rag" },
    ],
  },

  {
    slug: "mlops-pipeline",
    title: "Self-Healing MLOps Pipeline — Credit Card Fraud Detection",
    tagline: "An end-to-end MLOps stack that retrains itself when it detects drift",
    period: "2026",
    status: "open-source",
    summary:
      "A production-grade MLOps system that trains a fraud-detection model, serves it as a REST API, monitors live traffic for data drift, and automatically retrains and redeploys itself when the data changes. Seven containerized services come up with one `docker compose up`, observable on provisioned Grafana and MLflow dashboards.",
    highlights: [
      "XGBoost PR-AUC 0.875 on a 0.17%-fraud dataset — beats logistic regression (0.708) and random forest (0.811)",
      "Drift-triggered auto-retraining (Prefect) with a governance gate that promotes a new model only if it beats the incumbent",
      "Importance-weighted drift detection (Evidently) — fires on features the model actually relies on, not on noise",
      "Every experiment tagged with its git SHA + data hash · MLflow registry with alias-based promotion (@staging)",
      "Live observability: Prometheus metrics + provisioned Grafana dashboards · green CI on GitHub Actions",
    ],
    description: [
      "Most ML projects stop at training a model in a notebook. This one is the rest of it: a 7-service containerized pipeline that trains a credit-card fraud detector (XGBoost, PR-AUC 0.875 on a 0.17%-fraud dataset), serves it via a BentoML REST API, monitors live traffic for data drift, and triggers an orchestrated retraining flow when drift fires — promoting the new model only if it beats the incumbent, then refreshing the serving layer. The whole stack comes up with one `docker compose up`.",
      "Prefect orchestrates the self-healing loop: a scheduled drift check (Evidently, importance-weighted so it fires on features the model actually relies on) decides whether to retrain; MLflow tracks every experiment with its git SHA and data hash for full reproducibility; an alias-based registry promotes the candidate to `@staging` only if it beats the incumbent on the held-out metric. Prometheus scrapes service-level and model-level metrics; Grafana renders provisioned dashboards. PostgreSQL backs MLflow, MinIO backs DVC-tracked data and artifacts, and a pytest suite gated by GitHub Actions keeps the codebase honest.",
      "PR-AUC was chosen over accuracy or ROC-AUC because at 0.17% fraud, accuracy is meaningless and ROC-AUC over-rewards true-negative dominance. XGBoost (0.875) beat both a logistic-regression baseline (0.708) and a random forest (0.811). But the headline isn't the model — it's the system around it that keeps the model honest in production: drift detection, governance gates, observability, and CI. The hard 90% of real ML work.",
    ],
    stack: [
      "Python",
      "Docker Compose",
      "MLflow",
      "DVC",
      "scikit-learn",
      "XGBoost",
      "BentoML",
      "Evidently AI",
      "Prefect",
      "Prometheus",
      "Grafana",
      "MinIO (S3)",
      "PostgreSQL",
      "GitHub Actions",
      "pytest",
    ],
    links: [
      { label: "GitHub", url: "https://github.com/Kaushik1128/mlops-pipeline", primary: true },
    ],
  },

  {
    slug: "galaxy-classifier",
    title: "Galaxy Classifier",
    tagline: "Morphological classification of galaxies from a single image",
    period: "2025",
    status: "live",
    summary:
      "Fine-tuned EfficientNet-B0 trained on Galaxy Zoo 2 classifies galaxies into five morphology classes. ONNX-exported model served by FastAPI behind a Next.js + Three.js frontend with a live gallery and upload-your-own classifier.",
    highlights: [
      "78.9% held-out test accuracy across five classes",
      "Per-class: edge-on 93.4% · merger 85.6% · elliptical 82.6% · barred 69.4% · spiral 64.4%",
      "Every gallery card classified live on page load — predictions are real, not pre-baked",
    ],
    description: [
      "An end-to-end deep-learning project that classifies a galaxy's morphology from a single image. A fine-tuned EfficientNet-B0 trained on the Galaxy Zoo 2 dataset is exported to ONNX and served behind a FastAPI inference endpoint. The frontend is a Next.js + Three.js site with a starfield landing page, a curated live gallery where every card is classified on page load with confidence scores, and an upload zone that returns a full probability breakdown across all five classes.",
      "The five classes — elliptical, spiral, barred spiral, edge-on disk, merger — are a clean reduction of Galaxy Zoo 2's multi-question morphology codes. The class-mapping logic is intentionally explicit so it can be audited. The spiral ↔ barred-spiral split is the genuinely hard one because bars can be subtle even for human classifiers, and the per-class accuracy reflects that honestly rather than averaging it away.",
      "The training pipeline produces both a PyTorch checkpoint and an ONNX export. The API loads only the ONNX file with a preprocessing chain that exactly matches what the model saw during training, so live inference accuracy reproduces validation results. Hosted on Render (free tier) for the API and Vercel for the frontend.",
    ],
    stack: ["PyTorch", "EfficientNet-B0", "ONNX", "FastAPI", "Next.js", "TypeScript", "Three.js", "Tailwind CSS", "Render", "Vercel"],
    links: [
      { label: "Live demo", url: "https://galaxy-classification.vercel.app", primary: true },
      { label: "GitHub", url: "https://github.com/Kaushik1128/galaxy-classification" },
    ],
  },

  {
    slug: "credit-card-fraud-detection",
    title: "Credit Card Fraud Detection",
    tagline: "End-to-end fraud detection — model, API and live web demo",
    period: "2025 – 2026",
    status: "live",
    summary:
      "A tabular fraud-detection ML system trained on highly imbalanced transaction data, exposed through a FastAPI inference endpoint, and wrapped in a Next.js frontend deployed publicly. The full stack — model, API, web — is live and inspectable.",
    description: [
      "A learning-focused, portfolio-quality project that takes a fraud-detection model all the way from notebook to a public web demo. The dataset is highly imbalanced (fraud is the tiny minority), so the modelling work centers on the right metric choices — precision/recall trade-offs, threshold selection — rather than headline accuracy.",
      "The model is served by a FastAPI service with a hardened CORS policy (exact-origin allowlist with regex for Vercel preview deploys, verified against a battery of allow/block test origins). The frontend is a Next.js + Tailwind site that calls the API live. The API is deployed to Render, the frontend to Vercel, with auto-deploys wired from GitHub.",
      "Built end-to-end with explicit emphasis on the why at each step — why this metric, why this threshold, why this CORS policy — rather than just shipping the happy path.",
    ],
    stack: ["Python", "scikit-learn", "FastAPI", "pytest", "Next.js", "Tailwind CSS", "Render", "Vercel", "GitHub Actions"],
    links: [
      { label: "GitHub", url: "https://github.com/Kaushik1128/credit_card_fraud_detection_ml", primary: true },
    ],
  },

  {
    slug: "netv01ce",
    title: "NetV01ce — Natural-conversation NPCs",
    tagline: "LLM-driven voice conversation pipeline for Unreal Engine 5",
    period: "May 2025 – Present",
    status: "demo-only",
    summary:
      "A proof-of-concept system for Unreal Engine 5 that replaces scripted NPC dialogue with real-time, voice-driven conversations: speech → Whisper STT → locally-hosted LLM (Ollama) → Google TTS → MetaHuman avatar.",
    description: [
      "My MSc Game Development final project at Kingston University. Modern open-world games still ship with branching dialogue trees: NPCs say one of a small set of pre-scripted lines and immersion breaks the moment a player tries to step off the script. NetV01ce is a proof-of-concept that replaces that pattern with a real-time pipeline — the player speaks, the NPC listens, thinks and speaks back in character.",
      "Voice input is captured in Unreal Engine 5 and transcribed by Whisper. The transcript is routed through a Python REST bridge to a locally hosted LLM running on Ollama, which generates a reply conditioned on a configurable personality preset. The reply is sent to Google TTS, and the audio is played back through a MetaHuman character in-engine, so the NPC speaks with facial animation and lip sync rather than text on a screen.",
      "Running the LLM locally on Ollama (rather than a hosted API) removed per-token costs, eliminated network latency and avoided sending player voice data to a third party — directly addressing the privacy concerns flagged in the project proposal. Next step is to package the pipeline as a reusable Unreal Engine plugin.",
    ],
    stack: ["Unreal Engine 5", "MetaHuman", "C++", "Python", "Ollama (local LLM)", "Whisper STT", "Google TTS", "REST"],
    links: [
      { label: "Watch the demo on YouTube", url: "https://www.youtube.com/watch?v=oEPisg37tj8", primary: true },
    ],
  },

  {
    slug: "starbucks-stock-prediction",
    title: "Starbucks Stock Prediction",
    tagline: "Four deep-learning architectures, one reproducible comparison",
    period: "Feb – Apr 2025",
    status: "open-source",
    summary:
      "A reproducible four-model deep-learning comparison (FNN, LSTM, Attention-GRU, Hybrid CNN-BiLSTM-Attention) for next-day stock price forecasting, with bit-for-bit identical results across runs. The simplest model finished at the top of the pack.",
    highlights: [
      "Feed-Forward NN: MAE 1.42 · R² 0.948 — first on R² across all four models",
      "Bit-for-bit reproducibility (seeded, single-threaded, oneDNN off, per-model subprocess)",
      "One command — python src/compare_models.py — regenerates the entire comparison table",
    ],
    description: [
      "Kingston University Machine Learning coursework (Group 29). The group compared four deep-learning architectures — Feed-Forward NN, LSTM, Attention-GRU and a Hybrid CNN-BiLSTM-Attention model — for forecasting Starbucks' opening share price. I designed, built, hyperparameter-tuned and evaluated the FNN. Each model lives as its own clean module under src/ sharing a common data / seeding / metrics harness; compare_models.py runs them in isolated subprocesses for fully reproducible results.",
      "The interesting result isn't really which model won — it's that four architectures of wildly different complexity all landed within a narrow accuracy band (MAE ≈ 1.4–1.8, R² ≈ 0.89–0.95), and the simplest model sat right at the top of it. For a series this strongly autocorrelated, a model that maps 'today' to 'tomorrow' is already close to the achievable ceiling. The lesson: match model complexity to the data, don't maximise it.",
      "Getting deep-learning training to reproduce bit-for-bit on CPU also took real care — seeding alone is not enough; multi-threaded float reductions and oneDNN have to be disabled, and each model run in its own process. That harness is part of what makes this repo a portfolio piece rather than a notebook.",
    ],
    stack: ["Python", "TensorFlow / Keras", "Keras Tuner", "scikit-learn", "NumPy", "pandas", "Matplotlib"],
    links: [
      { label: "GitHub", url: "https://github.com/Kaushik1128/starbucks-stock-price-prediction", primary: true },
    ],
  },

  {
    slug: "ev-battery-soh",
    title: "EV Battery State-of-Health Prediction",
    tagline: "Random Forest SoH estimator with a phone-friendly client",
    period: "Mar 2023 – Apr 2024",
    status: "private",
    summary:
      "BE final-year project. A Random Forest regressor estimates the State of Health of an EV battery from discharge data and raises threshold-based alerts before degradation becomes a safety risk. Flask REST API with a lightweight React Native client.",
    description: [
      "Built as my BE Computer Science final-year project at St. Joseph's College of Engineering. As electric vehicles scale, the dominant battery-safety risk isn't sudden failure — it's gradual capacity loss going unnoticed until a cell crosses a danger threshold. This project trained a Random Forest regressor on battery discharge data to estimate State of Health (the ratio of current usable capacity to original capacity) and trigger an alert when the predicted SoH falls below a configurable threshold.",
      "The system was built end-to-end as a small product, not just a model. A scikit-learn Random Forest produced an SoH percentage per snapshot. A Flask REST inference API exposed it. A lightweight React Native client plotted SoH trends over time and surfaced threshold-crossing alerts — chosen so the prototype could run on a phone in a workshop setting, not just on a laptop.",
      "Source code isn't publicly available — the working folder from the BE submission is no longer accessible.",
    ],
    stack: ["Python", "scikit-learn", "Flask", "REST", "React Native", "Git"],
    links: [],
  },
];
