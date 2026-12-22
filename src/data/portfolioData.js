export const personalInfo = {
  name: 'Ranjith V',
  initials: 'RV',
  role: 'Full Stack Developer',
  tagline: 'React.js · Node.js · Gen AI',
  location: 'Coimbatore, Tamil Nadu',
  email: 'v.ranjith9095490240@gmail.com',
  phone: '+91 8248307360',
  phoneHref: 'tel:+918248307360',
  status: 'Open to Full Stack Roles',
  summary:
    'MERN Full Stack Developer with internship experience in building responsive web applications, RESTful APIs, and backend services using MongoDB, Express.js, React.js, and Node.js. Experienced in delivering end-to-end web solutions, integrating Generative AI and LLM APIs and implementing secure authentication flows, backed by a Computer Science degree and strong fundamentals in Java, JavaScript, DSA, OOP, ETL, and cloud deployment.',
  shortLead:
    'Building responsive React.js interfaces, low-latency Node.js APIs, and end-to-end MERN & Generative AI applications backed by strong CS and data engineering fundamentals.',
  socials: {
    github: 'https://github.com/ranjith1807',
    linkedin: 'https://linkedin.com/in/v-ranjith/',
    leetcode: 'https://leetcode.com/u/ran_jith_v/',
  },
};

export const impactMetrics = [
  {
    value: '500+',
    label: 'Concurrent Requests',
    detail: 'Under 200ms API latency at Algo Analytics',
  },
  {
    value: '1M+',
    label: 'Retail Records',
    detail: 'Automated ETL pipelines at Virtusa',
  },
  {
    value: '40%',
    label: 'Prep Time Saved',
    detail: 'Relational joins & record standardization',
  },
  {
    value: '99%',
    label: 'Data Integrity',
    detail: 'Validation & error-reporting checks',
  },
  {
    value: '8.91',
    label: 'B.E. CSE CGPA',
    detail: 'Sri Eshwar College of Engineering',
  },
];

export const experiences = [
  {
    id: 'algo-analytics',
    role: 'Full Stack Intern',
    company: 'Algo Analytics',
    period: 'July 2025 – Oct 2025',
    type: 'Internship · Full Stack',
    highlights: [
      'Developed a responsive React.js interface for saving, categorizing, and searching bookmarks with faster link lookup.',
      'Built Node.js backend logic and RESTful APIs for CRUD operations and data syncing, supporting 500+ concurrent requests under 200ms latency while reducing redundant payloads.',
    ],
    tags: ['React.js', 'Node.js', 'RESTful APIs', 'CRUD', 'Performance Optimization'],
  },
  {
    id: 'virtusa',
    role: 'Data Engineer Intern',
    company: 'Virtusa',
    period: 'Jan 2023 – Apr 2023',
    type: 'Internship · Data Engineering',
    highlights: [
      'Built automated data pipelines using Talend DI and MySQL to process and validate 1M+ retail records across orders, customers, products, and returns.',
      'Automated data ingestion and transformation workflows with relational joins and record standardization, cutting manual data preparation time by 40%.',
      'Implemented data validation and error-reporting checks across 1M+ rows to generate sales and return summaries while maintaining 99% data integrity.',
    ],
    tags: ['Talend DI', 'MySQL', 'ETL Pipelines', 'SQL', 'Data Validation'],
  },
];

export const projects = [
  {
    id: 'tech-shop',
    title: 'Tech Shop',
    subtitle: 'Full-Stack MERN E-Commerce Platform',
    previewType: 'ecommerce',
    summary:
      'End-to-end e-commerce web application featuring Redux Toolkit state management, complete cart and PayPal checkout flow, and role-based admin controls secured with JWT.',
    bullets: [
      'Built a full-stack web application using MERN with Redux Toolkit for state management.',
      'Developed a complete shopping cart flow and integrated the PayPal SDK for real-time order processing.',
      'Implemented JWT authentication with role-based access for admins to manage products, users, and orders.',
    ],
    architecture: [
      'Client state centralized with Redux Toolkit slices for catalog, cart, auth session, and order tracking.',
      'RESTful Express.js backend with JWT authentication middleware and role-based access guards for admin routes.',
      'MongoDB & Mongoose schemas modeling users, products, reviews, and order payment states with PayPal SDK integration.',
    ],
    stack: ['MongoDB', 'Express.js', 'Node.js', 'React.js', 'Redux Toolkit', 'Tailwind CSS', 'JWT', 'PayPal SDK'],
    // Replace with the exact repository & live deployment URLs when ready
    githubUrl: 'https://github.com/ranjith1807/TechShop',
    liveUrl: 'https://tech-shop-bay.vercel.app/',
    hasPlaceholderLinks: true,
    accent: 'blue',
  },
  {
    id: 'personal-finance-tracker',
    title: 'Personal Finance Tracker',
    subtitle: 'Real-Time Analytics & Budget Management App',
    previewType: 'finance',
    summary:
      'Full-stack React and Firebase finance dashboard with Google authentication, protected routes, interactive Ant Design trend charts, and async CSV import/export.',
    bullets: [
      'Built a full-stack React, Firebase finance tracker featuring secure Google authentication and protected routing.',
      'Developed financial dashboards using Ant Design charts to visualize real-time income and spending trends.',
      'Implemented CSV import/export features for transaction management using asynchronous data processing.',
    ],
    architecture: [
      'Firebase Authentication with Google OAuth paired with protected React routes guarding personal ledger views.',
      'Real-time Firestore sync feeding Ant Design charts for immediate income, expense, and balance trend visualization.',
      'Non-blocking asynchronous CSV parsing and serialization pipeline for bulk transaction import and export.',
    ],
    stack: ['React.js', 'Firebase', 'Ant Design', 'Google Auth', 'Protected Routing', 'CSV Async Processing'],
    githubUrl: 'https://github.com/ranjith1807/Personal-finance-tracker',
    liveUrl: 'https://personal-finance-tracker-zeta-amber.vercel.app/',
    hasPlaceholderLinks: true,
    accent: 'emerald',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Programming Languages',
    filterGroup: 'Core',
    icon: 'Code2',
    skills: ['JavaScript (ES6+)', 'TypeScript', 'Java', 'SQL', 'C', 'Python'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    filterGroup: 'Frontend',
    icon: 'Layout',
    skills: ['React.js', 'Next.js', 'Redux Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    filterGroup: 'Backend & DB',
    icon: 'Server',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication', 'Middleware'],
  },
  {
    id: 'databases',
    title: 'Databases',
    filterGroup: 'Backend & DB',
    icon: 'Database',
    skills: ['MongoDB', 'Mongoose', 'MySQL', 'Firebase', 'Supabase'],
  },
  {
    id: 'genai',
    title: 'Generative AI & LLM Integration',
    filterGroup: 'Gen AI & LLM',
    icon: 'Sparkles',
    skills: [
      'OpenAI API (Chat Completions)',
      'Claude API',
      'Retrieval-Augmented Generation (RAG)',
      'MCP Servers',
      'Prompt Engineering',
      'Context Management',
      'Fine-Tuning (Basic)',
    ],
  },
  {
    id: 'cloud',
    title: 'Cloud & Deployment',
    filterGroup: 'Cloud & DevOps',
    icon: 'Cloud',
    skills: ['AWS (EC2/S3/Basic)', 'Vercel', 'Render', 'Netlify', 'CI/CD'],
  },
  {
    id: 'tools',
    title: 'Developer Tools & DevOps',
    filterGroup: 'Cloud & DevOps',
    icon: 'Wrench',
    skills: [
      'Git',
      'GitHub',
      'Docker',
      'Postman',
      'Linux',
      'VS Code',
      'Figma',
      'Talend ETL',
      'Cypress',
      'GitHub Copilot',
    ],
  },
  {
    id: 'fundamentals',
    title: 'Core CS Fundamentals',
    filterGroup: 'Core',
    icon: 'Cpu',
    skills: ['Data Structures & Algorithms (DSA)', 'Object-Oriented Programming (OOP)'],
  },
];

export const skillFilterTabs = ['All', 'Frontend', 'Backend & DB', 'Gen AI & LLM', 'Cloud & DevOps', 'Core'];

export const education = [
  {
    id: 'accio-job',
    institution: 'Accio Job',
    program: 'MERN Full Stack Development with GEN AI',
    period: 'Sep 2025 – Oct 2026',
    highlight: 'Intensive Full Stack + Generative AI Program',
  },
  {
    id: 'sri-eshwar',
    institution: 'Sri Eshwar College of Engineering',
    program: 'Bachelor of Engineering in Computer Science',
    period: 'Aug 2019 – Apr 2023',
    highlight: 'CGPA: 8.91',
  },
  {
    id: 'vivek-vidyalaya-hsc',
    institution: 'Vivek Vidyalaya Matriculation',
    program: 'HSC (12th)',
    period: 'June 2017 – Mar 2019',
  },
  {
    id: 'vivek-vidyalaya-sslc',
    institution: 'Vivek Vidyalaya Matriculation',
    program: 'SSLC (10th)',
    period: 'June 2016 – Mar 2017',
  },
];

export const certifications = [
  {
    id: 'claude-api',
    title: 'Building with the Claude API',
    issuer: 'Claude Academy',
    tag: 'Gen AI',
  },
  {
    id: 'aws-cpe',
    title: 'AWS Cloud Practitioner Essentials',
    issuer: 'AWS',
    tag: 'Cloud',
  },
  {
    id: 'linux',
    title: 'Mastering Linux Fundamentals',
    issuer: 'Udemy',
    tag: 'Systems',
  },
];

