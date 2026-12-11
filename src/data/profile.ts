export const experience = [
  {
    role: 'AI Training Specialist (Freelance)',
    company: 'DataAnnotation',
    period: 'Jun 2026 – Aug 2026',
    location: 'Remote',
    bullets: [
      'Wrote and reviewed Python scripts and SQL queries as reference solutions used to train and evaluate AI model performance on technical tasks.',
      'Assessed model-generated code and written output against detailed rubrics, identifying logic errors, incorrect reasoning, and incomplete solutions, then documented why each response passed or failed.',
      'Produced structured training data and written feedback used to refine model behaviour, maintaining consistent quality standards across extended review sessions.',
      'Worked independently to project specifications, with every submission checked against acceptance criteria before approval.',
    ],
  },
  {
    role: 'Intern: Electrostatic Precipitator & Dust Collecting Maintenance Unit',
    company: 'PT. Semen Padang',
    period: 'Nov 2025 – May 2026',
    location: 'Padang, Indonesia',
    bullets: [
      'Developed a web-based Maintenance Service Order (MSO) application using Laravel to digitize ESP and dust collector maintenance, improving tracking and work assignment efficiency.',
      'Implemented CRUD operations, multi-role authentication (operator, technician, supervisor), and a performance dashboard displaying MTTR, MTBF, and equipment status.',
      'Gained deep understanding of industrial maintenance workflows and system integration with field requirements.',
    ],
  },
  {
    role: 'Intern: Statistics & Cryptography Department',
    company: 'Dinas Komunikasi dan Informatika (DISKOMINFO) Padang City',
    period: 'Jul 2024 – Oct 2024',
    location: 'Padang, Indonesia',
    bullets: [
      'Built a multi-vector attack detection system using Python to analyze server logs and detect 11 attack categories (SQL Injection, XSS, DoS, Brute Force, Path Traversal, etc.).',
      'Implemented regex pattern matching with URL decoding pipeline to detect encoded attack payloads in Apache/Nginx log formats.',
      'Developed behavioral anomaly detection based on IP profiling for automatic identification of Brute Force (>5 attempts) and DoS attacks (>100 requests).',
      'Automated the entire pipeline from raw log parsing to report generation using Pandas, producing structured CSV output for security team forensic analysis.',
    ],
  },
];

export const education = [
  {
    degree: 'Bachelor of Computer Science (S1)',
    institution: 'Universitas Negeri Padang',
    period: '2021 – 2025',
    detail:
      'Focus: Data Analysis, Machine Learning, and Statistics. Final Project: Lung Disease Detection System based on Deep Learning (DenseNet-169) for medical image classification.',
  },
];

export const certifications: { name: string; issuer: string; year: string }[] = [];

/* Three equal pillars. Data engineering is listed first and given the same
   weight as the other two - it is half the work and the site used to omit it. */
export const pillars = [
  {
    name: 'Data Engineering',
    blurb: 'Governed ingestion, orchestration and warehouse modelling.',
    items: ['Apache Airflow', 'Apache Kafka', 'Redpanda', 'Apache Spark', 'dbt', 'PostgreSQL', 'MongoDB', 'ClickHouse', 'DuckDB', 'MinIO', 'Pydantic data contracts', 'Docker Compose'],
  },
  {
    name: 'Machine Learning & AI',
    blurb: 'Modelling, interpretation and the audits that keep results honest.',
    items: ['TensorFlow', 'Keras', 'Scikit-learn', 'XGBoost', 'SHAP', 'DenseNet-169', 'NLP (Indonesian)', 'Anomaly detection', 'Recommender systems'],
  },
  {
    name: 'Analytics & Visualization',
    blurb: 'Turning modelled data into something a person can act on.',
    items: ['Tableau', 'Superset', 'Metabase', 'Streamlit', 'Plotly', 'Seaborn', 'Pandas', 'NumPy', 'SQL', 'Statistics'],
  },
];

