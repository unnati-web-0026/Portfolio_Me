// Reusable portfolio data — update skills, projects, or certifications here.

const SKILLS_DATA = [
  {
    title: 'Programming Languages',
    category: 'languages',
    label: 'Languages',
    items: ['Python', 'C', 'Java', 'JavaScript', 'SQL', 'HTML', 'CSS'],
  },
  {
    title: 'Machine Learning & AI',
    category: 'ml-ai',
    label: 'ML & AI',
    items: [
      'Scikit-learn',
      'TensorFlow',
      'PyTorch',
      'YOLOv8',
      'Google Gemini API',
      'Function Calling',
      'asyncio',
    ],
  },
  {
    title: 'Data Analytics & Databases',
    category: 'analytics',
    label: 'Analytics',
    items: [
      'Pandas',
      'NumPy',
      'EDA',
      'Data Preprocessing',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'MySQL',
      'MS Excel',
      'Power BI',
    ],
  },
  {
    title: 'Web, Deployment & Tools',
    category: 'tools',
    label: 'Tools',
    items: [
      'Streamlit',
      'Git & GitHub',
      'Jupyter Notebook',
      'VS Code',
      'Google Colab',
      'Render',
      'Streamlit Cloud',
    ],
  },
];

const PROJECTS_DATA = [
  {
    id: 'bank-marketing',
    title: 'BankPredictAI – Bank Marketing Prediction',
    domain: 'ml',
    domainLabel: 'Machine Learning',
    highlight: '86.1% Accuracy',
    summary:
      'End-to-end ML web application predicting customer term deposit subscriptions from banking and demographic data, deployed with interactive Plotly insights.',
    highlights: [
      'Performed data cleaning, EDA, feature engineering, and feature selection using Pandas and NumPy.',
      'Trained and evaluated multiple classification models in Scikit-learn, deploying the top model at 86.1% accuracy.',
      'Built an interactive Streamlit interface with Plotly visualizations for real-time predictions.',
    ],
    tags: ['Python', 'Scikit-learn', 'Pandas', 'NumPy', 'Streamlit', 'Plotly'],
    githubUrl: 'https://github.com/unnati-web-0026/BankPredict_AI',
    liveDemoUrl: '', // Add your Streamlit Cloud URL here when ready
  },
  {
    id: 'smart-traffic',
    title: 'Smart Traffic Monitoring System',
    domain: 'cv',
    domainLabel: 'Computer Vision',
    highlight: 'YOLOv8 + 6 Plotly Charts',
    summary:
      'Real-time traffic analytics dashboard combining OpenCV, YOLOv8 object detection, and interactive Plotly charts to monitor congestion and vehicle movement.',
    highlights: [
      'Built multi-page Streamlit views for Live Monitoring, Traffic Analytics, Vehicle Detection, and Violation Audits.',
      'Integrated YOLO bounding-box detection overlays and confidence histograms on uploaded traffic imagery.',
      'Added configurable thresholds and multi-format report exports (CSV, PDF, Excel).',
    ],
    tags: ['Python', 'Streamlit', 'OpenCV', 'YOLOv8', 'Plotly'],
    githubUrl: 'https://github.com/unnati-web-0026/Smart_traffic_dashboard',
    liveDemoUrl: '', // Add your Streamlit Cloud URL here when ready
  },
  {
    id: 'faaabot-agent',
    title: 'FaauBot – Autonomous AI Telegram Assistant',
    domain: 'ai',
    domainLabel: 'AI Agents',
    highlight: 'Gemini Function Calling',
    summary:
      'Autonomous Telegram assistant powered by Google Gemini API and asyncio, featuring multi-turn memory, resilient model fallbacks, and real-time tool execution.',
    highlights: [
      'Integrated custom function calling for DuckDuckGo web search, OpenWeather forecasts, math parsing, and sandboxed file I/O.',
      'Implemented in-memory TTL caching and automated context trimming for low-latency multi-turn conversations.',
      'Deployed as a production background service on Render.',
    ],
    tags: ['Python', 'Gemini API', 'python-telegram-bot', 'asyncio', 'Render'],
    githubUrl: 'https://github.com/unnati-web-0026/FaauBot-agent',
    liveDemoUrl: '', // Add your Render / Telegram bot link here when ready
  },
  {
    id: 'sales-analytics-bi-dashboard',
    title: 'Sales Analytics & Business Intelligence Dashboard',
    domain: 'analytics',
    domainLabel: 'Data Analytics',
    highlight: 'Power BI + MS Excel',
    summary:
      'End-to-end sales analytics and BI solution built with MS Excel and Power BI Desktop, transforming 9,994 Superstore order records into a Star Schema model and multi-page interactive dashboards.',
    highlights: [
      'Cleaned and standardized 9,994 transactional records in MS Excel, fixing date formats and building Pivot Tables with reconciled revenue ($2.30M) and profit ($286.4K).',
      'Built a Star Schema data model (Fact_Sales and 4 dimension tables) in Power BI Desktop with Power Query ETL and time-intelligence DAX measures.',
      'Designed 4 interactive report pages (Executive Overview, Regional Sales Performance, Profitability Deep Dive, and Order Details drill-through) with synced slicers.',
    ],
    tags: ['Power BI', 'MS Excel', 'DAX', 'Power Query', 'Pivot Tables', 'Data Modeling'],
    githubUrl: 'https://github.com/unnati-web-0026/sales-analytics-bi-dashboard',
    liveDemoUrl: '', // Add your Power BI Service / live demo URL here when ready
  },
];

const CERTIFICATIONS_DATA = [
  {
    issuer: 'L&T EduTech',
    title: 'Machine Learning Fundamentals',
    description:
      'Covered supervised and unsupervised learning workflows, model evaluation metrics, and practical implementation with Python.',
  },
  {
    issuer: 'L&T EduTech',
    title: 'Python NLP Fundamentals: From Text Processing to Deep Learning',
    description:
      'Focused on text preprocessing, tokenization, feature extraction, and neural approaches for natural language processing.',
  },
];
