import { useEffect } from 'react';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingCTAs from '../components/layout/FloatingCTAs';
import Hero from '../components/sections/Hero';
import ERPSolutions from '../components/sections/ERPSolutions';
import Testimonials from '../components/sections/Testimonials';
import ContactPreview from '../components/sections/ContactPreview';
import LogoCarousel from '../components/ui/LogoCarousel';
import AnimatedCard from '../components/ui/AnimatedCard';

const Home = () => {
  useEffect(() => {
    // Scroll to top when component mounts
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: '⚡',
      title: 'Lightning Fast',
      description: 'Optimized performance with real-time data processing and instant analytics.'
    },
    {
      icon: '🔒',
      title: 'Bank-Level Security',
      description: 'Enterprise-grade security with encryption, backups, and compliance certifications.'
    },
    {
      icon: '🌐',
      title: 'Global Scale',
      description: 'Deploy anywhere with our cloud infrastructure that scales with your business.'
    },
    {
      icon: '🛠️',
      title: 'Easy Integration',
      description: 'Seamlessly connect with your existing tools and third-party applications.'
    }
  ];

  const processSteps = [
    {
      step: '01',
      title: 'Discovery & Analysis',
      description: 'We analyze your business processes and identify improvement opportunities.',
      icon: '🔍'
    },
    {
      step: '02',
      title: 'Custom Solution Design',
      description: 'Tailored ERP solution designed specifically for your business needs.',
      icon: '🎨'
    },
    {
      step: '03',
      title: 'Implementation & Training',
      description: 'Smooth implementation with comprehensive team training and support.',
      icon: '🚀'
    },
    {
      step: '04',
      title: 'Ongoing Support',
      description: '24/7 support and continuous improvements to ensure optimal performance.',
      icon: '🛡️'
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Navbar />
      
      {/* Hero Section */}
      <Hero />
      
      {/* Trusted By Section */}
      <section className="py-16 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-gray-600 dark:text-gray-400 text-lg font-medium mb-4">
              Trusted by industry leaders worldwide
            </p>
          </div>
          <LogoCarousel 
            autoPlay={true} 
            speed={4000}
            pauseOnHover={true}
          />
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Why Choose Our ERP Solutions?
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Built with cutting-edge technology and designed for modern businesses, 
              our ERP platform delivers unmatched performance and reliability.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <AnimatedCard 
                key={feature.title}
                animation="slide-up"
                delay={index * 100}
                className="text-center p-6 group hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Implementation Process
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              A structured approach to ensure successful ERP implementation and maximum ROI.
            </p>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary-200 dark:bg-primary-800 h-full hidden lg:block"></div>
            
            <div className="space-y-12 lg:space-y-0">
              {processSteps.map((step, index) => (
                <div 
                  key={step.step}
                  className={`flex flex-col lg:flex-row items-center ${
                    index % 2 === 0 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content */}
                  <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'} mb-8 lg:mb-0`}>
                    <AnimatedCard 
                      animation="slide-up"
                      delay={index * 150}
                      className="p-6 lg:p-8"
                    >
                      <div className="flex items-center mb-4">
                        <div className="text-3xl mr-4">{step.icon}</div>
                        <div>
                          <span className="text-primary-500 dark:text-primary-400 font-bold text-lg">
                            {step.step}
                          </span>
                          <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                            {step.title}
                          </h3>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        {step.description}
                      </p>
                    </AnimatedCard>
                  </div>

                  {/* Step Indicator */}
                  <div className="lg:w-1/2 flex justify-center relative">
                    <div className="w-16 h-16 bg-primary-500 rounded-full flex items-center justify-center text-white font-bold text-xl relative z-10 shadow-lg">
                      {step.step}
                    </div>
                  </div>

                  {/* Spacer for even items */}
                  <div className="lg:w-1/2 hidden lg:block"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ERP Solutions Section */}
      <ERPSolutions />

      {/* Testimonials Section */}
      <Testimonials />

      {/* Contact Preview Section */}
      <ContactPreview />

      <FloatingCTAs />
      <Footer />
    </div>
  );
};

export default Home;