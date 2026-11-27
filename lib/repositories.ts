import { profile } from './content';

export const owner = 'faizanalam-1457';
export const repositories = {
  'AI-Hallucination-Detector': {
    branch: 'main',
    setup: 'Follow the repository README for its FastAPI backend, React dashboard and Docker options.',
  },
  'HR-POLICY-RAG-ASSISTANT': {
    branch: 'main',
    setup:
      'Use the Basic-Rag directory. Follow the README to configure Groq and embeddings, then select the Streamlit or command-line interface.',
  },
  'Drowsiness-Detection-System': {
    branch: 'main',
    setup:
      'Open the public YOLOv5 notebook and follow the README’s Python/Jupyter and webcam setup. The linked notebook differs from the résumé’s landmark-based description.',
  },
  'Customer-Trend-Analysis-Python-Power-BI-SQL': {
    branch: 'main',
    setup:
      'Open Customer_Shopping_Behavior_Analysis.ipynb in Jupyter, use the repository SQL script for the analytical queries, and open customer_behavior_dashboard.pbix in Power BI Desktop.',
  },
  'Sales-Management-Project-using-PowerBI-and-SQL': {
    branch: 'main',
    setup:
      'Open Sales_Report_Final.pbix in Power BI Desktop. The SQL_Queries directory documents the SQL Server transformations.',
  },
  'Customer-Churn-Analysis-using-Power-BI': {
    branch: 'main',
    setup:
      'Open Customer Churn Dashboard.pbix and Customer Risk Analysis Dashboard.pbix in Power BI Desktop.',
  },
  'IntelliSpend-AI': {
    branch: 'main',
    setup:
      'Create a Python virtual environment and install the repository dependencies. Use approved sample rows with categorize_expenses.ipynb and dashboard.ipynb. The README describes the optional local Ollama dependency.',
  },
} as const;
export function repositoryInfo(name?: string) {
  if (!name || !Object.hasOwn(repositories, name)) return null;
  const details = repositories[name as keyof typeof repositories];
  const url = `${profile.github}/${name}`;
  return {
    ...details,
    name,
    owner,
    url,
    clone: `${url}.git`,
    fork: `${url}/fork`,
    docs: `${url}#readme`,
    visibility: 'public' as const,
  };
}

export type PublicRepo = {
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  open_issues_count: number;
  updated_at: string;
  default_branch: string;
  clone_url: string;
  license: { spdx_id: string; name: string } | null;
  visibility: string;
};
export type ActivityEvent = { id: string; type: string; repo: { name: string }; created_at: string };
