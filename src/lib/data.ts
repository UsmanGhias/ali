import { Project, Skill, Experience, Education, Testimonial, User } from '@/types'
// Import projects directly from JSON file
import projectsData from '../../data/projects.json'

// Personal Information
export const userData: User = {
  name: 'Ali Raza',
  email: 'ali.raza@gmail.com',
  title: 'Full Stack Developer | Software Engineer',
  bio: `Full Stack Developer and Software Engineer with expertise in web development, modern frameworks, and building scalable applications. Passionate about creating innovative solutions using cutting-edge technologies.`,
  location: 'Pakistan',
  phone: '+92XXXXXXXXXX', // Pakistan number
  phoneSecondary: '+92XXXXXXXXXX', // Pakistan WhatsApp
  website: '#',
  avatar: '/images/me.png',
  resume: '/resume.pdf',
  socialLinks: {
    github: 'https://github.com/aliraza',
    linkedin: 'https://www.linkedin.com/in/ali-raza',
    facebook: '#',
    instagram: '#',
    youtube: '#',
    whatsapp: '#',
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
    title: "Hospital Management System - TechSolutions",
    description: "A comprehensive hospital management system with 50+ custom modules including patient management, appointment scheduling, billing, pharmacy, laboratory, and inventory management.",
    longDescription: "Developed a complete Hospital Management System using Odoo framework with 50+ custom modules. The system includes patient registration, appointment scheduling, doctor management, billing system, pharmacy management, laboratory integration, inventory tracking, and comprehensive reporting. This solution streamlines hospital operations, improves patient care, and reduces administrative overhead by 60%.",
    category: "odoo" as const,
    technologies: [
      "Odoo 16",
      "Python",
      "PostgreSQL",
      "XML",
      "JavaScript",
      "OWL Framework",
      "QWeb Templates",
      "REST API"
    ],
    images: [
      "/images/background.png",
      "/images/background.png",
      "/images/background.png"
    ],
    liveUrl: "#",
    githubUrl: "https://github.com/AliGhias/hospital-management-odoo",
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
      "Integration with existing hospital systems",
      "Complex patient data management",
      "Multi-department workflow coordination",
      "Real-time inventory tracking"
    ],
    solutions: [
      "Developed custom API integrations",
      "Implemented role-based access control",
      "Created automated workflow systems",
      "Built real-time inventory alerts"
    ]
  }
]

// Export the projects for SSG/fallback
export const featuredProjects: Project[] = projectsData as Project[]

// Skills Data
export const skills: Skill[] = [
  // Programming Languages
  { name: 'Python', category: 'programming', level: 'expert', experience: 4, projects: [], icon: '🐍' },
  { name: 'JavaScript', category: 'programming', level: 'expert', experience: 4, projects: [], icon: '🟨' },
  { name: 'TypeScript', category: 'programming', level: 'expert', experience: 4, projects: [], icon: '🔷' },
  { name: 'Java', category: 'programming', level: 'advanced', experience: 3, projects: [], icon: '☕' },
  { name: 'PHP', category: 'programming', level: 'advanced', experience: 4, projects: [], icon: '🐘' },
  { name: 'XML', category: 'programming', level: 'expert', experience: 4, projects: [], icon: '📄' },
  { name: 'JSON', category: 'programming', level: 'expert', experience: 4, projects: [], icon: '📋' },
  
  // Frameworks & Libraries
  { name: 'React', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '⚛️' },
  { name: 'Next.js', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '▲' },
  { name: 'Node.js', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '🟢' },
  { name: 'Django', category: 'framework', level: 'advanced', experience: 3, projects: [], icon: '🎯' },
  { name: 'Express.js', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '🚀' },
  { name: 'Odoo', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '🔧' },
  { name: 'Flutter', category: 'framework', level: 'advanced', experience: 3, projects: [], icon: '📱' },
  { name: 'OWL (Odoo Web Library)', category: 'framework', level: 'expert', experience: 4, projects: [], icon: '🦉' },
  
  // Databases
  { name: 'MongoDB', category: 'database', level: 'expert', experience: 4, projects: [], icon: '🍃' },
  { name: 'PostgreSQL', category: 'database', level: 'expert', experience: 4, projects: [], icon: '🐘' },
  { name: 'MySQL', category: 'database', level: 'advanced', experience: 4, projects: [], icon: '🐬' },
  
  // Tools & Technologies
  { name: 'Git', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '📝' },
  { name: 'Docker', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🐳' },
  { name: 'AWS', category: 'cloud', level: 'advanced', experience: 3, projects: [], icon: '☁️' },
  { name: 'DevOps', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🔄' },
  { name: 'Shopify', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '🛍️' },
  { name: 'WordPress', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '📝' },
  { name: 'API Integration', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '🔗' },
  { name: 'XML-RPC', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '🔌' },
  
  // Data Science & AI
  { name: 'Machine Learning', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🤖' },
  { name: 'Deep Learning', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🧠' },
  { name: 'TensorFlow', category: 'framework', level: 'advanced', experience: 3, projects: [], icon: '🔥' },
  { name: 'Pandas', category: 'tool', level: 'expert', experience: 4, projects: [], icon: '🐼' },
  { name: 'AI Engineering', category: 'tool', level: 'advanced', experience: 3, projects: [], icon: '🤖' },
  
  // Design & UI/UX
  { name: 'Tailwind CSS', category: 'design', level: 'expert', experience: 4, projects: [], icon: '🎨' },
  { name: 'Figma', category: 'design', level: 'advanced', experience: 3, projects: [], icon: '🎨' },
  { name: 'HTML5', category: 'design', level: 'expert', experience: 4, projects: [], icon: '🌐' },
  { name: 'CSS3', category: 'design', level: 'expert', experience: 4, projects: [], icon: '🎨' },
  
  // Blockchain & Crypto
  { name: 'Solidity', category: 'blockchain', level: 'advanced', experience: 3, projects: [], icon: '⟠' },
  { name: 'Smart Contracts', category: 'blockchain', level: 'advanced', experience: 3, projects: [], icon: '📜' },
  { name: 'Web3.js', category: 'blockchain', level: 'advanced', experience: 3, projects: [], icon: '🌐' },
  { name: 'Ethereum', category: 'blockchain', level: 'advanced', experience: 3, projects: [], icon: '💎' },
  { name: 'DeFi Development', category: 'blockchain', level: 'advanced', experience: 2, projects: [], icon: '🏦' },
  { name: 'NFT Development', category: 'blockchain', level: 'advanced', experience: 2, projects: [], icon: '🖼️' },
  { name: 'Crypto Trading Bots', category: 'blockchain', level: 'advanced', experience: 2, projects: [], icon: '🤖' },
  { name: 'Token Development', category: 'blockchain', level: 'advanced', experience: 3, projects: [], icon: '🪙' },
  { name: 'Polygon', category: 'blockchain', level: 'advanced', experience: 2, projects: [], icon: '🔷' },
  { name: 'Hardhat', category: 'blockchain', level: 'advanced', experience: 2, projects: [], icon: '⛑️' },
  { name: 'MetaMask Integration', category: 'blockchain', level: 'advanced', experience: 3, projects: [], icon: '🦊' },
  { name: 'IPFS', category: 'blockchain', level: 'intermediate', experience: 2, projects: [], icon: '📂' },
  
  // 3D Design & Modeling
  { name: 'Blender', category: 'design', level: 'advanced', experience: 3, projects: [], icon: '🎨' },
  { name: '3D Modeling', category: 'design', level: 'advanced', experience: 3, projects: [], icon: '📐' },
  { name: '3D Animation', category: 'design', level: 'intermediate', experience: 2, projects: [], icon: '🎬' },
  { name: 'Unity 3D', category: 'design', level: 'intermediate', experience: 2, projects: [], icon: '🎮' },
  
  // Business Services
  { name: 'Business Analysis', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '📊' },
  { name: 'Project Management', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '📋' },
  { name: 'Client Relations', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '🤝' },
  { name: 'Technical Consulting', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '💼' },
  
  // Soft Skills
  { name: 'Leadership', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '👑' },
  { name: 'Communication', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '💬' },
  { name: 'Problem Solving', category: 'soft-skill', level: 'expert', experience: 4, projects: [], icon: '🧩' },
]

// Experience Data
export const experiences: Experience[] = [
  {
    company: 'Partsnord Europe AB',
    position: 'Senior Odoo Developer',
    description: 'Senior Odoo Developer specializing in enterprise-level Odoo implementations and custom module development. Leading development teams in complex ERP solutions.',
    startDate: new Date('2025-10-01'),
    current: true,
    location: 'Europe (Remote)',
    type: 'full-time',
    achievements: [
      'Leading enterprise-level Odoo implementations',
      'Developing custom Odoo modules for automotive parts industry',
      'Managing technical architecture and development teams',
      'Ensuring best practices in Odoo development'
    ],
    technologies: ['Odoo', 'Python', 'PostgreSQL', 'XML', 'JavaScript', 'OWL Framework', 'Enterprise Solutions']
  },
  {
    company: 'Hunter',
    position: 'Odoo Expert',
    description: 'Providing expert Odoo consultation and development services. Specializing in Odoo ERP customization and integration solutions.',
    startDate: new Date('2025-12-01'),
    current: true,
    location: 'Remote',
    type: 'contract',
    achievements: [
      'Delivering expert Odoo consultation services',
      'Implementing custom Odoo solutions for diverse clients',
      'Optimizing business processes through Odoo ERP',
      'Providing technical leadership in Odoo projects'
    ],
    technologies: ['Odoo', 'ERP Development', 'Python', 'PostgreSQL', 'System Integration', 'Business Process Optimization']
  },
  {
    company: 'Plectar',
    position: 'Odoo Spreadsheets Specialist',
    description: 'Specialized in Odoo Spreadsheets module development and implementation. Focused on creating advanced spreadsheet solutions within Odoo ERP.',
    startDate: new Date('2025-12-01'),
    endDate: new Date('2026-01-31'),
    current: false,
    location: 'Remote',
    type: 'contract',
    achievements: [
      'Developed advanced Odoo Spreadsheets solutions',
      'Implemented custom spreadsheet integrations with Odoo modules',
      'Created user-friendly spreadsheet interfaces for data analysis',
      'Delivered comprehensive training on Odoo Spreadsheets functionality'
    ],
    technologies: ['Odoo', 'Odoo Spreadsheets', 'Python', 'JavaScript', 'Data Analysis', 'Excel Integration']
  },
  {
    company: 'Sisters Code',
    position: 'Odoo Web Development',
    description: 'Odoo Web Development and Complete from start to an End Odoo Implementation. Alhamdulillah Project Success - Odoo Web Development.',
    startDate: new Date('2025-10-01'),
    endDate: new Date('2025-10-31'),
    current: false,
    location: 'United States (Remote)',
    type: 'freelance',
    achievements: [
      'Completed full Odoo implementation from start to end',
      'Developed custom Odoo web modules',
      'Successfully delivered project with client satisfaction',
      'Alhamdulillah Project Success'
    ],
    technologies: ['Odoo', 'Web Development', 'Python', 'PostgreSQL', 'XML', 'JavaScript', 'OWL Framework']
  },
  {
    company: 'Cavi Consulting',
    position: 'Odoo Project Manager',
    description: 'Senior Odoo Project Manager and Developer - Managing Odoo with AI. Alhamdulillah Long Project Success - Odoo with AI Integration and Development.',
    startDate: new Date('2025-08-01'),
    endDate: new Date('2025-09-30'),
    current: false,
    location: 'Austria (Remote)',
    type: 'part-time',
    achievements: [
      'Successfully managed enterprise Odoo implementations with AI integration',
      'Led development teams in AI-powered Odoo solutions',
      'Integrated artificial intelligence with Odoo ERP systems',
      'Alhamdulillah Long Project Success'
    ],
    technologies: ['Odoo', 'Artificial Intelligence', 'AI Integration', 'Project Management', 'Python', 'Machine Learning', 'Neural Networks']
  },
  {
    company: 'Dispo Genius',
    position: 'AI Researcher',
    description: 'Developed and integrated APIs for real estate applications, enhancing user experience and operational efficiency. Collaborated with cross-functional teams to drive innovative solutions in AI for property management.',
    startDate: new Date('2025-05-01'),
    endDate: new Date('2025-06-30'),
    current: false,
    location: 'United States (Remote)',
    type: 'freelance',
    achievements: [
      'Developed and integrated APIs for real estate applications, enhancing user experience and operational efficiency',
      'Collaborated with cross-functional teams to drive innovative solutions in AI for property management',
      'Contributed to the successful launch of multiple development projects, resulting in a 30% increase in client engagement'
    ],
    technologies: ['Python', 'AI/ML', 'FastAPI', 'Real Estate Tech', 'API Development', 'Property Management']
  },
  {
    company: 'TechSolutions',
    position: 'Chief Executive Officer',
    description: 'Led the implementation of ERP systems for clients, ensuring seamless integration and increased operational efficiency. Developed custom web and mobile applications tailored to meet clients specific business needs. Provided expert business consultancy services to help clients shift their operations online and maximize their online presence.',
    startDate: new Date('2025-04-01'),
    current: true,
    location: 'Pakistan (On-site)',
    type: 'freelance',
    achievements: [
      'Led the implementation of ERP systems for clients, ensuring seamless integration and increased operational efficiency',
      'Developed custom web and mobile applications tailored to meet clients specific business needs',
      'Provided expert business consultancy services to help clients shift their operations online and maximize their online presence',
      'Developed Hospital Management System (HMS) with 50+ apps integrating patient records, appointments, billing, and inventory',
      'Created web-based, desktop-web, and mobile-based solutions improving healthcare service quality'
    ],
    technologies: ['Odoo', 'MERN Stack', 'Python', 'ERP Systems', 'Business Consulting', 'Hospital Management Systems', 'Team Leadership']
  },
  {
    company: 'Upwork',
    position: 'Senior Odoo Developer',
    description: 'Providing expert Odoo development services as a freelance consultant, delivering high-quality ERP solutions for clients across various industries.',
    startDate: new Date('2024-05-01'),
    current: true,
    location: 'Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Successfully completed 20+ Odoo projects with 5-star ratings',
      'Specialized in custom module development and ERP integrations',
      'Maintained 100% client satisfaction rate on all deliverables',
      'Delivered projects 15% faster than industry average'
    ],
    technologies: ['Odoo 15/16/17', 'Python', 'OWL Framework', 'XML-RPC', 'PostgreSQL', 'ERP Consulting']
  },
  {
    company: 'Self-employed',
    position: 'Odoo Implementor',
    description: 'Led Odoo Implementations and provided guidance for management systems development, handling all versions and updates. Accomplished numerous milestones in optimizing processes and enhancing system efficiency.',
    startDate: new Date('2023-03-01'),
    endDate: new Date('2025-04-30'),
    current: false,
    location: 'Punjab, Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Led Odoo Implementations and provided guidance for management systems development',
      'Successfully handled all Odoo versions and updates',
      'Accomplished numerous milestones in optimizing processes and enhancing system efficiency',
      'Developed Complete Workshop module with complete workflow for car repair management'
    ],
    technologies: ['Odoo', 'Python', 'ERP Implementation', 'Process Optimization', 'System Integration', 'Workshop Management']
  },
  {
    company: 'Self-employed',
    position: 'Instructor & WP Developer',
    description: 'Led the development and implementation of innovative solutions to drive business growth and client success. Achieved a significant increase in revenue through strategic planning and execution of projects. Developed strong skills in business development, project management, and client relationship building.',
    startDate: new Date('2022-06-01'),
    endDate: new Date('2023-03-31'),
    current: false,
    location: 'Punjab, Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Led the development and implementation of innovative solutions to drive business growth and client success',
      'Achieved a significant increase in revenue through strategic planning and execution of projects',
      'Developed strong skills in business development, project management, and client relationship building',
      'Created comprehensive WordPress development portfolio'
    ],
    technologies: ['WordPress', 'PHP', 'Program Creation', 'Software Construction', 'Application Engineering', 'Start-up Leadership']
  },
  {
    company: 'Self-employed',
    position: 'Founder',
    description: 'Founded a startup and organized multiple events that fostered collaboration and networking among peers. Achieved a 30% increase in community participation through innovative outreach strategies.',
    startDate: new Date('2022-02-01'),
    endDate: new Date('2022-06-30'),
    current: false,
    location: 'Lahore, Punjab, Pakistan (Remote)',
    type: 'freelance',
    achievements: [
      'Founded a startup and organized multiple events that fostered collaboration and networking among peers',
      'Achieved a 30% increase in community participation through innovative outreach strategies',
      'Built strong foundation for future entrepreneurial endeavors'
    ],
    technologies: ['Startup Leadership', 'Event Management', 'Community Building', 'Networking', 'Business Development']
  }
]

// Education Data
export const education: Education[] = [
  {
    institution: 'Quantic School of Business and Technology',
    degree: 'Master of Science in Software Engineering',
    field: 'Software Engineering',
    startDate: new Date('2024-09-01'),
    current: true,
    achievements: [
      'Currently pursuing MSSE degree',
      'Focus on advanced software engineering practices',
      'Business and technology integration',
      'Global perspective on software development'
    ],
    relevantCourses: [
      'Advanced Software Architecture',
      'Business Technology Strategy',
      'Leadership in Technology',
      'Global Software Development'
    ]
  },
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
      'Web Development',
      'Mobile App Development'
    ]
  }
]

// Testimonials
export const testimonials = [
  {
    id: 1,
    name: "Marlo Renchor",
    position: "Business Owner",
    company: "USA 🇺🇸",
    location: "United States",
    content: "Working with Ali and the TechSolutions team was seamless from start to finish. Their Odoo expertise transformed our operations, and the custom modules they built were exactly what we needed. Professional, reliable, and highly skilled. Highly recommended!",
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
    company: "Austria 🇦🇹",
    location: "Austria",
    content: "Ausgezeichnete Arbeit! The custom Odoo implementation was exactly what we needed for our business. Ali's technical depth and attention to detail made all the difference. Professional, efficient, and truly impactful. We're extremely satisfied with the results!",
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
    company: "Mexico 🇲🇽",
    location: "Mexico",
    content: "Exceptional Odoo developer with deep technical knowledge and a results-driven approach. Ali delivered a robust ERP solution that streamlined our entire workflow. His expertise in Python, custom modules, and integrations is outstanding.",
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
    company: "Tunisia 🇹🇳",
    location: "Tunisia",
    content: "Excellent travail avec des profils expérimentés! Ali and his team are highly skilled professionals who truly understand Odoo and business automation. The solution they delivered has improved our efficiency significantly.",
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
    company: "Kuwait 🇰🇼",
    location: "Kuwait",
    content: "Ali has exceptional knowledge in Odoo, Accounting, HR, Sales, Inventory, and beyond. He delivered a comprehensive ERP solution that transformed our operations. I highly recommend him to anyone looking for a skilled, reliable Odoo developer who delivers results!",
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
    company: "Sweden 🇸🇪",
    location: "Sweden",
    content: "Working with TechSolutions was a smooth and efficient experience. Their team delivered a high-quality web application on time and within budget. Communication was excellent, and the final product exceeded our expectations. Will definitely work with them again!",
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
    company: "Nordic Tech Solutions - Sweden 🇸🇪",
    location: "Stockholm, Sweden",
    content: "Ali's technical excellence and deep understanding of modern software architecture are truly impressive. He delivered a complex MERN stack application that handles our real-time data processing needs flawlessly. The scalability and performance are outstanding. His ability to integrate cutting-edge AI features with traditional ERP systems showcases his versatility. A true professional!",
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
    company: "American Software Solutions - USA 🇺🇸",
    location: "San Francisco, USA",
    content: "Working with Ali has been exceptional! His expertise in full-stack development, combined with his knowledge of AI and machine learning, made him the perfect fit for our ambitious project. He built a sophisticated analytics platform that integrates seamlessly with our existing systems. Communication was clear, delivery was on time, and the quality exceeded expectations. Highly recommended!",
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
  { value: 'odoo', label: 'Odoo Development' },
  { value: 'web-development', label: 'Web Development' },
  { value: 'full-stack', label: 'Full Stack' },
  { value: 'shopify', label: 'Shopify' },
  { value: 'wordpress', label: 'WordPress' },
  { value: 'ai-ml', label: 'AI & Machine Learning' },
  { value: 'mobile-app', label: 'Mobile Apps' },
  { value: 'data-science', label: 'Data Science' },
  { value: 'accounting', label: 'Accounting & Finance' },
  { value: 'financial-systems', label: 'Financial Systems' },
]

// Statistics
export const statistics = [
  { label: 'Projects Delivered', value: '162+', icon: '🚀' },
  { label: 'Happy Clients', value: '58+', icon: '😊' },
  { label: 'Client Satisfaction', value: '5/5', icon: '⭐' },
  { label: 'On-Time Delivery', value: '95%', icon: '⏰' },
  { label: 'Financial Systems Built', value: '25+', icon: '💰' },
  { label: 'Accounting Clients Served', value: '40+', icon: '📊' },
  { label: 'Job Success Rate', value: '100%', icon: '🏆' },
];

// Client Satisfaction Metrics
export const clientSatisfactionMetrics = {
  overallSatisfaction: 5.0,
  projectDeliveryRate: '98%',
  onTimeDeliveryRate: '95%',
  clientRetentionRate: '92%',
  totalProjectsDelivered: 162,
  averageProjectDuration: '6.5 months',
  yearlyBreakdown: {
    2025: { projects: 32, satisfaction: 5.0, onTime: '100%' },
    2024: { projects: 65, satisfaction: 4.9, onTime: '98%' },
    2023: { projects: 40, satisfaction: 4.8, onTime: '96%' },
    2022: { projects: 22, satisfaction: 4.7, onTime: '94%' }
  }
}

// Statistics Data
export const stats = [
  { value: '175+', label: 'Projects Completed' },
  { value: '65+', label: 'Happy Clients' },
  { value: '20+', label: 'Countries Served' },
  { value: '5/5', label: 'Client Satisfaction' },
  { value: '91+', label: 'Odoo Projects' },
  { value: '5.2', label: 'Years Experience' },
  { value: '100%', label: 'Job Success Rate' }
] 

export const caseStudies = [
  {
    id: 1,
    title: "Hospital Management System",
    subtitle: "Empowering Healthcare with Smart Digital Solutions",
    description: "A comprehensive Odoo-based Hospital Management System that streamlines medical, administrative, and financial operations with maximum efficiency.",
    thumbnail: "/images/case-studies/hms-thumbnail.png",
    pdf: "/case-studies/HMS-TechSolutions.pdf",
    technologies: ["Odoo", "Python", "PostgreSQL", "JavaScript", "XML"],
    features: [
      "Patient Management & Records",
      "Physician & Nursing Management", 
      "Appointment Scheduling",
      "Billing & Financial Management",
      "Pharmacy Management",
      "Laboratory Management",
      "Inventory Management"
    ],
    highlights: [
      "End-to-end patient management with structured profiles",
      "Unified clinical assessment and disease tracking",
      "Specialized care modules for different departments",
      "Real-time search and filter capabilities",
      "Comprehensive physician and nursing workflow management"
    ],
    duration: "3-4 months",
    teamSize: "3-4 developers",
    client: "Healthcare Institutions"
  },
  {
    id: 2,
    title: "Car Repair Workshop Management",
    subtitle: "Streamlining Automotive Service Digitally",
    description: "An intelligent and fully integrated Car Repair Workshop Management System developed on Odoo, tailored for automotive repair shops and garages.",
    thumbnail: "/images/case-studies/car-repair-thumbnail.png", 
    pdf: "/case-studies/Car-Repairing-Lab.pdf",
    technologies: ["Odoo", "Python", "PostgreSQL", "JavaScript", "XML"],
    features: [
      "Vehicle Intake & Diagnosis",
      "Real-Time Service Tracking",
      "Repair Order Management",
      "Inventory & Parts Management",
      "Customer Communication",
      "Billing & Invoicing",
      "Service History Tracking"
    ],
    highlights: [
      "Efficient vehicle intake with digital check-in",
      "Real-time job card status tracking",
      "Automated invoice generation from completed repairs",
      "Comprehensive service history for customers",
      "Standardized quality assurance checklists"
    ],
    duration: "2-3 months",
    teamSize: "2-3 developers",
    client: "Automotive Repair Shops"
  },
  {
    id: 3,
    title: "Hotel Management System",
    subtitle: "Comprehensive Hotel Operations & Guest Experience Platform",
    description: "A complete Odoo-based Hotel Management System designed to streamline all aspects of hotel operations including reservations, guest services, housekeeping, billing, and reporting.",
    thumbnail: "/images/case-studies/hotel-thumbnail.png",
    pdf: "/case-studies/Hotel-Management-System.pdf",
    technologies: ["Odoo", "Python", "PostgreSQL", "JavaScript", "XML", "QWeb"],
    features: [
      "Room Reservation & Booking",
      "Guest Check-in/Check-out",
      "Housekeeping Management",
      "Point of Sale Integration",
      "Restaurant & Room Service",
      "Financial & Billing System",
      "Inventory Management"
    ],
    highlights: [
      "Seamless booking and reservation system",
      "Real-time room availability tracking",
      "Automated housekeeping workflows",
      "Integrated billing with multiple payment options",
      "Guest history and preferences management"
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
    title: "Odoo Projects Portfolio",
    subtitle: "Enterprise Resource Planning Solutions",
    description: "Comprehensive Odoo development portfolio showcasing custom modules, ERP implementations, and business solutions.",
    pdf: "/case-studies/Odoo Projects.pdf",
    technologies: ["Odoo", "Python", "PostgreSQL", "XML", "OWL", "JavaScript"],
    category: "ERP Development"
  }
] 