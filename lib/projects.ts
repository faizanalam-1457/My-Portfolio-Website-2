import { projects as originalProjects } from './content';
import type { DomainId } from './domains';
import type { Experiment } from './experiments';

type BaseProject = {
  slug: string;
  repository?: string;
  name: string;
  type: string;
  accent: string;
  headline: string;
  summary: string;
  tags: readonly string[];
  categories: readonly string[];
  problem: string;
  steps: readonly (readonly [string, string])[];
  implementation: string;
  evaluation: string;
  limitation: string;
  roadmap: string;
};
export type StudioModule = 'customer-trends' | 'sales-management' | 'customer-churn' | 'finance';
export type Project = BaseProject & {
  domains: readonly DomainId[];
  year?: number;
  experiment?: Experiment;
  studio?: StudioModule;
  sandbox?: 'expenses';
  source: 'ai' | 'data' | 'combined';
  evidence: string;
  image?: { src: string; label: string };
  audience: string;
};

const aiProjects: Project[] = originalProjects.map((p, index) => {
  const extra = [
    {
      domains: ['ai-ml', 'software-engineering', 'full-stack'],
      experiment: 'hallucination-detection',
      audience: 'Engineers evaluating document-grounded language model answers.',
    },
    {
      domains: ['ai-ml', 'software-engineering'],
      experiment: 'rag-pipeline',
      year: 2026,
      audience: 'Teams exploring policy search and document-grounded assistants.',
    },
    {
      domains: ['computer-vision', 'ai-ml'],
      experiment: 'computer-vision',
      year: 2025,
      audience: 'Students and engineers exploring real-time landmark processing.',
    },
  ] as const;
  return {
    ...p,
    ...extra[index],
    source: 'ai',
    evidence:
      index === 2
        ? 'The résumé describes MediaPipe and EAR. The linked public repository documents a YOLOv5 implementation.'
        : 'AI/ML résumé and public project repository.',
  };
});

const more = [
  {
    slug: 'customer-trend-analysis',
    repository: 'Customer-Trend-Analysis-Python-Power-BI-SQL',
    name: 'Customer Trend Analysis',
    type: 'Customer analytics',
    accent: 'mint',
    headline: 'Turning customer behavior into business intelligence.',
    summary:
      'A customer shopping-behavior analysis that combines Python exploration, SQL business queries and interactive Power BI reporting.',
    tags: ['Python', 'Pandas', 'NumPy', 'SQL', 'Power BI', 'Matplotlib', 'Seaborn'],
    categories: ['Data Analytics', 'Business Intelligence'],
    domains: ['data-analytics'],
    problem:
      'A shopping dataset contains useful signals about customers and product categories, but operational decisions need consistent definitions for revenue, repeat purchasing and order value.',
    steps: [
      ['Source shopping data', 'Start with a customer shopping-behavior dataset.'],
      ['Prepare in Python', 'Clean missing values and normalize columns before feature exploration.'],
      [
        'Explore distributions',
        'Inspect purchase, frequency and category patterns with Pandas and visualization libraries.',
      ],
      ['Query in SQL', 'Answer questions about order value, frequency and repeat customers.'],
      ['Build the report', 'Bring customer segments, trends and product performance into Power BI.'],
    ],
    implementation:
      'Python and SQL prepare an analysis layer. The report pairs aggregate KPIs with filters by category and customer segment, accompanied by a business problem report and presentation.',
    evaluation:
      'Reconcile revenue totals and order counts across the source, SQL aggregates and Power BI measures. Review sample rows before interpreting differences between segments.',
    limitation:
      'Observed associations do not establish causal effects. The dashboard image is labeled as a representative mockup by the repository.',
    roadmap: 'Document KPI denominators and add reproducible checks for segment and filter definitions.',
    studio: 'customer-trends',
    source: 'data',
    evidence: 'Data Analyst résumé and public project repository.',
    image: { src: '/projects/trend.webp', label: 'Repository dashboard mockup' },
    audience: 'Retail analysts and stakeholders comparing purchase patterns.',
  },
  {
    slug: 'sales-management-dashboard',
    repository: 'Sales-Management-Project-using-PowerBI-and-SQL',
    name: 'Sales Management Dashboard',
    type: 'Business intelligence',
    accent: 'cyan',
    headline: 'Transforming sales data into strategic decisions.',
    summary:
      'A multi-table SQL and Power BI reporting project with separate sales, customer, and product analysis views.',
    tags: ['Microsoft SQL Server', 'SQL', 'Power BI', 'Microsoft Excel', 'Data Modeling'],
    categories: ['Data Analytics', 'Business Intelligence'],
    domains: ['data-analytics'],
    problem:
      'Sales teams need a consistent way to compare trend, customer and product performance across multiple tables and report views.',
    steps: [
      ['Source tables', 'Prepare customer, product, calendar, budget and sales inputs.'],
      ['Transform in SQL', 'Select and clean date, customer, product and sales tables.'],
      ['Model a star schema', 'Relate the sales fact to the customer, product and calendar dimensions.'],
      [
        'Build three report views',
        'Organize the report into Sales Overview, Customer Analysis and Product Analysis.',
      ],
      ['Explore measures', 'Use slicers, KPI cards and related detail views to compare slices.'],
    ],
    implementation:
      'SQL transformations supply a fact and dimension model. The Power BI report uses relationship-aware measures and filters across its three views.',
    evaluation:
      'Validate uniqueness on dimension keys, match sales totals to SQL exports and verify that page filters apply to the intended granularity.',
    limitation:
      'The Analytics Studio preview uses synthetic amounts. The 2026 Sales Performance Dashboard listed in the combined résumé is pending confirmation as a distinct project.',
    roadmap:
      'Validate the deployed reporting refresh process and document drill-through and measure behavior.',
    studio: 'sales-management',
    source: 'data',
    evidence: 'Data Analyst résumé and public sales management README and report.',
    image: { src: '/projects/sales.webp', label: 'Repository Power BI screenshot' },
    audience: 'Sales managers and representatives reviewing commercial performance.',
  },
  {
    slug: 'customer-churn-analysis',
    repository: 'Customer-Churn-Analysis-using-Power-BI',
    name: 'Customer Churn Analysis',
    type: 'Retention analytics',
    accent: 'mint',
    headline: 'Understanding customer churn through data.',
    summary:
      'Power BI dashboards built from Excel data to examine customer segments, customer risk characteristics and retention metrics.',
    tags: ['Power BI', 'Microsoft Excel'],
    categories: ['Data Analytics', 'Business Intelligence'],
    domains: ['data-analytics'],
    problem:
      'An overall churn rate can hide differences between groups with different plans or shared customer characteristics.',
    steps: [
      ['Load Excel data', 'Import the customer dataset into Power BI.'],
      ['Prepare attributes', 'Check category values and the churn field.'],
      ['Segment customers', 'Group by customer characteristics and service attributes.'],
      ['Calculate retention KPIs', 'Summarize churn and retention for the selected population.'],
      ['Review risk characteristics', 'Compare patterns in the churn and risk report pages.'],
    ],
    implementation:
      'Excel-sourced customer data feeds separate Power BI churn and customer risk dashboards.',
    evaluation:
      'Check that churned and retained counts reconcile to the selected total. Examine sample sizes before interpreting differences in group rates.',
    limitation:
      'This case study covers descriptive business intelligence. The synthetic preview illustrates segmentation and does not report an original churn rate.',
    roadmap:
      'Add cohort and time-window comparisons where dates support them, with denominators visible in each view.',
    studio: 'customer-churn',
    source: 'data',
    evidence: 'Data Analyst résumé and public project repository.',
    image: { src: '/projects/churn.webp', label: 'Repository Power BI screenshot' },
    audience: 'Analysts and customer teams reviewing retention patterns.',
  },
  {
    slug: 'intellispend',
    repository: 'IntelliSpend-AI',
    name: 'IntelliSpend',
    type: 'Personal finance analytics',
    accent: 'mint',
    headline: 'Making personal finance more understandable.',
    summary:
      'A Python transaction pipeline and Plotly/Panel dashboard that categorize expenses and surface monthly income and spending patterns.',
    tags: ['Python', 'Pandas', 'Plotly', 'Panel'],
    categories: ['Data Analytics', 'Automation'],
    domains: ['data-analytics', 'computer-vision', 'software-engineering'],
    problem:
      'Transaction exports are difficult to compare month to month without consistent categories, dates and signs for income and expenses.',
    steps: [
      ['Load CSV', 'Read an export into a structured transaction table.'],
      ['Normalize rows', 'Prepare amounts, dates and descriptions for categorization.'],
      ['Assign categories', 'Apply categories to transaction descriptions.'],
      ['Aggregate by period', 'Create monthly and yearly views of income and spending.'],
      ['Render dashboard', 'Display and filter Plotly charts in a Panel dashboard.'],
    ],
    implementation:
      'Pandas prepares the data and the project notebooks implement categorization and visualization. The repository documents a local Ollama categorization option.',
    evaluation:
      'Check parser output on synthetic inputs, reconcile income minus expenses to the displayed balance and review ambiguous categories.',
    limitation:
      'The public demonstration uses generated transaction records. Category quality depends on source descriptions and how ambiguous rows are handled.',
    roadmap:
      'Support editable categories and stronger import validation for differing statement formats.',
    studio: 'finance',
    source: 'data',
    evidence: 'Data Analyst résumé and public project README.',
    audience: 'People comparing spending across categories and periods.',
  },
  {
    slug: 'expense-tracker',
    name: 'Expense Tracker Web App',
    type: 'MERN application',
    accent: 'cyan',
    year: 2026,
    headline: 'A full-stack expense management experience.',
    summary:
      'A responsive MERN application for authenticated transactions, income and expense summaries, and category reporting.',
    tags: ['React', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'JWT Authentication'],
    categories: ['Full-Stack Development'],
    domains: ['full-stack', 'software-engineering'],
    problem:
      'A transaction interface needs predictable create, read, update and delete behavior, user-scoped persistence and summaries that reflect edits.',
    steps: [
      ['React frontend', 'Display transaction forms, lists and balance summaries.'],
      ['Express REST API', 'Send transaction operations to an application service.'],
      ['Authentication', 'Signup and login establish identity for account-scoped access.'],
      ['MongoDB', 'Persist users and transaction records.'],
      ['Financial summaries', 'Reflect category and income-versus-expense totals after mutations.'],
    ],
    implementation:
      'The combined résumé describes an authenticated React and Express app, backed by MongoDB. The API and sandbox on this site illustrate the architecture using fictional local records.',
    evaluation:
      'A verification plan would cover authorization boundaries, invalid inputs, duplicate and partial changes, and parity between the ledger and totals.',
    limitation:
      'A public implementation and application screenshots are pending verification. This sandbox stores sample changes in memory for the current session.',
    roadmap:
      'Add integration tests for role and account scoping, pagination and accessible financial charts.',
    sandbox: 'expenses',
    source: 'combined',
    evidence: 'Data Analyst and MERN résumé. Public repository and screenshots pending.',
    audience: 'Users managing a categorized income and expense ledger.',
  },
  {
    slug: 'hand-gesture-web-controller',
    name: 'Hand Gesture Web Controller',
    type: 'Human–computer interaction',
    accent: 'pink',
    year: 2025,
    headline: 'Controlling digital experiences through human gestures.',
    summary:
      'A real-time hand landmark and gesture recognition project integrating Python processing with a JavaScript interface.',
    tags: ['Python', 'MediaPipe', 'JavaScript'],
    categories: ['Computer Vision', 'Full-Stack Development'],
    domains: ['computer-vision', 'full-stack'],
    problem:
      'Hands provide a touch-free input signal, but the interface needs a stable translation from changing landmark positions to discrete controls.',
    steps: [
      ['Locate landmarks', 'Estimate hand landmarks using MediaPipe.'],
      ['Classify gestures', 'Recognize five or more gestures as reported in the résumé.'],
      ['Send interaction state', 'Connect the Python processing output to a JavaScript frontend.'],
      ['Show feedback', 'Reflect input classifications in the interface.'],
    ],
    implementation:
      'The combined résumé documents real-time landmark processing and a Python-to-JavaScript integration. The illustrative demo uses preset landmarks and example mappings.',
    evaluation:
      'A suitable evaluation would compare detections across lighting, occlusion, orientation and gesture transitions.',
    limitation:
      'Original gesture mappings and screenshots are pending verification. The browser simulation uses no camera.',
    roadmap: 'Compare confidence thresholds and debounce repeated gestures to avoid accidental actions.',
    experiment: 'gesture-recognition',
    source: 'combined',
    evidence: 'Data Analyst and MERN résumé. Public repository pending.',
    audience: 'Developers exploring touch-free interfaces.',
  },
  {
    slug: 'pdf-to-audiobook',
    name: 'PDF to Audiobook Converter',
    type: 'Accessibility automation',
    accent: 'violet',
    year: 2024,
    headline: 'Transforming written content into accessible audio.',
    summary:
      'A Python workflow that extracts PDF text, prepares it for speech and synthesizes narration with pyttsx3 and gTTS.',
    tags: ['Python', 'pyttsx3', 'gTTS'],
    categories: ['Automation'],
    domains: ['computer-vision', 'software-engineering'],
    problem:
      'A text document can be hard to consume visually or on the move. A speech workflow needs usable text order and understandable pacing.',
    steps: [
      ['Read PDF', 'Start with a document containing extractable text.'],
      ['Extract text', 'Read the available text from the document.'],
      ['Preprocess', 'Prepare the extracted content for speech.'],
      ['Synthesize audio', 'Generate narration using text-to-speech tooling.'],
    ],
    implementation:
      'The résumé reports text extraction, preprocessing and speech synthesis. The site demonstrates browser speech synthesis with a fixed public sample.',
    evaluation:
      'A verification plan would check extraction order, long document handling and pronunciation on a set of permitted sample files.',
    limitation:
      'Support for image-only PDFs, OCR and audio formats is pending verification. Voice availability varies by device.',
    roadmap: 'Offer section navigation and improve long-text playback and pronunciation controls.',
    experiment: 'text-to-speech',
    source: 'combined',
    evidence: 'Data Analyst and MERN résumé. Public repository pending.',
    audience: 'Readers who prefer to listen to text documents.',
  },
] satisfies Project[];

export const projects: readonly Project[] = [...aiProjects, ...more];
export const featuredSlugs = [
  'veriai',
  'customer-trend-analysis',
  'expense-tracker',
  'drowsiness-detection',
] as const;
export function projectsFor(domain: DomainId) {
  return projects.filter((project) => project.domains.includes(domain));
}
