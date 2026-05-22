import { Project, Skill, Experience, Education, Testimonial, User } from '@/types'
// Import projects directly from JSON file
import projectsData from '../../data/projects.json'

// Personal Information
export const userData: User = {
  name: 'Ali Raza',
  email: 'ali.raza@gmail.com',
  title: 'Senior AI/ML Engineer | Machine Learning & Data Science',
  bio: `Senior AI/ML engineer focused on end-to-end model development, deployment, and intelligent automation. Experienced in data pipelines, predictive analytics, NLP, and computer vision for production-grade systems.`,
  location: 'Pakistan',
  phone: '+923126912440', // Pakistan number
  phoneSecondary: '+92126912440', // Pakistan WhatsApp
  website: 'https://codcrafters.org',
  avatar: '/images/ali-raza.png',
  resume: '/resume.pdf',
  socialLinks: {
    github: 'https://github.com/aliraza',
    linkedin: 'https://www.linkedin.com/in/ali-raza',
    facebook: '#',
    instagram: '#',
    youtube: '#',
    whatsapp: '+923126912440',
  },
}

// Function to fetch projects - reads from API endpoint
export const fetchProjects = async (): Promise<Project[]> => {
  try {
    // Try to fetch from API first
    const response = await fetch('/api/projects', {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    })

    if (!response.ok) {
      throw new Error('Failed to fetch projects from API')
    }

    const projects = await response.json()
    return projects || []
  } catch (error) {
    console.error('Error fetching projects from API, using local data:', error)
    // Fallback to imported JSON data
    return projectsData as Project[]
  }
}

// Default projects fallback (for development/SSG)
const getDefaultProjects = (): Project[] => [
  {
    _id: "1",
    title: "Healthcare Predictive Analytics Platform - TechSolutions",
    description: "A healthcare analytics platform with predictive models for patient flow, resource planning, and operational optimization.",
    longDescription: "Developed a healthcare predictive analytics platform to improve operational planning, patient flow forecasting, and clinical resource allocation. The system integrates data pipelines, model serving, and monitoring to deliver reliable decision support for healthcare providers.",
    category: "healthcare-ai" as const,
    technologies: [
      "Python",
      "PostgreSQL",
      "PyTorch",
      "FastAPI",
      "MLflow",
      "Docker",
      "REST API"
    ],
    images: [
      "/images/background.png",
      "/images/background.png",
      "/images/background.png"
    ],
    liveUrl: "#",
    githubUrl: "#",
    featured: true,
    status: "completed" as const,
    startDate: "2023-01-01T00:00:00.000Z",
    endDate: "2023-06-30T00:00:00.000Z",
    client: "Multiple Healthcare Providers",
    metrics: {
      users: 500,
      performance: "99.9% uptime",
      uptime: "24/7",
      satisfaction: 4.8
    },
    challenges: [
      "Integration with existing hospital data systems",
      "Complex patient data modeling",
      "Multi-department workflow coordination",
      "Reliable model monitoring and alerts"
    ],
    solutions: [
      "Developed custom data and API integrations",
      "Implemented role-based access control",
      "Created automated model workflows",
      "Built real-time performance alerts"
    ]
  }
]

// Export the projects for SSG/fallback
export const featuredProjects: Project[] = projectsData as Project[]

// Skills Data
export const skills: Skill[] = [
  // Programming Languages
  { name: 'Python', category: 'programming', level: 'expert', experience: 4, projects: [], icon: '🐍' },
  { name: 'SQL', category: 'programming', level: 'expert', experience: 4, projects: [], icon: '📋' },
  { name: 'R', category: 'programming', level: 'advanced', experience: 3, projects: [], icon: '📄' },
  { name: 'Bash', category: 'programming', level: 'advanced', experience: 3, projects: [], icon: '💻' },

  // Frameworks & Libraries
  { name: 'PyTorch', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '🔥' },
  { name: 'TensorFlow', category: 'framework', level: 'advanced', experience: 3, projects: [], icon: '🔥' },
  { name: 'Scikit-learn', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '🧠' },
  { name: 'Hugging Face', category: 'framework', level: 'advanced', experience: 3, projects: [], icon: '🤖' },
  { name: 'XGBoost', category: 'framework', level: 'advanced', experience: 3, projects: [], icon: '📈' },
  { name: 'FastAPI', category: 'framework', level: 'advanced', experience: 3, projects: [], icon: '⚡' },

  // Databases
  { name: 'PostgreSQL', category: 'database', level: 'expert', experience: 4, projects: [], icon: '🐘' },
  { name: 'MongoDB', category: 'database', level: 'advanced', experience: 3, projects: [], icon: '🍃' },
  { name: 'MySQL', category: 'database', level: 'advanced', experience: 3, projects: [], icon: '🐬' },
  { name: 'Vector Databases', category: 'database', level: 'advanced', experience: 3, projects: [], icon: '🧭' },

  // Tools & Platforms
  { name: 'Git', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '📝' },
  { name: 'Docker', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🐳' },
  { name: 'MLflow', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🧪' },
  { name: 'Airflow', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🗂️' },
  { name: 'DVC', category: 'tool', level: 'advanced', experience: 2, projects: [], icon: '📦' },
  { name: 'Kubernetes', category: 'tool', level: 'advanced', experience: 2, projects: [], icon: '🧰' },
  { name: 'API Integration', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '🔗' },

  // Cloud
  { name: 'AWS', category: 'cloud', level: 'advanced', experience: 3, projects: [], icon: '☁️' },

  // Data Science & AI
  { name: 'Machine Learning', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '🤖' },
  { name: 'Deep Learning', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '🧠' },
  { name: 'NLP', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '💬' },
  { name: 'Computer Vision', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '📷' },
  { name: 'LLMs', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🧩' },
  { name: 'Generative AI', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '✨' },

  // Analytics & Experimentation
  { name: 'Data Visualization', category: 'design', level: 'advanced', experience: 3, projects: [], icon: '📊' },
  { name: 'Model Interpretability', category: 'design', level: 'advanced', experience: 3, projects: [], icon: '🔍' },
  { name: 'Experiment Design', category: 'design', level: 'advanced', experience: 3, projects: [], icon: '🧪' },
  { name: 'Feature Engineering', category: 'design', level: 'expert', experience: 4, projects: [], icon: '🧱' },

  // Business & Leadership
  { name: 'Problem Framing', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '🧭' },
  { name: 'Stakeholder Communication', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '🤝' },
  { name: 'Decision Support', category: 'soft-skill', level: 'advanced', experience: 3, projects: [], icon: '📈' },
  { name: 'Project Management', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '📋' },
  { name: 'Risk Assessment', category: 'soft-skill', level: 'advanced', experience: 3, projects: [], icon: '🛡️' },
  { name: 'Ethics & Governance', category: 'soft-skill', level: 'advanced', experience: 3, projects: [], icon: '⚖️' },
]

// Experience Data
export const experiences: Experience[] = [
  {
    company: 'Partsnord Europe AB',
    position: 'Senior AI/ML Engineer',
    description: 'Leading AI/ML initiatives for demand forecasting, inventory optimization, and decision-support analytics in enterprise operations.',
    startDate: new Date('2025-10-01'),
    current: true,
    location: 'Europe (Remote)',
    type: 'full-time',
    achievements: [
      'Led AI initiatives for inventory optimization and forecasting',
      'Developed ML pipelines for automotive parts demand planning',
      'Managed technical architecture and delivery teams',
      'Established ML best practices and monitoring'
    ],
    technologies: ['Python', 'PyTorch', 'PostgreSQL', 'FastAPI', 'Time Series Forecasting', 'MLOps']
  },
  {
    company: 'Hunter',
    position: 'AI/ML Consultant',
    description: 'Providing AI/ML consulting and delivery services focused on automation, model deployment, and system integration.',
    startDate: new Date('2025-12-01'),
    current: true,
    location: 'Remote',
    type: 'contract',
    achievements: [
      'Delivered AI/ML consulting services for enterprise clients',
      'Implemented ML solutions for automation and analytics',
      'Optimized data workflows through model-driven processes',
      'Provided technical leadership in AI delivery'
    ],
    technologies: ['Python', 'MLOps', 'Model Serving', 'Data Engineering', 'System Integration']
  },
  {
    company: 'Plectar',
    position: 'Data Analytics Specialist',
    description: 'Specialized in analytics modeling and dashboard delivery for real-time KPI tracking and decision support.',
    startDate: new Date('2025-12-01'),
    endDate: new Date('2026-01-31'),
    current: false,
    location: 'Remote',
    type: 'contract',
    achievements: [
      'Built analytics models and KPI dashboards',
      'Integrated multi-source data for reporting workflows',
      'Created user-friendly analytics interfaces for business users',
      'Delivered training on analytics workflows'
    ],
    technologies: ['Python', 'Data Analytics', 'Business Intelligence', 'Dashboarding', 'Data Integration']
  },
  {
    company: 'Sisters Code',
    position: 'AI Automation Delivery',
    description: 'Delivered an end-to-end AI automation project focused on data processing and decision support.',
    startDate: new Date('2025-10-01'),
    endDate: new Date('2025-10-31'),
    current: false,
    location: 'United States (Remote)',
    type: 'freelance',
    achievements: [
      'Completed end-to-end AI delivery from discovery to deployment',
      'Developed custom automation pipelines',
      'Successfully delivered project with client satisfaction',
      'Project delivered on schedule'
    ],
    technologies: ['Python', 'Data Pipelines', 'Automation', 'Model Integration', 'API Development']
  },
  {
    company: 'Cavi Consulting',
    position: 'AI Project Manager',
    description: 'Managed AI delivery programs focused on model development, deployment, and production monitoring.',
    startDate: new Date('2025-08-01'),
    endDate: new Date('2025-09-30'),
    current: false,
    location: 'Austria (Remote)',
    type: 'part-time',
    achievements: [
      'Successfully managed enterprise AI deliveries with measurable impact',
      'Led development teams in AI-powered automation',
      'Integrated AI services with operational systems',
      'Delivered long-running program successfully'
    ],
    technologies: ['Artificial Intelligence', 'AI Integration', 'Project Management', 'Python', 'Machine Learning', 'Neural Networks']
  },
  {
    company: 'Dispo Genius',
    position: 'AI Researcher',
    description: 'Developed and integrated AI services for real estate applications, improving operational efficiency and decision support.',
    startDate: new Date('2025-05-01'),
    endDate: new Date('2025-06-30'),
    current: false,
    location: 'United States (Remote)',
    type: 'freelance',
    achievements: [
      'Developed and integrated AI services for real estate applications, improving operational efficiency',
      'Collaborated with cross-functional teams to drive innovative solutions in AI for property management',
      'Contributed to the successful launch of multiple development projects, resulting in a 30% increase in client engagement'
    ],
    technologies: ['Python', 'AI/ML', 'FastAPI', 'Real Estate Tech', 'Model Integration', 'Property Management']
  },
  {
    company: 'TechSolutions',
    position: 'Chief Executive Officer',
    description: 'Led AI consulting and delivery, building intelligent systems, data platforms, and predictive analytics solutions for clients.',
    startDate: new Date('2025-04-01'),
    current: true,
    location: 'Pakistan (On-site)',
    type: 'freelance',
    achievements: [
      'Led AI project delivery for clients, ensuring measurable operational improvements',
      'Developed data-driven solutions tailored to client workflows',
      'Provided strategic guidance for AI adoption and automation',
      'Developed a healthcare analytics platform integrating records, appointments, billing, and inventory',
      'Delivered multi-platform solutions enabling data access for healthcare teams'
    ],
    technologies: ['Python', 'AI Strategy', 'Data Engineering', 'Predictive Analytics', 'Healthcare Analytics', 'Team Leadership']
  },
  {
    company: 'Upwork',
    position: 'AI/ML Engineer',
    description: 'Providing AI/ML development services as a freelance consultant, delivering production-grade models and data pipelines for clients across various industries.',
    startDate: new Date('2024-05-01'),
    current: true,
    location: 'Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Successfully completed 50+ AI/ML projects with 5-star ratings',
      'Specialized in model development, evaluation, and deployment',
      'Maintained 100% client satisfaction rate on all deliverables',
      'Delivered projects 15% faster than industry average'
    ],
    technologies: ['Python', 'Machine Learning', 'Model Evaluation', 'MLOps', 'API Development', 'Data Pipelines']
  },
  {
    company: 'Self-employed',
    position: 'ML Solutions Consultant',
    description: 'Led ML implementations and guided data systems development, focusing on scalable pipelines and model lifecycle management.',
    startDate: new Date('2023-03-01'),
    endDate: new Date('2025-04-30'),
    current: false,
    location: 'Punjab, Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Led ML implementations and provided guidance for data systems development',
      'Managed model iterations, updates, and monitoring',
      'Optimized processes and enhanced system efficiency',
      'Built workflow automation for operational data management'
    ],
    technologies: ['Python', 'Machine Learning', 'Data Pipelines', 'Process Optimization', 'System Integration', 'Model Monitoring']
  },
  {
    company: 'Self-employed',
    position: 'AI Instructor & Developer',
    description: 'Delivered AI training and built data-driven solutions to support business decision-making.',
    startDate: new Date('2022-06-01'),
    endDate: new Date('2023-03-31'),
    current: false,
    location: 'Punjab, Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Led the development and implementation of data-driven solutions to support client goals',
      'Delivered AI and data science training for practitioners',
      'Developed strong skills in project management and client collaboration',
      'Built a portfolio of ML experiments and prototypes'
    ],
    technologies: ['Python', 'Machine Learning', 'Data Science Training', 'Experimentation', 'Project Leadership', 'Client Collaboration']
  },
  {
    company: 'Self-employed',
    position: 'Founder',
    description: 'Founded a startup initiative focused on AI knowledge sharing and applied research collaboration.',
    startDate: new Date('2022-02-01'),
    endDate: new Date('2022-06-30'),
    current: false,
    location: 'Lahore, Punjab, Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Organized events that fostered collaboration and networking in applied AI',
      'Achieved a 30% increase in community participation through innovative outreach strategies',
      'Built a foundation for future AI initiatives'
    ],
    technologies: ['Community Building', 'AI Outreach', 'Event Management', 'Startup Leadership', 'Partnership Development']
  }
]

// Education Data
export const education: Education[] = [
  {
    institution: 'Punjab University College of Information Technology (PUCIT)',
    degree: 'Bachelor of Science',
    field: 'Software Engineering',
    startDate: new Date('2019-09-01'),
    endDate: new Date('2023-06-30'),
    current: false,
    achievements: [
      'Final Year Project: ICE AGE - Automated Deep Learning Framework for Glacier Monitoring',
      'Active member of programming societies',
      'Participated in multiple hackathons',
      'Maintained good academic standing',
      'Teaching Assistant for multiple courses'
    ],
    relevantCourses: [
      'Data Structures and Algorithms',
      'Database Systems',
      'Software Engineering',
      'Machine Learning',
      'Machine Learning',
      'Data Science'
    ]
  }
]

// Testimonials
export const testimonials = [
  {
    id: 1,
    name: "Marlo Renchor",
    position: "Business Owner",
    company: "USA",
    location: "United States",
    content: "Working with Ali and the TechSolutions team was seamless from start to finish. Their AI expertise transformed our operations, and the models they built were exactly what we needed. Professional, reliable, and highly skilled.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "Business Verified",
    projectDuration: "6 months",
    metrics: {
      projectSuccess: "100%",
      satisfaction: "5/5"
    }
  },
  {
    id: 2,
    name: "Philipp Liedl",
    position: "Team Lead",
    company: "Austria",
    location: "Austria",
    content: "Ausgezeichnete Arbeit! The AI implementation was exactly what we needed for our business. Ali's technical depth and attention to detail made all the difference. Professional, efficient, and truly impactful.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "LinkedIn Verified",
    projectDuration: "5 months",
    metrics: {
      systemEfficiency: "Excellent",
      satisfaction: "5/5"
    }
  },
  {
    id: 3,
    name: "Yuval Yasur",
    position: "Operations Manager",
    company: "Mexico",
    location: "Mexico",
    content: "Exceptional AI engineer with deep technical knowledge and a results-driven approach. Ali delivered robust ML systems that streamlined our workflows. His expertise in Python and model integration is outstanding.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "Business Verified",
    projectDuration: "7 months",
    metrics: {
      workflowImprovement: "Outstanding",
      satisfaction: "5/5"
    }
  },
  {
    id: 4,
    name: "Mejri Takwa",
    position: "SFC™",
    company: "Tunisia",
    location: "Tunisia",
    content: "Excellent travail avec des profils experimentes! Ali and his team are highly skilled professionals who truly understand AI and business automation. The solution they delivered improved our efficiency significantly.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b9c5d9b8?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "LinkedIn Verified",
    projectDuration: "6 months",
    metrics: {
      efficiencyGain: "Significant",
      satisfaction: "5/5"
    }
  },
  {
    id: 5,
    name: "Mohammad Eldeeb",
    position: "Business Owner",
    company: "Kuwait",
    location: "Kuwait",
    content: "Ali has exceptional knowledge in AI, analytics, and decision systems. He delivered a comprehensive intelligent automation solution that transformed our operations. I highly recommend him to anyone looking for a skilled, reliable AI engineer who delivers results.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "Business Verified",
    projectDuration: "8 months",
    metrics: {
      operationsTransformation: "Complete",
      satisfaction: "5/5"
    }
  },
  {
    id: 6,
    name: "Seanvino",
    position: "Digital Ventures",
    company: "Sweden",
    location: "Sweden",
    content: "Working with TechSolutions was a smooth and efficient experience. Their team delivered a high-quality AI system on time and within budget. Communication was excellent, and the final product exceeded our expectations.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "Google Verified",
    projectDuration: "5 months",
    metrics: {
      onTimeDelivery: "100%",
      satisfaction: "5/5"
    }
  },
  {
    id: 7,
    name: "Erik Lindström",
    position: "CTO",
    company: "Nordic Tech Solutions - Sweden",
    location: "Stockholm, Sweden",
    content: "Ali's technical excellence and deep understanding of ML systems are impressive. He delivered a real-time inference platform that handles our data processing needs flawlessly. The scalability and performance are outstanding. A true professional.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "Tech Enterprise Verified",
    projectDuration: "8 months",
    metrics: {
      performanceGain: "75%",
      satisfaction: "5/5"
    }
  },
  {
    id: 8,
    name: "Robert Martinez",
    position: "VP of Engineering",
    company: "American Software Solutions - USA",
    location: "San Francisco, USA",
    content: "Working with Ali has been exceptional. His expertise in AI and machine learning made him the perfect fit for our project. He built a sophisticated analytics platform that integrates seamlessly with our existing systems. Communication was clear, delivery was on time, and the quality exceeded expectations.",
    rating: 5,
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face&auto=format&q=80",
    verified: "Enterprise Verified",
    projectDuration: "7 months",
    metrics: {
      dataAccuracy: "99.5%",
      satisfaction: "5/5"
    }
  }
];

// Project categories for filtering
export const projectCategories = [
  { value: 'all', label: 'All Projects' },
  { value: 'ai-ml', label: 'AI & Machine Learning' },
  { value: 'data-science', label: 'Data Science' },
  { value: 'analytics', label: 'Analytics & BI' },
  { value: 'nlp', label: 'NLP & LLMs' },
  { value: 'computer-vision', label: 'Computer Vision' },
  { value: 'mlops', label: 'MLOps & Deployment' },
  { value: 'healthcare-ai', label: 'Healthcare AI' },
  { value: 'finance-ai', label: 'Financial AI' },
  { value: 'retail-ai', label: 'Retail AI' },
  { value: 'operations-ai', label: 'Operations AI' },
]

// Statistics
export const statistics = [
  { label: 'Projects Delivered', value: '50+', icon: '🚀' },
  { label: 'Happy Clients', value: '22+', icon: '😊' },
  { label: 'Client Satisfaction', value: '5/5', icon: '⭐' },
  { label: 'On-Time Delivery', value: '95%', icon: '⏰' },
  { label: 'AI Systems Delivered', value: '25+', icon: '💡' },
  { label: 'ML Pipelines Deployed', value: '40+', icon: '📊' },
  { label: 'Job Success Rate', value: '100%', icon: '🏆' },
];

// Client Satisfaction Metrics
export const clientSatisfactionMetrics = {
  overallSatisfaction: 5.0,
  projectDeliveryRate: '98%',
  onTimeDeliveryRate: '95%',
  clientRetentionRate: '92%',
  totalProjectsDelivered: 50,
  averageProjectDuration: '6.5 months',
  yearlyBreakdown: {
    2025: { projects: 12, satisfaction: 5.0, onTime: '100%' },
    2024: { projects: 20, satisfaction: 4.9, onTime: '98%' },
    2023: { projects: 12, satisfaction: 4.8, onTime: '96%' },
    2022: { projects: 6, satisfaction: 4.7, onTime: '94%' }
  }
}

// Statistics Data
export const stats = [
  { value: '50+', label: 'Projects Completed' },
  { value: '22+', label: 'Happy Clients' },
  { value: '20+', label: 'Countries Served' },
  { value: '5/5', label: 'Client Satisfaction' },
  { value: '4+', label: 'Years Experience' },
  { value: '100%', label: 'Job Success Rate' }
]

export const caseStudies = [
  {
    id: 1,
    title: "Healthcare Predictive Analytics Platform",
    subtitle: "Operational Intelligence for Healthcare Delivery",
    description: "A healthcare analytics platform that improves patient flow, resource planning, and operational efficiency through predictive modeling.",
    thumbnail: "/images/case-studies/hms-thumbnail.png",
    pdf: "/case-studies/HMS-CODCrafters.pdf",
    technologies: ["Python", "PyTorch", "PostgreSQL", "FastAPI", "MLflow"],
    features: [
      "Patient Flow Forecasting",
      "Resource Utilization Modeling",
      "Operational Risk Alerts",
      "Clinical Throughput Analytics",
      "Data Pipeline Automation",
      "Model Monitoring",
      "Decision Support Dashboards"
    ],
    highlights: [
      "End-to-end healthcare analytics workflow",
      "Unified operational data modeling",
      "Real-time decision support for care teams",
      "Model performance monitoring",
      "Comprehensive operational insights"
    ],
    duration: "3-4 months",
    teamSize: "3-4 developers",
    client: "Healthcare Institutions"
  },
  {
    id: 2,
    title: "Predictive Maintenance Operations",
    subtitle: "AI-Driven Workshop Intelligence",
    description: "A predictive maintenance platform for automotive service operations focused on demand planning and workflow optimization.",
    thumbnail: "/images/case-studies/car-repair-thumbnail.png",
    pdf: "/case-studies/Car-Repairing-Lab.pdf",
    technologies: ["Python", "Scikit-learn", "PostgreSQL", "FastAPI"],
    features: [
      "Failure Prediction Models",
      "Service Demand Forecasting",
      "Parts Optimization",
      "Operational Dashboards",
      "Automated Alerts",
      "Service History Modeling",
      "Workflow Intelligence"
    ],
    highlights: [
      "Efficient predictive maintenance workflows",
      "Real-time operational monitoring",
      "Automated alerts for service readiness",
      "Comprehensive asset history modeling",
      "Standardized quality assurance metrics"
    ],
    duration: "2-3 months",
    teamSize: "2-3 developers",
    client: "Automotive Repair Shops"
  },
  {
    id: 3,
    title: "Hospitality Demand Forecasting",
    subtitle: "Revenue and Occupancy Intelligence",
    description: "A hospitality analytics platform designed to forecast demand, optimize pricing, and improve occupancy planning.",
    thumbnail: "/images/case-studies/hotel-thumbnail.png",
    pdf: "/case-studies/Hotel-Management-CODCrafters.pdf",
    technologies: ["Python", "Time Series Forecasting", "PostgreSQL", "FastAPI"],
    features: [
      "Occupancy Forecasting",
      "Dynamic Pricing Insights",
      "Demand Trend Analysis",
      "Staffing Optimization",
      "Revenue Analytics",
      "Anomaly Detection",
      "Executive Dashboards"
    ],
    highlights: [
      "Accurate demand and revenue forecasting",
      "Real-time operational insights",
      "Automated anomaly detection",
      "Integrated data pipelines",
      "Executive-level reporting"
    ],
    duration: "4-5 months",
    teamSize: "3-4 developers",
    client: "Hospitality Industry"
  }
]

export const additionalCaseStudies = [
  {
    id: 4,
    title: "WordPress Portfolio",
    subtitle: "Professional WordPress Development Showcase",
    description: "Comprehensive WordPress development portfolio showcasing custom themes, plugins, and e-commerce solutions.",
    pdf: "/case-studies/Ali-Wordpress-Portfolio.pdf",
    technologies: ["WordPress", "PHP", "MySQL", "JavaScript", "CSS"],
    category: "Web Development"
  },
  {
    id: 5,
    title: "Shopify Portfolio",
    subtitle: "E-commerce Solutions & Store Development",
    description: "Professional Shopify development portfolio featuring custom themes, apps, and e-commerce optimization.",
    pdf: "/case-studies/Ali-Shopify-Developer-Portfolio.pdf",
    technologies: ["Shopify", "Liquid", "JavaScript", "CSS", "API Integration"],
    category: "E-commerce"
  },
  {
    id: 6,
    title: "Odoo  Portfolio",
    subtitle: "Enterprise Resource Planning Solutions",
    description: "Comprehensive Odoo development portfolio showcasing custom modules, ERP implementations, and business solutions.",
    pdf: "/case-studies/Ali-Odoo-Developer-Portfolio.pdf",
    technologies: ["Odoo", "Python", "PostgreSQL", "XML", "OWL", "JavaScript"],
    category: "ERP Development"
  }
] 