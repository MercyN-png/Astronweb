import { Link } from 'react-router-dom';
import AnimatedCard, { CardHeader, CardContent, CardFooter } from '../ui/AnimatedCard';

const ERPSolutions = () => {
  const solutions = [
    {
      icon: '🏭',
      title: 'Manufacturing ERP',
      description: 'End-to-end manufacturing process management from production planning to quality control.',
      features: ['Production Planning', 'Quality Management', 'Supply Chain', 'Inventory Control'],
      popular: true
    },
    {
      icon: '🛒',
      title: 'Retail ERP',
      description: 'Complete retail management with POS integration, inventory, and customer relationship management.',
      features: ['POS Integration', 'Inventory Management', 'CRM', 'E-commerce'],
      popular: false
    },
    {
      icon: '🏥',
      title: 'Healthcare ERP',
      description: 'Specialized solutions for healthcare providers with patient management and compliance features.',
      features: ['Patient Management', 'HIPAA Compliance', 'Billing', 'Appointment Scheduling'],
      popular: false
    }
  ];

  const features = [
    {
      number: '01',
      title: 'Cloud-Based',
      description: 'Access your ERP from anywhere with our secure cloud infrastructure'
    },
    {
      number: '02',
      title: 'Scalable',
      description: 'Grow your system as your business expands without limitations'
    },
    {
      number: '03',
      title: 'Integrated',
      description: 'Seamless integration with your existing tools and platforms'
    },
    {
      number: '04',
      title: 'Secure',
      description: 'Enterprise-grade security with regular backups and updates'
    }
  ];

  return (
    <section id="erp-solutions" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Comprehensive ERP Solutions
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Tailored solutions for every industry. Streamline operations, boost productivity, 
            and drive growth with our specialized ERP systems.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {features.map((feature, index) => (
            <div 
              key={feature.title}
              className="text-center group"
            >
              <div className="text-5xl font-bold text-primary-500 dark:text-primary-400 opacity-20 group-hover:opacity-30 transition-opacity duration-300 mb-4">
                {feature.number}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        {/* Solutions Grid - PREVIEW ONLY */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {solutions.map((solution, index) => (
            <AnimatedCard 
              key={solution.title}
              hoverEffect={true}
              animation="slide-up"
              delay={index * 100}
              className="h-full flex flex-col"
            >
              {/* Popular Badge */}
              {solution.popular && (
                <div className="absolute top-4 right-4">
                  <span className="bg-accent-500 text-white text-xs font-medium px-2 py-1 rounded-full">
                    Popular
                  </span>
                </div>
              )}

              <CardHeader>
                <div className="text-4xl mb-4">{solution.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                  {solution.title}
                </h3>
              </CardHeader>

              <CardContent className="flex-grow">
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  {solution.description}
                </p>
                
                <ul className="space-y-2 mb-6">
                  {solution.features.map((feature) => (
                    <li key={feature} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
                      <svg className="w-4 h-4 text-green-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>

              <CardFooter className="mt-auto">
                <Link 
                  to="/services/erp-solutions" 
                  className="btn-primary w-full text-center px-4 py-3"
                >
                  Learn More
                </Link>
              </CardFooter>
            </AnimatedCard>
          ))}
        </div>

        {/* Demo CTA */}
        <div className="text-center">
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Ready to See It in Action?
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6 max-w-2xl mx-auto">
              Get a personalized demo and see how our ERP solutions can transform your business operations.
            </p>
            <Link 
              to="/contact" 
              className="btn-accent px-8 py-3 rounded-xl inline-flex items-center justify-center"
            >
              Request Free Demo
              <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ERPSolutions;