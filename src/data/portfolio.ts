import { Mail, MessageCircle, Briefcase, Code2 } from 'lucide-react';

export const PORTFOLIO_DATA = {
  personalInfo: {
    name: 'Muazam Ali',
    role: 'AI/ML Developer & Generative AI Engineer',
    location: 'Lahore, Pakistan',
    email: 'muazamalisarwarofficial@gmail.com',
    phone: '+92 326 8848703',
  },
  about: {
    text: "AI/ML developer and Computer Science student at the University of Education Lahore, building intelligent applications with Python, FastAPI, and Generative AI. My work spans LLMs, RAG pipelines, embeddings, semantic search, and computer vision. I developed Magic Fill, an AI-powered browser extension for intelligent form detection and automated form completion, and contributed to DocTalks and Ekkel Lens during my internship at Ekkel AI.",
    skills: [
      { label: 'Generative AI & LLMs', items: ['Generative AI', 'LLMs', 'RAG Pipelines', 'LLM Fine-tuning', 'Prompt Engineering', 'AI Agents'] },
      { label: 'Retrieval & Documents', items: ['Vector Databases', 'Embeddings', 'Semantic Search', 'OCR', 'Text Extraction', 'Intelligent Chunking'] },
      { label: 'Machine Learning', items: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'OpenCV', 'MediaPipe', 'TensorFlow', 'scikit-learn', 'Pandas', 'NumPy'] },
      { label: 'Backend & Tools', items: ['Python', 'FastAPI', 'REST APIs', 'Model Integration', 'SQL', 'Git/GitHub'] },
      { label: 'Software Development', items: ['Java', 'C++', 'JavaScript', 'React.js', 'Node.js', 'Firebase'] },
    ],
  },
  experience: [
    {
      company: 'NETSOL Technologies',
      role: 'AI/ML Trainee — NIAI x NAVTTC Program',
      duration: '09/2026 – 12/2026',
      location: 'Lahore',
      points: [
        'Developed Magic Fill, an AI-powered form-filling solution using LLMs, RAG pipelines, embeddings, and semantic search.',
        'Implemented intelligent field matching and contextual retrieval to automate personal information retrieval and form completion.',
        'Integrated AI models into applications with FastAPI and REST APIs.',
        'Practiced data preprocessing, feature engineering, model training, and evaluation through Python, Machine Learning, Deep Learning, and Generative AI projects.',
        'Explored NLP, Computer Vision, AI agents, and workflow automation through practical use cases.',
      ],
    },
    {
      company: 'Ekkel AI',
      role: 'AI/ML Engineering Intern',
      duration: '05/2026 – 08/2026',
      location: 'Lahore',
      points: [
        'Contributed to DocTalks and Ekkel Lens using Python, LLMs, and Generative AI.',
        'Implemented RAG, vector embeddings, semantic search, and prompt engineering for contextual information retrieval.',
        'Developed backend services with FastAPI, REST APIs, and third-party LLM integrations.',
        'Worked on document intelligence, OCR, text extraction, intelligent chunking, and context-aware retrieval pipelines.',
        'Explored Agentic AI, NLP, Computer Vision, and AI workflow automation.',
      ],
    },
    {
      company: 'Askari Colony Management (ACM)',
      role: 'Software Development Intern — ERP',
      duration: '09/2024 – 11/2024',
      location: 'Lahore (Askari 10)',
      points: [
        'Assisted in deploying an ERP complaint management system across 10+ residential offices, reducing manual request routing.',
        'Improved UI components and form workflows, contributing to an estimated 20% reduction in complaint handling response time.',
        'Collaborated with stakeholders to gather business requirements and validate ERP module integration.',
        'Executed debugging, system testing, and issue resolution cycles; resolved 15+ functional defects prior to go-live.',
        'Supported process automation initiatives to digitalize maintenance request handling, reducing paper-based coordination.'
      ]
    },
    {
      company: 'Minhaj University Lahore',
      role: 'CMS Development Intern — Backend',
      duration: '03/2025 – 05/2025',
      location: 'Lahore',
      points: [
        'Developed and automated 3+ backend modules for the university CMS, reducing manual workload by ~30%.',
        'Designed and implemented SQL-based database operations, improving data retrieval speed.',
        'Applied OOP principles and REST API design patterns to improve maintainability.',
        'Collaborated in a cross-functional Agile team to test, debug, and deploy new features.',
        'Performed system performance analysis and code optimization, resolving bottlenecks.'
      ]
    }
  ],
  education: [
    {
      degree: 'ICS With Physics',
      school: 'Lahore College Boys Guldasht Town',
      duration: '01/2021 – 12/2022',
      location: 'Lahore',
      cgpa: '',
      description: ''
    },
    {
      degree: 'Associate Degree in Computer Science',
      school: 'Minhaj University Lahore',
      duration: '04/2023 – 07/2025',
      location: 'Lahore',
      cgpa: '3.74',
      description: 'Gold Medalist'
    },
    {
      degree: 'BS Computer Science (7th Semester)',
      school: 'University of Education Lahore',
      duration: '',
      location: 'Lahore',
      cgpa: '3.53',
      description: 'Studying Bachelor of Science in Computer Science with a strong foundation in programming, software development, and problem-solving. Gained practical experience through academic projects and hands-on laboratory work.'
    }
  ],
  aiProjects: [
    {
      name: 'Magic Fill',
      context: 'Developed during the NIAI x NAVTTC program',
      description: 'AI-powered browser extension for intelligent form detection, semantic field matching, and automated form completion. Uses contextual retrieval to connect personal information with the right form fields.',
      technologies: ['Python', 'FastAPI', 'LLMs', 'RAG', 'Embeddings', 'Semantic Search'],
      sourceUrl: 'https://github.com/muazamalisarwar/Magic_Fill-personal-information-memory-',
    },
    {
      name: 'DocTalks & Ekkel Lens',
      context: 'Internship contributions · Ekkel AI',
      description: 'Contributed to AI-powered solutions using Python, LLMs, and Generative AI. Work included document intelligence, OCR, text extraction, intelligent chunking, and context-aware retrieval pipelines.',
      technologies: ['Generative AI', 'RAG', 'OCR', 'FastAPI', 'Vector Embeddings'],
      sourceUrl: '',
    },
  ],
  projects: [
    {
      number: '01',
      category: 'Java · OOP · MySQL',
      name: 'Bank Management System',
      liveUrl: 'https://github.com/muazamalisarwar/Bank-Management',
      col1Image1: '/projects/bank_management.png',
      col1Image2: '/projects/bank_management.png',
      col2Image: '/projects/bank_management.png',
    },
    {
      number: '02',
      category: 'Python · MySQL',
      name: 'CRM System',
      liveUrl: 'https://github.com/muazamalisarwar/CRM',
      col1Image1: '/projects/crm_system.png',
      col1Image2: '/projects/crm_system.png',
      col2Image: '/projects/crm_system.png',
    },
    {
      number: '03',
      category: 'Java · OpenCV · AI',
      name: 'Gender and Age Detection',
      liveUrl: 'https://github.com/muazamalisarwar/Gender-and-Age-Detection',
      col1Image1: '/projects/gender_age_ai.png',
      col1Image2: '/projects/gender_age_ai.png',
      col2Image: '/projects/gender_age_ai.png',
    },
    {
      number: '04',
      category: 'Python · NLP · Automation',
      name: 'Virtual Assistant',
      liveUrl: 'https://github.com/muazamalisarwar/groot',
      col1Image1: '/projects/virtual_assistant.png',
      col1Image2: '/projects/virtual_assistant.png',
      col2Image: '/projects/virtual_assistant.png',
    },
    {
      number: '05',
      category: 'Node.js · Security',
      name: 'Node.js Security Project',
      liveUrl: 'https://github.com/muazamalisarwar/nodejs-goof',
      col1Image1: '/projects/nodejs_security.png',
      col1Image2: '/projects/nodejs_security.png',
      col2Image: '/projects/nodejs_security.png',
    },
  ],
  services: [
    { number: '01', title: 'Generative AI Applications', description: 'Integrating LLMs, prompt engineering, and AI agents into practical applications and automated workflows.' },
    { number: '02', title: 'RAG & Semantic Search', description: 'Building retrieval pipelines with embeddings, vector databases, and contextual search to connect applications with relevant information.' },
    { number: '03', title: 'Document Intelligence', description: 'Combining OCR, text extraction, intelligent chunking, and retrieval to make documents useful in AI-powered applications.' },
    { number: '04', title: 'Machine Learning & Vision', description: 'Working across preprocessing, feature engineering, model training, and evaluation, with computer vision applications using OpenCV and MediaPipe.' },
    { number: '05', title: 'AI Backend Development', description: 'Building Python and FastAPI services, REST APIs, and model integrations that connect AI capabilities with usable products.' },
    { number: '06', title: 'Workflow Automation', description: 'Automating repetitive tasks with intelligent field matching, contextual retrieval, and AI-powered form completion.' },
  ],
  certifications: [
    { name: 'NAVTTC NIAI @ NETSOL', issuer: 'NIAI x NAVTTC · NETSOL Technologies' },
    { name: 'AI Fluency Framework & Foundations', issuer: 'Anthropic', image: '/certificates/AI Fluency Framework & Foundations_By Anthropic.png' },
    { name: 'Fundamentals of Machine Learning', issuer: 'Saylor Academy', image: '/certificates/Fundamentals of Machine Learning.png' },
    { name: 'Claude Platform 101', issuer: 'Anthropic', image: '/certificates/Claude Platform 101_By Anthropic.png' },
    { name: 'Generative AI Introduction', issuer: 'Microsoft', image: '/certificates/Generative Ai Introduction.png' },
    { name: 'Building with Artificial Intelligence', issuer: 'Saylor Academy', image: '/certificates/Building with Artificial Intelligence.png' },
    { name: 'Python Essentials 1 & 2', issuer: 'FreeCodeCamp' },
    { name: 'Summarize and simplify information with 365 Copilot', issuer: 'Microsoft', image: '/certificates/Summarize and simplify information with 365 Copilot.png' },
    { name: 'Elementary Data Structures', issuer: 'Saylor Academy', image: '/certificates/Elementary Data Structures By Saylor Academy.png' },
    { name: 'Prompt Engineering for ChatGPT', issuer: 'Coursera' },
    { name: 'Web Development - Advanced CSS3 Selectors', issuer: 'Online Course', image: '/certificates/Web Development - Advanced CSS3 Selectors and.png' },
    { name: 'Advance SQL Hard Certification', issuer: 'Skill Certify', image: '/certificates/Advance Sql Devloper Certification.png' },
    { name: 'Agents and Workflows', issuer: 'OpenAI', image: '/certificates/Agents And WorkFlows-Open ai.png' },
    { name: 'C++ Essentials 1 & 2', issuer: 'FreeCodeCamp' },
    { name: 'Software Development Lifecycle (SDLC)', issuer: 'Coursera' },
    { name: 'Web Development Fundamentals', issuer: 'IBM SkillsBuild' },
    { name: 'Introduction to Networks (CCNA 1)', issuer: 'Cisco Networking Academy' },
    { name: 'Pitman International & Global Training Centres-English', issuer: 'Year: 2024' },
  ],
  contact: [
    {
      icon: Mail,
      label: 'Email',
      value: 'muazamalisarwarofficial@gmail.com',
      href: 'mailto:muazamalisarwarofficial@gmail.com',
    },
    {
      icon: MessageCircle,
      label: 'Phone / WhatsApp',
      value: '+92 326 8848703',
      href: 'tel:+923268848703',
    },
    {
      icon: Briefcase,
      label: 'LinkedIn',
      value: 'LinkedIn Profile',
      href: 'https://www.linkedin.com/in/muazam-ali-212b5431b/',
    },
    {
      icon: Code2,
      label: 'GitHub',
      value: 'GitHub Profile',
      href: 'https://github.com/muazamalisarwar',
    },
  ]
};
