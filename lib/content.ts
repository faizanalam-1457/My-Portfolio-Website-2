export const profile = {
  name: 'Faizan Alam',
  role: 'AI Engineer · Data Analyst · Full-Stack Developer',
  location: 'Kanpur, Uttar Pradesh, India',
  email: 'faizanalam1457@gmail.com',
  github: 'https://github.com/faizanalam-1457',
  linkedin: 'https://linkedin.com/in/faizan-alam-858a5630a',
  leetcode: 'https://leetcode.com/u/faizanalam1457',
  site: 'https://www.faizanalam.me',
  resume: '/resume.pdf',
  portrait: '/faizan-portrait.webp',
  phone: '',
  showPhone: false,
  availability: '',
  summary:
    'I am a Computer Science and Engineering student specializing in Artificial Intelligence and Machine Learning, with Honours in Cyber Security. My work spans Generative AI, machine learning, business intelligence, data analytics, full-stack web development and computer vision. I enjoy transforming complex problems into intelligent systems, meaningful insights and practical digital experiences.',
  hero: 'From intelligent AI systems and actionable business insights to scalable full-stack applications.',
  roles: [
    'AI/ML Engineer',
    'Data Analyst',
    'Generative AI Developer',
    'Business Intelligence Developer',
    'MERN Stack Developer',
    'Full-Stack Developer',
    'Computer Vision Developer',
    'Python Developer',
  ],
};

export const stats = [
  [200, '+', 'DSA problems · résumé-reported'],
  [6, '', 'Career domains'],
  [2, '', 'Internships'],
  [52, '', 'VeriAI automated tests'],
  [50, '', 'Day DSA challenge completed'],
] as const;

export const skills = {
  'Generative AI': [
    'Large Language Models',
    'Retrieval-Augmented Generation',
    'LangChain',
    'Groq LLM',
    'Google Gemini API',
    'Prompt Engineering',
    'Intelligent Assistants',
    'LLM Agents',
  ],
  'NLP & Vision': [
    'Natural Language Processing',
    'Natural Language Inference',
    'Sentence Transformers',
    'Jina Embeddings',
    'MiniLM',
    'ChromaDB',
    'PyMuPDF',
    'OCR',
    'OpenCV',
    'MediaPipe',
  ],
  'Machine Learning': [
    'Python',
    'Scikit-learn',
    'Pandas',
    'NumPy',
    'Matplotlib',
    'Seaborn',
    'Predictive Modeling',
    'Statistical Analysis',
    'Macro F1',
    'Confusion Matrix',
    'Model Evaluation',
  ],
  'Full-Stack': [
    'Python',
    'Java',
    'C',
    'SQL',
    'JavaScript',
    'TypeScript',
    'React',
    'FastAPI',
    'REST APIs',
    'SQLite',
    'Streamlit',
    'HTML5',
    'CSS3',
    'Docker',
    'Pytest',
  ],
  'Developer Tools': ['Figma', 'Git', 'GitHub', 'Jupyter Notebook', 'VS Code', 'Linux CLI'],
  'CS & Security': [
    'Data Structures and Algorithms',
    'Object-Oriented Programming',
    'DBMS',
    'Operating Systems',
    'Computer Networks',
    'Network Security',
    'Threat Analysis',
    'Vulnerability Assessment',
  ],
} as const;

export const projects = [
  {
    slug: 'veriai',
    repository: 'AI-Hallucination-Detector',
    name: 'VeriAI',
    type: 'LLM reliability',
    accent: 'violet',
    headline: 'Making AI answers more trustworthy.',
    summary:
      'An AI hallucination detector that breaks LLM answers into atomic claims and verifies them against cited evidence in uploaded documents.',
    tags: [
      'Python',
      'FastAPI',
      'React',
      'TypeScript',
      'Sentence Transformers',
      'ChromaDB',
      'Google Gemini API',
      'MiniLM',
      'SQLite',
      'Docker',
      'Pytest',
    ],
    categories: ['Generative AI', 'RAG', 'Full-Stack Development'],
    problem:
      'A fluent answer can contain several independent claims. A single overall verdict makes it difficult to see which statements the source actually supports.',
    steps: [
      ['Ingest documents', 'Index text from PDF and TXT documents with page metadata for citations.'],
      ['Extract claims', 'Gemini produces structured atomic claims. Rules provide an offline fallback.'],
      ['Retrieve evidence', 'ChromaDB retrieves relevant text from the indexed documents.'],
      [
        'Filter with MiniLM',
        'An embedding-based filter handles clear cases and sends ambiguous matches to the second stage.',
      ],
      [
        'Verify with DeBERTa',
        'A DeBERTa-v3 cross-encoder applies natural language inference to ambiguous claims.',
      ],
      [
        'Classify & cite',
        'Show Supported, Contradicted, Insufficient or Conflicting verdicts with page-level evidence.',
      ],
      ['Evaluate', 'The dashboard presents benchmark and calibration metrics.'],
    ],
    implementation:
      'The modular FastAPI backend uses SQLite, with a React and TypeScript dashboard. The system ships with Docker support and a 52-test Pytest suite.',
    evaluation:
      'The evaluation module loads HaluEval and a curated smoke-test set. It reports accuracy, macro F1, confusion matrices, Expected Calibration Error and Brier score.',
    limitation:
      'A verdict depends on claim decomposition and the quality of the retrieved evidence. Missing context can leave a correct claim without support.',
    roadmap: 'Evaluate difficult multi-document cases and examine calibration by source and claim type.',
    demo: 'Hallucination detection',
  },
  {
    slug: 'hr-policy-rag-assistant',
    repository: 'HR-POLICY-RAG-ASSISTANT',
    name: 'HR Policy RAG Assistant',
    type: 'Retrieval-augmented generation',
    accent: 'cyan',
    headline: 'Intelligent answers. Grounded in knowledge.',
    summary:
      'A policy assistant that retrieves relevant company documents and uses the passages to ground answers to HR questions.',
    tags: ['Python', 'LangChain', 'Groq LLM', 'Streamlit', 'Retrieval-Augmented Generation'],
    categories: ['Generative AI', 'RAG'],
    problem: 'Policy answers need to reflect a specific organization’s rules and exceptions.',
    steps: [
      ['Load policy', 'Read the policy source into the ingestion pipeline.'],
      ['Chunk text', 'Split documents into passages that can be retrieved independently.'],
      ['Embed passages', 'Convert passages into dense vectors.'],
      ['Persist index', 'Reuse the stored vectors across sessions.'],
      ['Retrieve context', 'A custom retriever tool gives the LangChain agent relevant chunks.'],
      ['Generate answer', 'A Groq-hosted model uses the retrieved passages to respond.'],
    ],
    implementation:
      'Separate modules handle loading, splitting, embeddings, vector storage, the agent, and its tools. The assistant is accessible through Streamlit and a command-line interface.',
    evaluation:
      'A practical evaluation is to write questions with known source passages, measure retrieval coverage, and check responses for unsupported claims.',
    limitation:
      'Chunk boundaries can obscure exceptions. A persistent index must be refreshed when policies change.',
    roadmap:
      'Add retrieval evaluation, versioned documents and explicit abstention on missing policy coverage.',
    demo: 'RAG pipeline',
  },
  {
    slug: 'drowsiness-detection',
    repository: 'Drowsiness-Detection-System',
    name: 'Drowsiness Detection System',
    type: 'Computer vision',
    accent: 'mint',
    headline: 'Computer vision for safer roads.',
    summary:
      'A real-time vision prototype that uses facial landmarks and consecutive-frame analysis to detect sustained eye closure.',
    tags: ['Python', 'OpenCV', 'MediaPipe'],
    categories: ['Computer Vision'],
    problem:
      'A single closed-eye frame may be a blink. Sustained closure requires observing the signal over time.',
    steps: [
      ['Capture frames', 'OpenCV reads webcam frames in real time.'],
      ['Find landmarks', 'MediaPipe locates facial landmarks around the eyes.'],
      ['Compute EAR', 'Eye Aspect Ratio compares vertical and horizontal landmark distances.'],
      ['Count frames', 'Track how long the ratio stays below a statistical threshold.'],
      ['Raise alert', 'Trigger an alert when closure persists across consecutive frames.'],
    ],
    implementation:
      'The pipeline derives a geometric eye-opening signal from webcam frames and thresholds that signal over time.',
    evaluation:
      'An evaluation can use labeled blink and sustained-closure sequences, reporting false alerts and detection delay under different lighting and camera positions.',
    limitation:
      'Lighting, occlusion, camera angle and frame rate affect the signal. This is an educational prototype and has no automotive safety certification.',
    roadmap:
      'Evaluate individual threshold calibration and use elapsed time to account for variable frame rates.',
    demo: 'Computer vision',
  },
] as const;

export const experience = [
  {
    company: 'Zidio Development',
    role: 'Data Analytics with AI Workflow Intern',
    date: '2026',
    place: 'Bengaluru, Karnataka · Remote',
    details: [
      'Cleaned, transformed and analyzed datasets using Python, Pandas and NumPy.',
      'Created visualizations and summary reports with Matplotlib and Seaborn.',
      'Used AI and LLM tools to automate repetitive analysis and reporting.',
      'Collaborated with a remote team and documented analytics workflows.',
    ],
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    company: 'Oasis Infobyte · OIBSIP',
    role: 'Web Developer & Designer Intern',
    date: 'November 2024 – January 2025',
    place: 'Remote',
    details: [
      'Designed UI wireframes and prototypes in Figma.',
      'Built responsive websites using HTML5, CSS3 and JavaScript with mobile-first and cross-browser practices.',
      'Resolved bugs and delivered features within a remote internship cohort.',
    ],
    tags: ['Figma', 'HTML5', 'CSS3', 'JavaScript'],
  },
] as const;
export const education = [
  {
    name: 'B.Tech Computer Science and Engineering (AI & ML)',
    place: 'Allenhouse Institute of Technology, AKTU · Kanpur',
    date: '2023–2027',
    details:
      'Honours in Cyber Security. SGPA — Year 1: 8.66 · Year 2: 7.77 · Semester 5: 8.22. Coursework: Machine Learning, Data Structures and Algorithms, DBMS, Operating Systems and Computer Networks.',
  },
  {
    name: 'Class XII · PCM',
    place: 'Super International School · Kanpur',
    date: '2022',
    details:
      'Class XII percentage pending confirmation. The supplied résumés report both 76% and 76.8%.',
  },
] as const;
export const achievements = [
  ['IBM AI Fundamentals Certificate', 'IBM SkillsBuild · 2024'],
  ['GenAI Powered Data Analytics Job Simulation', 'Tata Group'],
  ['200+ DSA questions solved', 'Practice across multiple platforms'],
  ['50-Day DSA Challenge', 'Completed'],
  ['Hackathon Team Coordinator', 'Coordinated teams of 4–6 members'],
  ['Self-taught Power BI', 'Power Query, DAX and data modeling'],
] as const;
export const inquiries = [
  'AI/ML Opportunity',
  'Data Analyst Opportunity',
  'Business Intelligence Opportunity',
  'MERN Stack Opportunity',
  'Full-Stack Development Opportunity',
  'Internship Opportunity',
  'Full-Time Opportunity',
  'AI Research Collaboration',
  'Freelance Project',
  'Technical Discussion',
  'Other',
] as const;
export const topics = [
  'Understanding LLM Hallucinations',
  'Building Reliable RAG Pipelines',
  'Natural Language Inference for Claim Verification',
  'MiniLM vs. Cross-Encoder Models',
  'Evaluating AI Systems with Macro F1',
  'Understanding Model Calibration',
  'Real-Time Drowsiness Detection with Computer Vision',
  'Building Modular AI Applications with FastAPI',
  'Power BI star schemas and DAX measures',
  'SQL queries for customer analytics',
  'Understanding customer churn',
  'REST APIs and authentication in MERN',
  'Real-time hand gesture recognition',
  'Building accessible Python applications',
] as const;
