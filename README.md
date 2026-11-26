<div align="center">

# Faizan Alam | AI/ML Engineer Portfolio

### Engineering Intelligence. Building the Future.

A personal portfolio centered on Generative AI, LLM reliability, Retrieval-Augmented Generation, computer vision and full-stack engineering.

[![GitHub](https://img.shields.io/badge/GitHub-Faizan%20Alam-181717?style=for-the-badge&logo=github)](https://github.com/faizanalam-1457)
[![Email](https://img.shields.io/badge/Email-Contact-EA4335?style=for-the-badge&logo=gmail&logoColor=white)](mailto:faizanalam1457@gmail.com)
[![Repository](https://img.shields.io/badge/Repository-Portfolio-6366F1?style=for-the-badge)](https://github.com/faizanalam-1457/My-Portfolio-Website-2)

[About](#about-me) • [Features](#portfolio-features) • [Projects](#featured-ai-projects) • [Setup](#getting-started) • [Deployment](#deployment) • [Contact](#contact)

</div>

---

## Overview

This repository is dedicated to my personal engineering portfolio, designed to showcase my technical skills, AI projects, internship experience, academic background and professional achievements. The design vision combines a premium AI research lab aesthetic with an accessible, recruiter-friendly developer portfolio.

The portfolio aims to communicate not only what I build, but how I approach system architecture, model evaluation, reliability and practical software engineering.

> **Implementation status:** The website features, stack and setup below describe the intended architecture. Confirm them against the repository's actual source code before treating them as implemented. No live deployment or integration is claimed here.

## About Me

I am Faizan Alam, a B.Tech Computer Science and Engineering (AI & ML) student at Allenhouse Institute of Technology, AKTU, with an Honours specialization in Cyber Security (2023–2027).

My interests include Generative AI, LLM verification, RAG pipelines, computer vision, machine learning, data analytics and full-stack application development. I enjoy translating research concepts into working prototypes, benchmarking systems and documenting engineering decisions.

| Achievement | Details |
|---|---|
| Featured AI projects | 3 |
| Internships | 2 |
| DSA problems solved | 200+ |
| DSA challenge | 50 days completed |
| VeriAI automated test suite | 52 tests |

## Portfolio Features

The following is the proposed feature roadmap; check the source for current implementation status.

| Feature | Intended experience |
|---|---|
| Cinematic homepage | Premium typography, subtle neural-network visuals and responsive layout |
| Project case studies | Technical architecture, implementation details, evaluation and limitations |
| Skills explorer | Searchable, categorized technical skills |
| Experience timeline | Internship and education history |
| AI portfolio assistant | Resume-grounded answers with source references and FAQ fallback |
| AI Lab | Interactive RAG, claim verification, computer vision and evaluation demonstrations |
| Developer terminal | Safe predefined commands such as `whoami`, `skills` and `projects` |
| Command palette | Ctrl/Cmd+K navigation and search |
| GitHub dashboard | Cached public repository activity and statistics |
| Recruiter mode | Concise, print-friendly professional overview |
| Resume center | PDF preview and download |
| Technical blog | MDX-based research notes and articles |
| Contact form | Validated submissions and optional email delivery |
| Theme controls | Dark/light themes and reduced-motion support |
| SEO and accessibility | Semantic markup, metadata and keyboard navigation |

## Proposed Technology Stack

![Next.js](https://img.shields.io/badge/Next.js-000000?style=flat-square&logo=nextdotjs)
![React](https://img.shields.io/badge/React-20232A?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-0F172A?style=flat-square&logo=tailwindcss)
![Python](https://img.shields.io/badge/Python-3776AB?style=flat-square&logo=python&logoColor=white)
![FastAPI](https://img.shields.io/badge/FastAPI-009688?style=flat-square&logo=fastapi&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel)

| Layer | Suggested technologies |
|---|---|
| Frontend | Next.js, React, TypeScript, Tailwind CSS |
| UI and animation | shadcn/ui, Motion, Lucide, optional React Three Fiber |
| Content | Typed configuration, MDX |
| Visualization | Recharts, SVG |
| Backend | Next.js Route Handlers, optional FastAPI |
| AI | Gemini or Groq, optional retrieval layer |
| Integrations | GitHub API, optional Resend and Supabase |
| Testing | ESLint, TypeScript, Playwright |
| Hosting | Vercel; optional Python service on Render or Railway |

## Featured AI Projects

### 01 — VeriAI: AI Hallucination Detector

**Making AI answers more trustworthy.**

VeriAI decomposes LLM answers into atomic claims and verifies them against evidence retrieved from uploaded PDF/TXT documents, including page-level citations.

- Gemini structured claim extraction with a rule-based offline fallback.
- Adaptive two-stage verification: MiniLM embedding filtering and DeBERTa-v3 cross-encoder NLI for ambiguous claims.
- Four labels: Supported, Contradicted, Insufficient and Conflicting.
- HaluEval loader and curated smoke-test set.
- Evaluation using accuracy, macro F1, confusion matrices, ECE and Brier score.
- Modular FastAPI backend, SQLite, React/TypeScript dashboard, Docker and a 52-test Pytest suite.

```mermaid
flowchart TD
    A[PDF or TXT documents] --> B[Evidence index]
    C[LLM answer] --> D[Atomic claim extraction]
    D --> E[Evidence retrieval]
    B --> E
    E --> F[MiniLM filtering]
    F -->|Clear cases| H[Classification and citations]
    F -->|Ambiguous cases| G[DeBERTa NLI]
    G --> H
    H --> I[Evaluation dashboard]
```

**Stack:** Python, FastAPI, React, TypeScript, Sentence Transformers, ChromaDB, Gemini API, SQLite, Docker, Pytest.

### 02 — HR Policy RAG Assistant (2026)

An AI-powered assistant that grounds answers in HR policy documents rather than relying solely on an LLM's internal knowledge.

- Document loading, chunking and dense embeddings.
- Persistent vector store to avoid repeated indexing.
- LangChain agent with a custom retriever tool.
- Groq-hosted LLM and Streamlit/CLI interfaces.
- Modular loader, splitter, embeddings, vector store, agent and tools.

```mermaid
flowchart LR
    A[Policy documents] --> B[Chunks and embeddings]
    B --> C[Vector store]
    D[User question] --> E[Retriever]
    C --> E
    E --> F[Groq LLM]
    F --> G[Grounded response]
```

**Stack:** Python, LangChain, Groq LLM, Streamlit.

### 03 — Drowsiness Detection System (2025)

A real-time computer vision prototype that monitors facial landmarks through a webcam to identify sustained eye closure.

- MediaPipe facial landmark tracking.
- Eye Aspect Ratio (EAR) calculation.
- Consecutive-frame statistical thresholding to distinguish blinking from sustained closure.

**Stack:** Python, OpenCV, MediaPipe.

This is an educational prototype, not a certified automotive safety system.

Explore my repositories on [GitHub](https://github.com/faizanalam-1457).

## Technical Skills

| Domain | Skills |
|---|---|
| Generative AI | LLMs, RAG, LangChain, Groq, Gemini, prompt engineering, agents |
| NLP and vision | NLI, Sentence Transformers, Jina, MiniLM, ChromaDB, PyMuPDF, OCR, OpenCV, MediaPipe |
| ML and analytics | Python, Scikit-learn, Pandas, NumPy, Matplotlib, Seaborn, statistical analysis, model evaluation |
| Full-stack | Java, C, SQL, React, TypeScript, JavaScript, FastAPI, REST APIs, SQLite, Streamlit, HTML, CSS |
| Engineering tools | Docker, Pytest, Git, GitHub, Figma, Jupyter, VS Code, Linux CLI |
| CS and security | DSA, OOP, DBMS, operating systems, networking, threat analysis, vulnerability assessment |

## Experience

### Zidio Development — Data Analytics with AI Workflow Intern (2026)
Remote, Bengaluru, Karnataka.

- Cleaned, transformed and analyzed datasets with Python, Pandas and NumPy.
- Built visualizations and summary reports with Matplotlib and Seaborn.
- Applied AI tools to repetitive analytics and reporting workflows.
- Collaborated remotely and documented assigned work.

### Oasis Infobyte — Web Developer & Designer Intern (Nov 2024 – Jan 2025)
Remote.

- Created Figma wireframes and prototypes.
- Developed responsive websites using HTML, CSS and JavaScript.
- Addressed bugs and cross-browser compatibility requirements.

## Education & Certifications

- **B.Tech CSE (AI & ML):** Allenhouse Institute of Technology, AKTU, 2023–2027; Honours in Cyber Security.
- **Class XII (PCM):** Super International School, Kanpur, 2022.
- IBM AI Fundamentals Certificate — IBM SkillsBuild (2024).
- GenAI Powered Data Analytics Job Simulation — Tata Group.
- 200+ DSA problems solved; 50-Day DSA Challenge completed.
- Hackathon team coordinator (teams of 4–6).

## Proposed Website Architecture

```mermaid
flowchart TD
    U[Visitor] --> W[Portfolio frontend]
    W --> P[Projects and professional content]
    W --> L[Interactive AI Lab]
    W --> R[Resume and recruiter view]
    W --> A[Optional server API]
    A --> K[Verified portfolio knowledge]
    A --> M[Optional AI provider]
    A --> G[GitHub API]
    A --> E[Optional email provider]
```

Suggested directory structure (adapt to the actual repository):

```text
My-Portfolio-Website-2/
├── app/                  # Pages and API routes
├── components/           # Reusable UI and feature components
├── content/              # Project case studies and articles
├── lib/                  # Utilities and integrations
├── public/               # Images, icons and public resume
├── tests/                # Automated tests
├── .env.example          # Public environment template
├── .gitignore
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

- Git
- Node.js version supported by the project's framework
- npm, or the package manager indicated by the repository lockfile

### 1. Clone the repository

```bash
git clone https://github.com/faizanalam-1457/My-Portfolio-Website-2.git
cd My-Portfolio-Website-2
```

### 2. Install dependencies

For an npm-based project with a committed `package-lock.json`:

```bash
npm ci
```

Otherwise use `npm install` for an npm project, or the appropriate package manager for the actual lockfile.

### 3. Configure environment variables

If the repository includes an environment template:

```bash
cp .env.example .env.local
```

Example optional configuration (variable names must match the implementation):

```dotenv
NEXT_PUBLIC_SITE_URL=http://localhost:3000
GITHUB_USERNAME=faizanalam-1457
GITHUB_TOKEN=
GEMINI_API_KEY=
GROQ_API_KEY=
RESEND_API_KEY=
CONTACT_FROM_EMAIL=
CONTACT_TO_EMAIL=
```

Only configure services that are implemented. Keep API keys server-side; never prefix secret variables with `NEXT_PUBLIC_`. Do not commit `.env.local` or real credentials.

### 4. Start the development server

```bash
npm run dev
```

For a standard Next.js setup, open [http://localhost:3000](http://localhost:3000). If the actual project uses Vite or another framework, follow the URL printed in the terminal.

### 5. Build for production

```bash
npm run build
```

For Next.js projects with a configured start script:

```bash
npm run start
```

Run `npm run` to see available scripts. Use the repository's actual lint, type-check and test commands before deployment.

## Deployment

### Deploy with Vercel

1. Sign in at [vercel.com](https://vercel.com/).
2. Create a new project and import `My-Portfolio-Website-2` from GitHub.
3. Confirm the framework preset, root directory and build settings.
4. Add required environment variables in project settings.
5. Deploy and verify navigation, mobile layout, resume download and any enabled integrations.
6. Optionally configure a custom domain and update the canonical site URL.

Once Git integration is configured, pushes to the configured production branch can trigger automatic deployments.

If a separate Python backend is implemented, deploy it to a compatible Python hosting service and configure its HTTPS API URL and CORS settings.

## Updating the Repository

```bash
git status
git add .
git commit -m "Update portfolio website"
git push origin main
```

Review staged changes before committing to ensure no credentials or private documents are included.

## Quality, Security & Privacy

Development goals:

- Responsive layouts, keyboard navigation and reduced-motion support.
- Optimized images, lazy-loaded heavy visualizations and sensible API caching.
- Server-side validation, rate limiting and safe error handling.
- No arbitrary terminal command execution.
- AI assistant responses grounded in verified professional information.
- Clear distinction between real inference and illustrative AI demos.
- Explicit camera permission and no webcam recording for any vision demo.
- Public resume reviewed for personal information before publication.
- No fabricated model performance, testimonials or GitHub statistics.

## Roadmap

- [ ] Verify and document the actual frontend stack and setup scripts.
- [ ] Complete responsive portfolio pages and project case studies.
- [ ] Add genuine screenshots and a verified live deployment URL.
- [ ] Add command palette, terminal and theme controls.
- [ ] Integrate public GitHub activity.
- [ ] Implement resume-grounded AI assistant and AI Lab.
- [ ] Configure contact delivery and optional administration.
- [ ] Validate accessibility, performance, security and automated tests.

Update these checkboxes as features are verified in the source code.

## Feedback & Contributions

Feedback, bug reports and suggestions are welcome through [GitHub Issues](https://github.com/faizanalam-1457/My-Portfolio-Website-2/issues). Please avoid including private information or credentials in public issues.

For proposed code changes, create a separate branch and describe the change clearly in a pull request. Any reuse of personal branding, photographs or resume content requires appropriate permission.

## License

No license is asserted in this README. Refer to the repository's `LICENSE` file if one is present. If no license has been selected, contact the owner before reusing or distributing the code.

## Contact

**Faizan Alam — AI/ML Engineer**

- Email: [faizanalam1457@gmail.com](mailto:faizanalam1457@gmail.com)
- GitHub: [@faizanalam-1457](https://github.com/faizanalam-1457)
- Repository: [My-Portfolio-Website-2](https://github.com/faizanalam-1457/My-Portfolio-Website-2)

---

<div align="center">

**Designed with purpose. Engineered with intelligence.**

If you find this project interesting, consider giving the repository a star.

</div>
