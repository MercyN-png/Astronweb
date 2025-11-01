import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navbar from '../../components/layout/Navbar';
import Footer from '../../components/layout/Footer';
import FloatingCTAs from '../../components/layout/FloatingCTAs';
import ContactPreview from '../../components/sections/ContactPreview';

export default function ERPSolutionsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const allSolutions = [
    {
      icon: '🏭',
      title: 'Manufacturing ERP',
      description: 'Complete manufacturing process management with real-time production tracking, quality control, and supply chain optimization. Our manufacturing ERP streamlines your entire production lifecycle.',
      features: ['Production Planning', 'Quality Control', 'Supply Chain Management', 'Inventory Control', 'Shop Floor Control', 'Maintenance Management'],
      benefits: ['30% faster production cycles', '25% reduction in operational costs', '99% inventory accuracy', '50% fewer production errors']
    },
    {
      icon: '🛒', 
      title: 'Retail ERP',
      description: 'End-to-end retail management with multi-channel sales support, inventory optimization, and customer relationship management. Perfect for retailers of all sizes.',
      features: ['POS Integration', 'Inventory Management', 'CRM', 'E-commerce', 'Loyalty Programs', 'Multi-store Management'],
      benefits: ['20% increase in sales', '50% faster checkout process', 'Real-time stock updates', '30% better customer retention']
    },
    {
      icon: '🏥',
      title: 'Healthcare ERP',
      description: 'Specialized solutions for healthcare providers with comprehensive patient management, compliance features, and medical inventory control.',
      features: ['Patient Management', 'HIPAA Compliance', 'Medical Billing', 'Appointment Scheduling', 'Pharmacy Management', 'Lab Integration'],
      benefits: ['40% faster patient processing', '100% compliance assurance', '30% reduction in administrative costs', 'Improved patient satisfaction']
    },
    {
      icon: '🎓',
      title: 'Education ERP',
      description: 'Comprehensive educational institution management with student portals, faculty management, and academic planning tools.',
      features: ['Student Management', 'Course Planning', 'Fee Management', 'Library System', 'Attendance Tracking', 'Exam Management'],
      benefits: ['50% less administrative work', 'Better resource utilization', 'Enhanced parent communication', 'Streamlined academic processes']
    },
    {
      icon: '🚚',
      title: 'Logistics ERP',
      description: 'Optimize your supply chain with our logistics ERP featuring route optimization, fleet management, and real-time tracking.',
      features: ['Fleet Management', 'Route Optimization', 'Warehouse Management', 'Delivery Tracking', 'Supplier Management', 'Customs Compliance'],
      benefits: ['25% fuel cost reduction', '40% faster delivery times', '99.9% delivery accuracy', 'Real-time shipment tracking']
    },
    {
      icon: '🏨',
      title: 'Hospitality ERP',
      description: 'Complete hotel and restaurant management system with booking integration, inventory control, and customer service features.',
      features: ['Booking Management', 'Room Service', 'Inventory Control', 'Customer Feedback', 'Staff Management', 'Revenue Management'],
      benefits: ['35% increase in occupancy rates', '20% higher customer satisfaction', '30% reduction in food waste', 'Streamlined operations']
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-50 to-primary-100 dark:from-gray-800 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 dark:text-white mb-6">
            ERP Solutions
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-8">
            Transform your business operations with industry-specific Enterprise Resource Planning systems designed for growth and efficiency.
          </p>
          <Link 
            to="/contact" 
            className="btn-accent px-8 py-4 text-lg rounded-xl inline-flex items-center"
          >
            Request Free Demo
            <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Detailed Solutions */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Industry-Specific Solutions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Each ERP solution is tailored to meet the unique challenges and opportunities of your industry.
            </p>
          </div>

          {allSolutions.map((solution, index) => (
            <div key={solution.title} className={`mb-20 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className={`${index % 2 === 1 ? 'lg:order-2' : ''}`}>
                  <div className="text-6xl mb-6">{solution.icon}</div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {solution.title}
                  </h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400 mb-6">
                    {solution.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-lg">Key Features:</h4>
                      <ul className="space-y-2">
                        {solution.features.map(feature => (
                          <li key={feature} className="flex items-center text-gray-600 dark:text-gray-400">
                            <svg className="w-5 h-5 text-green-500 mr-3 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 text-lg">Business Benefits:</h4>
                      <ul className="space-y-2">
                        {solution.benefits.map(benefit => (
                          <li key={benefit} className="flex items-start text-gray-600 dark:text-gray-400">
                            <span className="text-accent-500 mr-2">•</span>
                            {benefit}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className={`bg-gray-50 dark:bg-gray-800 p-8 rounded-xl h-64 flex items-center justify-center ${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                  <div className="text-center">
                    <div className="text-4xl text-gray-400 mb-4">📊</div>
                    <p className="text-gray-500 dark:text-gray-400 font-medium">
                      Case Study / System Overview
                    </p>
                    <p className="text-gray-400 dark:text-gray-500 text-sm mt-2">
                      Interactive demo available
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Features Overview */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Our ERP Systems?
            </h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-6">
              <div className="text-4xl mb-4">⚡</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Fast Implementation</h3>
              <p className="text-gray-600 dark:text-gray-400">Get your system up and running in weeks, not months, with our proven implementation methodology.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🔧</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">Customizable</h3>
              <p className="text-gray-600 dark:text-gray-400">Tailor every aspect of your ERP to match your unique business processes and requirements.</p>
            </div>
            
            <div className="text-center p-6">
              <div className="text-4xl mb-4">🛡️</div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">24/7 Support</h3>
              <p className="text-gray-600 dark:text-gray-400">Round-the-clock technical support and regular updates to keep your system running smoothly.</p>
            </div>
          </div>
        </div>
      </section>

      <ContactPreview />
      <FloatingCTAs />
      <Footer />
    </div>
  );
}