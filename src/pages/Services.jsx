import { useState } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingCTAs from '../components/layout/FloatingCTAs';
import AnimatedCard from '../components/ui/AnimatedCard';

const Services = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);

  const services = {
    hardware: {
      title: 'Hardware Solutions',
      description: 'Comprehensive hardware infrastructure and support services',
      icon: '💻',
      solutions: [
        {
          name: 'Network Infrastructure',
          description: 'Design and implementation of robust network systems',
          features: ['LAN/WAN Setup', 'Wireless Solutions', 'Network Security']
        },
        {
          name: 'Server Solutions',
          description: 'Enterprise-grade server deployment and management',
          features: ['Server Configuration', 'Storage Solutions', 'Backup Systems']
        },
        {
          name: 'Workstation Setup',
          description: 'Complete workstation deployment and optimization',
          features: ['Hardware Procurement', 'System Configuration', 'Performance Tuning']
        },
        {
          name: 'IT Support & Maintenance',
          description: 'Ongoing hardware support and maintenance services',
          features: ['24/7 Support', 'Preventive Maintenance', 'Hardware Upgrades']
        }
      ]
    },
    software: {
      title: 'Software Solutions',
      description: 'Custom software development and integration services',
      icon: '🛠️',
      solutions: [
        {
          name: 'Custom Software Development',
          description: 'Tailored software solutions for your business needs',
          features: ['Web Applications', 'Mobile Apps', 'Desktop Software']
        },
        {
          name: 'System Integration',
          description: 'Seamless integration of existing and new systems',
          features: ['API Development', 'Data Migration', 'Third-party Integration']
        },
        {
          name: 'Cloud Solutions',
          description: 'Cloud-based software deployment and management',
          features: ['Cloud Migration', 'SaaS Solutions', 'Cloud Security']
        },
        {
          name: 'Software Maintenance',
          description: 'Ongoing support and updates for your software systems',
          features: ['Bug Fixes', 'Feature Updates', 'Security Patches']
        }
      ]
    },
    erp: {
      title: 'ERP Systems',
      description: 'Enterprise Resource Planning systems for business transformation',
      icon: '📊',
      solutions: [
        {
          name: 'Manufacturing ERP',
          description: 'Complete manufacturing process management solution',
          features: ['Production Planning', 'Inventory Management', 'Quality Control'],
          link: '/product/manufacturing-erp'
        },
        {
          name: 'Retail ERP',
          description: 'Retail management with POS and inventory integration',
          features: ['POS Integration', 'Inventory Tracking', 'Customer Management'],
          link: '/product/retail-erp'
        },
        {
          name: 'Healthcare ERP',
          description: 'HIPAA-compliant healthcare management system',
          features: ['Patient Management', 'Billing Systems', 'Compliance'],
          link: '/product/healthcare-erp'
        },
        {
          name: 'Education ERP',
          description: 'Comprehensive educational institution management',
          features: ['Student Management', 'Course Planning', 'Financial Systems'],
          link: '/product/education-erp'
        }
      ]
    }
  };

  const toggleDropdown = (service) => {
    setActiveDropdown(activeDropdown === service ? null : service);
  };

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
              Our Services
            </h1>
            <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
              Comprehensive technology solutions to drive your business forward
            </p>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Complete Technology Solutions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              From hardware infrastructure to custom software and enterprise ERP systems, 
              we provide end-to-end technology solutions tailored to your business needs.
            </p>
          </div>

          {/* Services Dropdown Sections */}
          <div className="space-y-6 max-w-4xl mx-auto">
            {Object.entries(services).map(([key, service]) => (
              <div key={key} className="border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden">
                {/* Service Header */}
                <button
                  onClick={() => toggleDropdown(key)}
                  className="w-full p-6 text-left bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors duration-200 flex items-center justify-between"
                >
                  <div className="flex items-center space-x-4">
                    <div className="text-3xl">{service.icon}</div>
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                        {service.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400">
                        {service.description}
                      </p>
                    </div>
                  </div>
                  <svg 
                    className={`w-6 h-6 text-gray-500 transform transition-transform duration-200 ${
                      activeDropdown === key ? 'rotate-180' : ''
                    }`}
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>

                {/* Dropdown Content */}
                {activeDropdown === key && (
                  <div className="p-6 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {service.solutions.map((solution, index) => (
                        <AnimatedCard 
                          key={solution.name}
                          animation="slide-up"
                          delay={index * 100}
                          className="p-6 h-full"
                        >
                          {solution.link ? (
                            <Link to={solution.link} className="block h-full">
                              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 hover:text-primary-500 transition-colors duration-200">
                                {solution.name}
                              </h4>
                              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                {solution.description}
                              </p>
                              <ul className="space-y-1">
                                {solution.features.map((feature, idx) => (
                                  <li key={idx} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                              <div className="mt-4 text-primary-500 font-medium text-sm">
                                Learn more →
                              </div>
                            </Link>
                          ) : (
                            <div className="h-full">
                              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                                {solution.name}
                              </h4>
                              <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                                {solution.description}
                              </p>
                              <ul className="space-y-1">
                                {solution.features.map((feature, idx) => (
                                  <li key={idx} className="flex items-center text-sm text-gray-500 dark:text-gray-400">
                                    <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                                    </svg>
                                    {feature}
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </AnimatedCard>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedCard className="p-12 bg-gradient-to-br from-primary-500 to-accent-500 text-white">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Ready to Transform Your Business?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Let's discuss how our comprehensive technology solutions can drive your business growth and efficiency.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl transition-colors duration-200">
                Get Free Consultation
              </button>
              <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-xl transition-all duration-200">
                View Case Studies
              </button>
            </div>
          </AnimatedCard>
        </div>
      </section>

      <FloatingCTAs />
      <Footer />
    </div>
  );
};

export default Services;