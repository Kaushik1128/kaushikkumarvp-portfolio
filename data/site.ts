/** Single source of truth for personal info used throughout the site. */
export const site = {
  name: "Kaushik Kumar Venkatesan Premkumar",
  shortName: "Kaushik Kumar V.P.",
  title: "Machine Learning Engineer",
  location: "London, United Kingdom",
  email: "kaushikvp1128@gmail.com",
  github: "https://github.com/Kaushik1128",
  githubHandle: "Kaushik1128",
  linkedin: "https://www.linkedin.com/in/kaushikkumarvp/",
  linkedinHandle: "kaushikkumarvp",
  resume: "/KaushikKumarVP_Resume_ML_AI.pdf",
  tagline: "I build machine learning systems end-to-end — model, API, deploy.",
  bio: [
    "Machine Learning Engineer based in London. MSc Game Development (Programming) from Kingston University, with a background in Computer Science from St. Joseph's College of Engineering.",
    "I like building ML systems end-to-end — training and tuning the model, serving it through a real API, and shipping the whole thing so anyone can click a link and try it. Recent work spans agentic Retrieval-Augmented Generation (a live LangGraph-driven RAG system over board game rulebooks), production MLOps (a self-healing fraud-detection pipeline with drift detection and auto-retrain), computer vision (a deployed galaxy-morphology classifier), time-series forecasting with bit-for-bit reproducible results, and an LLM-driven natural-conversation NPC prototype in Unreal Engine 5.",
    "Open to ML / AI Engineer roles.",
  ],
} as const;
