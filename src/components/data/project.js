export const projects = [
  {
    id: 1,
    title: 'Global Manufacturing ERP Implementation',
    slug: 'global-manufacturing-erp',
    description: 'Comprehensive ERP implementation for a multinational manufacturing company with 50+ facilities worldwide. Streamlined production, inventory, and supply chain management.',
    fullDescription: 'This enterprise-level ERP implementation transformed the manufacturing operations of a global industrial company. The solution integrated 50+ manufacturing facilities, providing real-time visibility into production, inventory, and supply chain activities. Key challenges included legacy system integration, multi-currency support, and compliance with international manufacturing standards.',
    image: 'https://picsum.photos/600/400?random=1&blur=1',
    gallery: [
      'https://picsum.photos/600/400?random=2',
      'https://picsum.photos/600/400?random=3',
      'https://picsum.photos/600/400?random=4'
    ],
    category: 'manufacturing',
    industry: 'Industrial Manufacturing',
    technologies: ['SAP Integration', 'IoT Sensors', 'AI Analytics', 'Cloud Deployment', 'Python', 'React', 'PostgreSQL'],
    status: 'completed',
    duration: '12 months',
    teamSize: 15,
    budget: '$2.5M',
    client: {
      name: 'Global Manufacturing Inc.',
      industry: 'Industrial Manufacturing',
      size: '10,000+ employees',
      location: 'Worldwide'
    },
    challenges: [
      'Legacy system integration across 50+ facilities',
      'Real-time data synchronization',
      'Multi-currency and multi-language support',
      'Supply chain visibility'
    ],
    solutions: [
      'Custom API integration layer',
      'Real-time dashboard with predictive analytics',
      'Multi-tenant cloud architecture',
      'Automated inventory optimization'
    ],
    results: [
      '40% increase in production efficiency',
      '30% reduction in inventory costs',
      'Real-time supply chain visibility across all facilities',
      '50% faster reporting processes',
      '99.5% system uptime',
      'ROI achieved within 18 months'
    ],
    testimonials: [
      {
        name: 'John Manufacturing',
        role: 'Operations Director',
        company: 'Global Manufacturing Inc.',
        content: 'This ERP implementation transformed our global operations. The real-time visibility and predictive analytics have been game-changers for our supply chain management.',
        rating: 5
      }
    ],
    featured: true,
    tags: ['ERP', 'Manufacturing', 'Supply Chain', 'IoT', 'AI', 'Cloud'],
    startDate: '2022-01-15',
    endDate: '2023-01-15',
    liveUrl: 'https://manufacturing.globalinc.com',
    caseStudy: '/case-studies/global-manufacturing-erp'
  },
  {
    id: 2,
    title: 'Retail Chain Inventory Management',
    slug: 'retail-chain-inventory',
    description: 'Custom inventory and POS system for a retail chain with 200+ stores. Integrated e-commerce, loyalty programs, and real-time inventory tracking.',
    fullDescription: 'Developed a comprehensive inventory management and POS system for a major retail chain operating 200+ stores nationwide. The solution unified online and offline sales channels while providing real-time inventory tracking and automated replenishment.',
    image: 'https://picsum.photos/600/400?random=5&blur=1',
    gallery: [
      'https://picsum.photos/600/400?random=6',
      'https://picsum.photos/600/400?random=7',
      'https://picsum.photos/600/400?random=8'
    ],
    category: 'retail',
    industry: 'Retail & E-commerce',
    technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS', 'Redis', 'Stripe'],
    status: 'completed',
    duration: '8 months',
    teamSize: 8,
    budget: '$850K',
    client: {
      name: 'RetailPlus Chain',
      industry: 'Retail & E-commerce',
      size: '5,000+ employees',
      location: 'North America'
    },
    challenges: [
      'Inventory synchronization across 200+ stores',
      'Real-time online/offline sales integration',
      'Loyalty program unification',
      'Scalable POS system'
    ],
    solutions: [
      'Cloud-native microservices architecture',
      'Real-time inventory synchronization',
      'Unified customer loyalty platform',
      'Mobile-first POS application'
    ],
    results: [
      '99.8% inventory accuracy across all stores',
      '25% reduction in stockouts',
      'Unified online/offline customer experience',
      'Enhanced customer loyalty program engagement',
      '30% faster checkout process',
      '$2.3M annual cost savings'
    ],
    testimonials: [
      {
        name: 'Sarah Retail',
        role: 'CTO',
        company: 'RetailPlus Chain',
        content: 'The inventory management system has revolutionized our operations. Real-time tracking and automated replenishment have significantly reduced stockouts and improved customer satisfaction.',
        rating: 5
      }
    ],
    featured: false,
    tags: ['Retail', 'Inventory', 'POS', 'E-commerce', 'Mobile'],
    startDate: '2022-03-01',
    endDate: '2022-11-01',
    liveUrl: 'https://retailplus.com',
    caseStudy: '/case-studies/retail-chain-inventory'
  },
  {
    id: 3,
    title: 'Healthcare Patient Management System',
    slug: 'healthcare-patient-management',
    description: 'HIPAA-compliant patient management and billing system for a large healthcare provider network. Integrated electronic health records and appointment scheduling.',
    fullDescription: 'Developed a comprehensive HIPAA-compliant patient management system for a major healthcare provider network. The solution integrated electronic health records, appointment scheduling, billing, and telemedicine capabilities while ensuring full regulatory compliance.',
    image: 'https://picsum.photos/600/400?random=9&blur=1',
    gallery: [
      'https://picsum.photos/600/400?random=10',
      'https://picsum.photos/600/400?random=11',
      'https://picsum.photos/600/400?random=12'
    ],
    category: 'healthcare',
    industry: 'Healthcare',
    technologies: ['React', 'Python', 'PostgreSQL', 'HIPAA Compliance', 'Django', 'Docker'],
    status: 'inProgress',
    duration: '10 months',
    teamSize: 12,
    budget: '$1.2M',
    client: {
      name: 'MediCare Group',
      industry: 'Healthcare',
      size: '8,000+ employees',
      location: 'United States'
    },
    challenges: [
      'HIPAA compliance and data security',
      'Integration with existing EHR systems',
      'Real-time appointment scheduling',
      'Telemedicine capabilities'
    ],
    solutions: [
      'End-to-end encryption and audit trails',
      'RESTful API integration layer',
      'Real-time scheduling engine',
      'Secure video conferencing integration'
    ],
    results: [
      'Streamlined patient onboarding process',
      'Automated billing and insurance claims',
      'Enhanced data security and compliance',
      'Improved patient satisfaction scores',
      '40% reduction in administrative workload',
      'Successful HIPAA compliance audit'
    ],
    testimonials: [
      {
        name: 'Dr. Emily Rodriguez',
        role: 'Hospital Administrator',
        company: 'MediCare Group',
        content: 'The patient management system has transformed our healthcare delivery. The seamless integration with our existing systems and robust security features give us complete confidence.',
        rating: 5
      }
    ],
    featured: true,
    tags: ['Healthcare', 'HIPAA', 'EHR', 'Telemedicine', 'Security'],
    startDate: '2023-02-01',
    endDate: '2023-12-01',
    liveUrl: null,
    caseStudy: null
  },
  {
    id: 4,
    title: 'University Management System',
    slug: 'university-management-system',
    description: 'Comprehensive education ERP for a major university with 30,000+ students. Integrated student information, course management, and financial systems.',
    fullDescription: 'Implemented a comprehensive education ERP system for a major state university serving 30,000+ students. The platform integrated student information systems, course management, financial operations, and faculty performance tracking.',
    image: 'https://picsum.photos/600/400?random=13&blur=1',
    gallery: [
      'https://picsum.photos/600/400?random=14',
      'https://picsum.photos/600/400?random=15',
      'https://picsum.photos/600/400?random=16'
    ],
    category: 'education',
    industry: 'Higher Education',
    technologies: ['Vue.js', 'Django', 'MySQL', 'Azure Cloud', 'Redis', 'Celery'],
    status: 'completed',
    duration: '14 months',
    teamSize: 10,
    budget: '$1.8M',
    client: {
      name: 'State University',
      industry: 'Higher Education',
      size: '2,000+ faculty/staff',
      location: 'United States'
    },
    challenges: [
      'Legacy system migration',
      'Multi-department integration',
      'Student data privacy',
      'Scalable infrastructure'
    ],
    solutions: [
      'Phased migration strategy',
      'Unified data platform',
      'Role-based access control',
      'Cloud-native architecture'
    ],
    results: [
      'Centralized student data management',
      'Automated course registration system',
      'Digital fee payment processing',
      'Faculty performance analytics',
      '75% reduction in manual processes',
      'Enhanced student engagement'
    ],
    testimonials: [
      {
        name: 'James Wilson',
        role: 'IT Director',
        company: 'State University',
        content: 'The university management system has modernized our entire institution. The seamless integration across departments has significantly improved operational efficiency.',
        rating: 5
      }
    ],
    featured: false,
    tags: ['Education', 'University', 'Student Management', 'Cloud'],
    startDate: '2022-06-01',
    endDate: '2023-08-01',
    liveUrl: 'https://portal.stateuniversity.edu',
    caseStudy: '/case-studies/university-management'
  }
];

export const projectCategories = [
  { key: 'all', label: 'All Projects', count: projects.length },
  { key: 'manufacturing', label: 'Manufacturing', count: projects.filter(p => p.category === 'manufacturing').length },
  { key: 'retail', label: 'Retail', count: projects.filter(p => p.category === 'retail').length },
  { key: 'healthcare', label: 'Healthcare', count: projects.filter(p => p.category === 'healthcare').length },
  { key: 'education', label: 'Education', count: projects.filter(p => p.category === 'education').length }
];

export const projectStatuses = [
  { key: 'all', label: 'All Status', count: projects.length },
  { key: 'completed', label: 'Completed', count: projects.filter(p => p.status === 'completed').length },
  { key: 'inProgress', label: 'In Progress', count: projects.filter(p => p.status === 'inProgress').length },
  { key: 'planned', label: 'Planned', count: projects.filter(p => p.status === 'planned').length }
];

export const getProjectBySlug = (slug) => {
  return projects.find(project => project.slug === slug);
};

export const getFeaturedProjects = () => {
  return projects.filter(project => project.featured);
};

export const getProjectsByCategory = (category) => {
  if (category === 'all') return projects;
  return projects.filter(project => project.category === category);
};

export const getRelatedProjects = (currentProjectId, limit = 3) => {
  const currentProject = projects.find(p => p.id === currentProjectId);
  if (!currentProject) return [];
  
  return projects
    .filter(p => p.id !== currentProjectId && p.category === currentProject.category)
    .slice(0, limit);
};