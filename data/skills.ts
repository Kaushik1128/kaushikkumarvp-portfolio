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
      "ONNX",
      "Keras Tuner",
      "Whisper",
      "Transfer learning",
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
      "Feature engineering",
      "Hyperparameter tuning",
      "Model evaluation (MAE, RMSE, R²)",
    ],
  },
  {
    category: "Backend & APIs",
    items: ["FastAPI", "Flask", "REST", "Ollama (local LLM serving)"],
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
      "Vercel",
      "Render",
      "Jupyter / Colab",
      "pandas",
      "NumPy",
      "Matplotlib",
      "seaborn",
    ],
  },
];
