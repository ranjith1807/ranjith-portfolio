export const personalInfo = {
  name: 'Ranjith V',
  initials: 'RV',
  role: 'Full Stack Developer',
  tagline: 'Freelancer · React.js · Node.js',
  rotatingRoles: [
    'Full Stack Developer',
    'Freelance Product Builder',
    'React.js & Node.js Engineer',
    'Generative AI Integrator',
  ],
  location: 'Coimbatore, Tamil Nadu',
  email: 'v.ranjith9095490240@gmail.com',
  phone: '+91 8248307360',
  phoneHref: 'tel:+918248307360',
  status: 'Available for Full Stack & Freelance Roles',
  summary:
    'Full-Stack Developer with freelance and internship experience building responsive web applications and RESTful APIs using the MERN stack (MongoDB, Express.js, React.js, Node.js). Skilled in integrating Generative AI and LLM APIs and implementing secure JWT authentication flows, with strong fundamentals in Java, JavaScript, DSA, OOP, and cloud deployment.',
  shortLead:
    'Crafting responsive web applications, resilient Node.js RESTful APIs, and production Generative AI integrations across freelance and engineering roles.',
  socials: {
    github: 'https://github.com/ranjith1807',
    linkedin: 'https://www.linkedin.com/in/v-ranjith/',
    leetcode: 'https://leetcode.com/u/ran_jith_v/',
  },
};

export const techMarqueeItems = [
  'React.js',
  'Node.js',
  'Express.js',
  'MongoDB',
  'TypeScript',
  'JavaScript',
  'Redux Toolkit',
  'Tailwind CSS',
  'OpenAI API',
  'Claude API',
  'RAG Pipelines',
  'MCP Servers',
  'AWS EC2 & S3',
  'Docker',
  'MySQL',
  'Firebase',
  'Supabase',
  'Jest & Cypress',
];

export const impactMetrics = [
  {
    target: 3,
    suffix: '',
    decimals: 0,
    display: '3',
    label: 'Industry Roles',
    detail: 'Crockly Tech · Algo Analytics · Virtusa',
  },
  {
    target: 500,
    suffix: '+',
    decimals: 0,
    display: '500+',
    label: 'Concurrent Requests',
    detail: 'Optimized Node.js & Express.js APIs',
  },
  {
    target: 1,
    suffix: 'M+',
    decimals: 0,
    display: '1M+',
    label: 'Retail Records',
    detail: 'Automated Talend DI & MySQL ETL',
  },
  {
    target: 8.91,
    suffix: '',
    decimals: 2,
    display: '8.91',
    label: 'B.E. CSE CGPA',
    detail: 'Sri Eshwar College of Engineering',
  },
];

export const heroStackSnapshots = [
  {
    id: 'mern',
    label: 'MERN Stack',
    status: 'Production Ready',
    heading: 'End-to-End Web Architecture',
    description:
      'Responsive React.js + Redux Toolkit interfaces connected to validated Express.js RESTful APIs and MongoDB schemas.',
    metrics: [
      { k: 'Auth', v: 'JWT + RBAC' },
      { k: 'Throughput', v: '500+ reqs' },
      { k: 'Payments', v: 'PayPal SDK' },
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Tailwind CSS'],
  },
  {
    id: 'genai',
    label: 'GenAI & LLMs',
    status: 'API Integrated',
    heading: 'Applied Generative AI Systems',
    description:
      'Practical LLM integrations featuring OpenAI & Claude APIs, Retrieval-Augmented Generation (RAG), and MCP servers.',
    metrics: [
      { k: 'Providers', v: 'OpenAI · Claude' },
      { k: 'Patterns', v: 'RAG · MCP' },
      { k: 'Prompting', v: 'Context Tuning' },
    ],
    tags: ['OpenAI API', 'Claude API', 'RAG', 'MCP Servers', 'Prompt Engineering'],
  },
  {
    id: 'data',
    label: 'Cloud & Data',
    status: 'Validated ETL',
    heading: 'Cloud, DevOps & Data Pipelines',
    description:
      'Automated Talend DI & MySQL workflows processing 1M+ retail rows alongside AWS, Docker, and CI/CD deployment.',
    metrics: [
      { k: 'Scale', v: '1M+ Rows' },
      { k: 'Cloud', v: 'AWS EC2 / S3' },
      { k: 'Deploy', v: 'Vercel · Render' },
    ],
    tags: ['AWS', 'Docker', 'CI/CD', 'MySQL', 'Firebase', 'Supabase'],
  },
];

export const experiences = [
  {
    id: 'crockly-tech',
    index: '01',
    role: 'Freelance Full Stack Developer',
    company: 'Crockly Tech',
    period: 'Jan 2026 – Jun 2026',
    type: 'Freelance · Full Stack',
    highlights: [
      'Developed a responsive full-stack grocery application using React.js, featuring intuitive product catalogs, cart/checkout flows, and order management.',
      'Built Node.js and Express.js RESTful APIs with MongoDB for inventory CRUD operations, user carts, and real-time order status syncing.',
      'Implemented JWT authentication, Express.js validation middleware, and centralized error handling, delivering milestones on schedule using Postman and Git.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'JWT Auth', 'RESTful APIs', 'Postman'],
  },
  {
    id: 'algo-analytics',
    index: '02',
    role: 'Full Stack Intern',
    company: 'Algo Analytics',
    period: 'Jul 2025 – Oct 2025',
    type: 'Internship · Full Stack',
    highlights: [
      'Developed a responsive React.js interface for saving and searching bookmarks with faster link lookup.',
      'Built Node.js and Express.js RESTful APIs for CRUD operations and data syncing, supporting 500+ concurrent requests with optimized payload handling.',
      'Implemented JWT authentication, Express.js validation middleware, and centralized error handling, verifying endpoint reliability with Postman and Git workflows.',
    ],
    tags: ['React.js', 'Node.js', 'Express.js', 'RESTful APIs', 'JWT Auth', 'Git'],
  },
  {
    id: 'virtusa',
    index: '03',
    role: 'Data Engineer Intern',
    company: 'Virtusa',
    period: 'Jan 2023 – Apr 2023',
    type: 'Internship · Data Engineering',
    highlights: [
      'Built automated data pipelines using Talend DI and MySQL to process and validate 1M+ retail records across orders, customers, products, and returns.',
      'Automated data ingestion and transformation using relational joins, reducing manual data preparation time.',
      'Implemented data validation and error-reporting checks across 1M+ rows to generate sales and return summaries while maintaining data integrity.',
    ],
    tags: ['Talend DI', 'MySQL', 'ETL Pipelines', 'Relational Joins', 'Data Validation'],
  },
];

export const projects = [
  {
    id: 'tech-shop',
    number: '01',
    title: 'Tech Shop',
    subtitle: 'Full-Stack MERN E-Commerce Platform',
    previewType: 'ecommerce',
    summary:
      'Full-stack MERN e-commerce application engineered with MongoDB schemas, Redux Toolkit state management, PayPal SDK real-time checkout, and JWT role-based admin access.',
    bullets: [
      'Built a full-stack MERN e-commerce app with MongoDB schemas and Redux Toolkit state management.',
      'Developed a complete shopping cart flow and integrated the PayPal SDK for real-time order processing.',
      'Implemented JWT authentication with role-based access for admins to manage products, users, and orders.',
    ],
    architecture: [
      'Centralized Redux Toolkit slices managing catalog filtering, persistent cart state, auth sessions, and order tracking.',
      'Express.js RESTful API protected with JWT authentication middleware and role-based access guards for admin routes.',
      'Mongoose schemas modeling users, products, and order states integrated directly with PayPal SDK order confirmation.',
    ],
    stack: ['MongoDB', 'Express.js', 'Node.js', 'React.js', 'Redux Toolkit', 'Tailwind CSS', 'JWT'],
    githubUrl: 'https://github.com/ranjith1807/TechShop',
    liveUrl: 'https://tech-shop-bay.vercel.app/',
    accent: 'emerald',
  },
  {
    id: 'personal-finance-tracker',
    number: '02',
    title: 'Personal Finance Tracker',
    subtitle: 'Real-Time Analytics & Ledger App',
    previewType: 'finance',
    summary:
      'Full-stack React and Firebase finance tracker featuring Google authentication, protected routing, interactive Ant Design dashboards, and asynchronous CSV import/export.',
    bullets: [
      'Built a full-stack React and Firebase finance tracker with Google authentication and protected routing.',
      'Developed financial dashboards using Ant Design charts to visualize real-time income and spending trends.',
      'Implemented CSV import/export features for transaction management using asynchronous data processing.',
    ],
    architecture: [
      'Firebase Google OAuth paired with protected React routes guarding user-isolated financial ledgers.',
      'Real-time Firestore updates feeding Ant Design charts for live income, expense, and balance analytics.',
      'Non-blocking asynchronous CSV parsing and serialization pipeline for bulk transaction import and export.',
    ],
    stack: ['React.js', 'Firebase', 'Ant Design', 'Google Auth', 'Protected Routing', 'CSV Async'],
    githubUrl: 'https://github.com/ranjith1807/Personal-finance-tracker',
    liveUrl: 'https://personal-finance-tracker-zeta-amber.vercel.app/',
    accent: 'steel',
  },
];

export const skillCategories = [
  {
    id: 'languages',
    title: 'Languages',
    filterGroup: 'Core',
    icon: 'Code2',
    skills: ['JavaScript', 'Java', 'SQL', 'Python', 'TypeScript'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    filterGroup: 'Frontend',
    icon: 'Layout',
    skills: ['React.js', 'Redux Toolkit', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive UI/UX'],
  },
  {
    id: 'backend',
    title: 'Backend & APIs',
    filterGroup: 'Backend & Cloud',
    icon: 'Server',
    skills: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication'],
  },
  {
    id: 'cloud-db',
    title: 'Cloud & Databases',
    filterGroup: 'Backend & Cloud',
    icon: 'Database',
    skills: ['AWS (EC2, S3)', 'MongoDB', 'Mongoose', 'MySQL', 'Firebase', 'Supabase'],
  },
  {
    id: 'tools',
    title: 'Developer Tools & DevOps',
    filterGroup: 'DevOps & Tools',
    icon: 'Wrench',
    skills: ['Git', 'GitHub', 'Docker', 'CI/CD', 'Postman', 'Linux', 'Figma', 'Render', 'Vercel', 'Cursor'],
  },
  {
    id: 'genai',
    title: 'GenAI & LLMs',
    filterGroup: 'GenAI & LLMs',
    icon: 'Sparkles',
    skills: ['OpenAI API', 'Claude API', 'RAG', 'MCP Servers', 'Prompt Engineering', 'Context Management'],
  },
  {
    id: 'testing-cs',
    title: 'Testing & CS Fundamentals',
    filterGroup: 'Core',
    icon: 'ShieldCheck',
    skills: ['Cypress', 'Unit Testing', 'Jest', 'System Design', 'DSA', 'OOP'],
  },
];

export const skillFilterTabs = ['All', 'Frontend', 'Backend & Cloud', 'GenAI & LLMs', 'DevOps & Tools', 'Core'];

export const education = [
  {
    id: 'accio-job',
    institution: 'Accio Job',
    program: 'MERN Full Stack Development with GEN AI',
    period: 'Sep 2025 – Sep 2026',
    highlight: 'Full Stack & Gen AI Program',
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
    issuer: 'Anthropic Academy',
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
