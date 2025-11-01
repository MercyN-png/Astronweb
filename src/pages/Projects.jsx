import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingCTAs from '../components/layout/FloatingCTAs';
import ProjectCard from '../components/shared/ProjectCard';
import AnimatedCard from '../components/ui/AnimatedCard';

const Projects = () => {
  const [projects, setProjects] = useState([]);
  const [filteredProjects, setFilteredProjects] = useState([]);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const filters = [
    { key: 'all', label: 'All Projects', count: 0 },
    { key: 'manufacturing', label: 'Manufacturing', count: 0 },
    { key: 'retail', label: 'Retail', count: 0 },
    { key: 'healthcare', label: 'Healthcare', count: 0 },
    { key: 'education', label: 'Education', count: 0 },
    { key: 'completed', label: 'Completed', count: 0 },
    { key: 'inProgress', label: 'In Progress', count: 0 }
  ];

  // Mock data - in real app, this would come from an API
  useEffect(() => {
    const fetchProjects = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      const mockProjects = [
        {
          id: 1,
          title: 'Global Manufacturing ERP Implementation',
          description: 'Comprehensive ERP implementation for a multinational manufacturing company with 50+ facilities worldwide. Streamlined production, inventory, and supply chain management.',
          image: '/images/projects/manufacturing-erp.jpg',
          category: 'manufacturing',
          technologies: ['SAP Integration', 'IoT Sensors', 'AI Analytics', 'Cloud Deployment'],
          status: 'completed',
          duration: '12 months',
          client: {
            name: 'Global Manufacturing Inc.',
            industry: 'Industrial Manufacturing'
          },
          results: [
            '40% increase in production efficiency',
            '30% reduction in inventory costs',
            'Real-time supply chain visibility',
            '50% faster reporting processes'
          ],
          featured: true
        },
        {
          id: 2,
          title: 'Retail Chain Inventory Management',
          description: 'Custom inventory and POS system for a retail chain with 200+ stores. Integrated e-commerce, loyalty programs, and real-time inventory tracking.',
          image: '/images/projects/retail-inventory.jpg',
          category: 'retail',
          technologies: ['React Native', 'Node.js', 'MongoDB', 'AWS'],
          status: 'completed',
          duration: '8 months',
          client: {
            name: 'RetailPlus Chain',
            industry: 'Retail & E-commerce'
          },
          results: [
            '99.8% inventory accuracy',
            '25% reduction in stockouts',
            'Unified online/offline sales',
            'Enhanced customer loyalty'
          ],
          featured: false
        },
        {
          id: 3,
          title: 'Healthcare Patient Management System',
          description: 'HIPAA-compliant patient management and billing system for a large healthcare provider network. Integrated electronic health records and appointment scheduling.',
          image: '/images/projects/healthcare-erm.jpg',
          category: 'healthcare',
          technologies: ['React', 'Python', 'PostgreSQL', 'HIPAA Compliance'],
          status: 'inProgress',
          duration: '10 months',
          client: {
            name: 'MediCare Group',
            industry: 'Healthcare'
          },
          results: [
            'Streamlined patient onboarding',
            'Automated billing processes',
            'Enhanced data security',
            'Improved patient satisfaction'
          ],
          featured: true
        },
        {
          id: 4,
          title: 'University Management System',
          description: 'Comprehensive education ERP for a major university with 30,000+ students. Integrated student information, course management, and financial systems.',
          image: '/images/projects/education-erp.jpg',
          category: 'education',
          technologies: ['Vue.js', 'Django', 'MySQL', 'Azure Cloud'],
          status: 'completed',
          duration: '14 months',
          client: {
            name: 'State University',
            industry: 'Higher Education'
          },
          results: [
            'Centralized student data',
            'Automated course registration',
            'Digital fee payment system',
            'Faculty performance tracking'
          ],
          featured: false
        },
        {
          id: 5,
          title: 'Supply Chain Optimization Platform',
          description: 'AI-powered supply chain optimization for a logistics company. Predictive analytics, route optimization, and real-time tracking.',
          image: '/images/projects/supply-chain.jpg',
          category: 'manufacturing',
          technologies: ['Machine Learning', 'Python', 'React', 'Google Cloud'],
          status: 'inProgress',
          duration: '9 months',
          client: {
            name: 'LogiTech Solutions',
            industry: 'Logistics & Supply Chain'
          },
          results: [
            '15% fuel cost reduction',
            'Real-time shipment tracking',
            'Predictive delivery times',
            'Automated route optimization'
          ],
          featured: false
        },
        {
          id: 6,
          title: 'Pharmacy Management System',
          description: 'Complete pharmacy management with inventory control, prescription tracking, and regulatory compliance for a pharmacy chain.',
          image: '/images/projects/pharmacy-management.jpg',
          category: 'healthcare',
          technologies: ['Angular', 'Java', 'Oracle DB', 'FDA Compliance'],
          status: 'planned',
          duration: '6 months',
          client: {
            name: 'PharmaCare Chain',
            industry: 'Healthcare & Pharmacy'
          },
          results: [
            'Automated prescription tracking',
            'Regulatory compliance ensured',
            'Inventory optimization',
            'Patient history management'
          ],
          featured: false
        }
      ];

      setProjects(mockProjects);
      setFilteredProjects(mockProjects);
      setLoading(false);
    };

    fetchProjects();
  }, []);

  // Update filter counts
  useEffect(() => {
    if (projects.length > 0) {
      const updatedFilters = filters.map(filter => {
        if (filter.key === 'all') {
          return { ...filter, count: projects.length };
        }
        const count = projects.filter(project => 
          filter.key === 'completed' || filter.key === 'inProgress' 
            ? project.status === filter.key
            : project.category === filter.key
        ).length;
        return { ...filter, count };
      });
      // In a real app, you might want to update filters state
    }
  }, [projects]);

  // Filter projects
  useEffect(() => {
    let filtered = projects;

    // Category/Status filter
    if (activeFilter !== 'all') {
      filtered = filtered.filter(project => 
        activeFilter === 'completed' || activeFilter === 'inProgress'
          ? project.status === activeFilter
          : project.category === activeFilter
      );
    }

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(project =>
        project.title.toLowerCase().includes(term) ||
        project.description.toLowerCase().includes(term) ||
        project.client.name.toLowerCase().includes(term) ||
        project.technologies.some(tech => tech.toLowerCase().includes(term))
      );
    }

    setFilteredProjects(filtered);
  }, [activeFilter, searchTerm, projects]);

  const handleViewDetails = (projectId) => {
    // Navigate to project detail page
    console.log('View details for project:', projectId);
    // In a real app: navigate(`/projects/${projectId}`);
  };

  const handleContact = (project) => {
    // Open contact form for similar project
    console.log('Contact about similar project:', project.title);
    // In a real app: open modal or navigate to contact page
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Projects
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
              Discover how we've helped businesses transform their operations with custom ERP solutions
            </p>
          </div>
        </div>
      </section>

      {/* Filters and Search Section */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-6 items-center justify-between">
            {/* Search Box */}
            <div className="w-full lg:w-auto lg:flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search projects..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-3 pl-12 pr-4 border border-gray-300 dark:border-gray-600 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white transition-colors duration-200"
                />
                <svg className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 justify-center">
              {filters.map((filter) => (
                <button
                  key={filter.key}
                  onClick={() => setActiveFilter(filter.key)}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    activeFilter === filter.key
                      ? 'bg-primary-500 text-white shadow-lg'
                      : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-600 border border-gray-200 dark:border-gray-600'
                  }`}
                >
                  {filter.label}
                  {filter.count > 0 && (
                    <span className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                      activeFilter === filter.key
                        ? 'bg-white text-primary-500'
                        : 'bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                    }`}>
                      {filter.count}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Results Count */}
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-600 dark:text-gray-400">
              Showing {filteredProjects.length} of {projects.length} projects
            </p>
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-500 dark:text-gray-400">Sort by:</span>
              <select className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white">
                <option>Most Recent</option>
                <option>Featured First</option>
                <option>Alphabetical</option>
              </select>
            </div>
          </div>

          {/* Projects Grid */}
          {filteredProjects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  variant="default"
                  onViewDetails={() => handleViewDetails(project.id)}
                  onContact={() => handleContact(project)}
                />
              ))}
            </div>
          ) : (
            <AnimatedCard className="text-center py-16">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                No projects found
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-md mx-auto">
                We couldn't find any projects matching your search criteria. Try adjusting your filters or search terms.
              </p>
              <button
                onClick={() => {
                  setActiveFilter('all');
                  setSearchTerm('');
                }}
                className="btn-primary px-6 py-3 rounded-lg"
              >
                Clear Filters
              </button>
            </AnimatedCard>
          )}

          {/* Load More Button */}
          {filteredProjects.length > 0 && filteredProjects.length < projects.length && (
            <div className="text-center mt-12">
              <button className="btn-primary px-8 py-3 rounded-xl text-lg">
                Load More Projects
              </button>
            </div>
          )}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedCard className="p-12 bg-gradient-to-br from-primary-500 to-accent-500 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how we can transform your business operations with a custom ERP solution.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/contact#contact-top"
                className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-black font-semibold px-8 py-4 rounded-xl transition-all duration-200 inline-flex items-center justify-center"
                aria-label="Schedule a Consultation - go to contact"
              >
                Schedule a Consultation
              </Link>
            </div>
          </AnimatedCard>
        </div>
      </section>

      <FloatingCTAs />
      <Footer />
    </div>
  );
};

export default Projects;