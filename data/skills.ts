export type SkillCategory = {
  category: string;
  items: string[];
};

export const skills: SkillCategory[] = [
  {
    category: "Languages",
    items: ["Python", "TypeScript", "C++", "C#", "SQL", "JavaScript"],
  },
  {
    category: "Machine Learning / Deep Learning",
    items: [
      "PyTorch",
      "TensorFlow / Keras",
      "scikit-learn",
      "XGBoost",
      "ONNX",
      "Keras Tuner",
      "Whisper",
      "Transfer learning",
    ],
  },
  {
    category: "MLOps & Observability",
    items: [
      "MLflow (tracking + registry)",
      "DVC",
      "BentoML",
      "Prefect (orchestration)",
      "Evidently AI (drift)",
      "Prometheus",
      "Grafana",
      "MinIO (S3-compatible)",
      "PostgreSQL",
      "GitHub Actions CI",
    ],
  },
  {
    category: "Retrieval-Augmented Generation",
    items: [
      "LangGraph (agentic loops)",
      "Qdrant (vector DB)",
      "Hybrid retrieval (BM25 + dense)",
      "Reciprocal Rank Fusion",
      "Cross-encoder reranking",
      "Ragas (eval)",
      "Sentence-transformers (BGE)",
    ],
  },
  {
    category: "ML in Practice",
    items: [
      "Classification",
      "Regression",
      "Time-series forecasting",
      "Computer vision",
      "LLM integration",
      "Retrieval-augmented generation",
      "Feature engineering",
      "Hyperparameter tuning",
      "Model evaluation (MAE, RMSE, R²)",
    ],
  },
  {
    category: "Backend & APIs",
    items: ["FastAPI", "Flask", "REST", "SSE streaming", "Ollama (local LLM serving)", "Groq"],
  },
  {
    category: "Frontend",
    items: ["Next.js", "React", "TypeScript", "Three.js", "Tailwind CSS", "React Native"],
  },
  {
    category: "Game / Applied AI",
    items: ["Unreal Engine 5", "MetaHuman", "C++ engine integration"],
  },
  {
    category: "Tooling & Deploy",
    items: [
      "Git",
      "GitHub",
      "Docker",
      "uv",
      "Vercel",
      "Render",
      "Hugging Face Spaces",
      "pytest",
      "ruff",
      "Jupyter / Colab",
      "pandas",
      "NumPy",
      "Matplotlib",
      "seaborn",
    ],
  },
];
