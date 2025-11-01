export const testimonials = [
  {
    id: 1,
    name: 'Sarah Johnson',
    position: 'Chief Executive Officer',
    company: 'TechInnovate Manufacturing',
    avatar: null, // Changed from image path to null
    content: 'The ERP implementation completely transformed our manufacturing processes. We saw a 40% increase in operational efficiency within the first quarter and reduced inventory costs by 30%. The team was professional, knowledgeable, and delivered beyond our expectations.',
    rating: 5,
    industry: 'Manufacturing',
    project: 'Global Manufacturing ERP Implementation',
    date: '2023-03-15',
    featured: true,
    stats: {
      efficiency: '40%',
      costReduction: '30%',
      timeline: 'On Schedule'
    }
  },
  {
    id: 2,
    name: 'Michael Chen',
    position: 'Operations Director',
    company: 'RetailPlus Corporation',
    avatar: null, // Changed from image path to null
    content: 'Outstanding support and a robust system that scaled with our growth. The retail-specific features helped us streamline inventory across 50+ locations, reducing stockouts by 25% and improving customer satisfaction significantly.',
    rating: 5,
    industry: 'Retail',
    project: 'Retail Chain Inventory Management',
    date: '2023-01-20',
    featured: true,
    stats: {
      inventoryAccuracy: '99.8%',
      stockoutReduction: '25%',
      customerSatisfaction: '95%'
    }
  },
  {
    id: 3,
    name: 'Dr. Emily Rodriguez',
    position: 'Hospital Administrator',
    company: 'MediCare Group',
    avatar: null, // Changed from image path to null
    content: 'HIPAA compliance was our major concern, and their healthcare ERP not only met but exceeded all compliance requirements. The system has improved patient care coordination and reduced administrative workload by 40%.',
    rating: 5,
    industry: 'Healthcare',
    project: 'Healthcare Patient Management System',
    date: '2023-04-10',
    featured: false,
    stats: {
      compliance: '100%',
      adminReduction: '40%',
      patientSatisfaction: '+15%'
    }
  },
  {
    id: 4,
    name: 'James Wilson',
    position: 'IT Director',
    company: 'Global Edu Inc',
    avatar: null, // Changed from image path to null
    content: 'The scalability of their education ERP allowed us to seamlessly manage 10,000+ students across multiple campuses. The implementation was smooth, and the training provided was comprehensive for our staff.',
    rating: 5,
    industry: 'Education',
    project: 'University Management System',
    date: '2023-02-28',
    featured: true,
    stats: {
      studentsManaged: '10,000+',
      processAutomation: '75%',
      implementation: 'Smooth'
    }
  },
  {
    id: 5,
    name: 'Lisa Thompson',
    position: 'CFO',
    company: 'FinanceCorp Global',
    avatar: null, // Changed from image path to null
    content: 'The financial modules integrated perfectly with our existing systems. Real-time reporting and analytics have given us unprecedented visibility into our operations, enabling better decision-making.',
    rating: 4,
    industry: 'Finance',
    project: 'Financial Management System',
    date: '2023-05-12',
    featured: false,
    stats: {
      reportingSpeed: '50% Faster',
      dataAccuracy: '99.9%',
      decisionMaking: 'Improved'
    }
  },
  {
    id: 6,
    name: 'Robert Martinez',
    position: 'Supply Chain Manager',
    company: 'LogiTech Solutions',
    avatar: null, // Changed from image path to null
    content: 'The supply chain optimization features have been incredible. We reduced fuel costs by 15% and improved delivery times through predictive analytics and route optimization.',
    rating: 5,
    industry: 'Logistics',
    project: 'Supply Chain Optimization Platform',
    date: '2023-06-08',
    featured: false,
    stats: {
      fuelSavings: '15%',
      deliveryImprovement: '20%',
      routeOptimization: 'Automated'
    }
  }
];

export const testimonialStats = {
  totalTestimonials: testimonials.length,
  averageRating: (testimonials.reduce((sum, t) => sum + t.rating, 0) / testimonials.length).toFixed(1),
  featuredTestimonials: testimonials.filter(t => t.featured).length,
  industries: [...new Set(testimonials.map(t => t.industry))],
  fiveStarRatings: testimonials.filter(t => t.rating === 5).length
};

export const getFeaturedTestimonials = () => {
  return testimonials.filter(testimonial => testimonial.featured);
};

export const getTestimonialsByIndustry = (industry) => {
  if (industry === 'all') return testimonials;
  return testimonials.filter(testimonial => testimonial.industry === industry);
};

export const getTestimonialsByRating = (minRating = 4) => {
  return testimonials.filter(testimonial => testimonial.rating >= minRating);
};

export const getRecentTestimonials = (limit = 6) => {
  return testimonials
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, limit);
};