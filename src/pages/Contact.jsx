import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingCTAs from '../components/layout/FloatingCTAs';
import ContactForm from '../components/shared/ContactForm';
import InteractiveMap from '../components/shared/InteractiveMap';
import AnimatedCard from '../components/ui/AnimatedCard';

const Contact = () => {
  const location = useLocation();

  useEffect(() => {
    // Jump instantly to the anchor (no smooth scrolling)
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const el = document.getElementById(id);
      if (el) {
        // Instant jump to element top
        // If sticky navbar covers it, ensure element has appropriate CSS (e.g., scroll-margin-top)
        el.scrollIntoView({ block: 'start' }); // no behavior: 'smooth'
      }
    } else {
      // go to top instantly when no hash
      window.scrollTo(0, 0);
    }
  }, [location]);

  const [activeTab, setActiveTab] = useState('general');

  const contactTabs = [
    { id: 'general', label: 'General Inquiry', icon: '💬' },
    { id: 'sales', label: 'Sales', icon: '💰' },
    { id: 'support', label: 'Technical Support', icon: '🛠️' },
    { id: 'partnership', label: 'Partnership', icon: '🤝' }
  ];

  const contactInfo = [
    {
      icon: '📧',
      title: 'Email Us',
      description: 'Send us an email anytime',
      details: 'astroncomputers@gmail.com',
      link: 'mailto:info@erpsolutions.com'
    },
    {
      icon: '📞',
      title: 'Call Us',
      description: 'Mon-Fri from 8am to 5pm',
      details: '+254714648099',
      link: 'tel:+254714648099'
    },
    {
      icon: '💬',
      title: 'Live Chat',
      description: 'Instant support available',
      details: 'Start Chat',
      link: '#chat'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      description: 'Our headquarters',
      details: '123 Business Ave, Suite 100',
      link: '#map'
    }
  ];

  const faqs = [
    {
      question: 'How long does ERP implementation typically take?',
      answer: 'Implementation timelines vary based on business size and complexity, but typically range from 3-12 months for most organizations.'
    },
    {
      question: 'Do you provide training and support?',
      answer: 'Yes, we provide comprehensive training for your team and offer 24/7 support with dedicated account managers.'
    },
    {
      question: 'Can you integrate with our existing systems?',
      answer: 'Absolutely! We specialize in seamless integration with existing CRM, accounting, and other business systems.'
    },
    {
      question: 'What industries do you specialize in?',
      answer: 'We have expertise in manufacturing, retail, healthcare, education, logistics, and many other industries.'
    }
  ];

  return (
    <>
      <Navbar />
      {/* place this id at the very top of the contact page */}
      <main id="contact-top" className="min-h-screen bg-white dark:bg-gray-900">
        {/* Header Section */}
        <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
                Get In Touch
              </h1>
              <p className="text-xl md:text-2xl text-primary-100 max-w-3xl mx-auto">
                Ready to transform your business? Let's start the conversation about your ERP needs.
              </p>
            </div>
          </div>
        </section>

        {/* Contact Methods Section */}
        <section className="py-16 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {contactInfo.map((item, index) => (
                <AnimatedCard 
                  key={item.title}
                  animation="slide-up"
                  delay={index * 100}
                  className="text-center p-6 group hover:shadow-xl transition-all duration-300"
                >
                  <a href={item.link} className="block group">
                    <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-200">
                      {item.icon}
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors duration-200">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
                      {item.description}
                    </p>
                    <p className="text-primary-500 dark:text-primary-400 font-medium">
                      {item.details}
                    </p>
                  </a>
                </AnimatedCard>
              ))}
            </div>
          </div>
        </section>

        {/* Main Content Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Form Section */}
              <div className="lg:col-span-2">
                <div className="mb-8">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    Send Us a Message
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 text-lg">
                    Fill out the form below and our team will get back to you within 24 hours.
                  </p>
                </div>

                {/* Inquiry Type Tabs */}
                <div className="mb-8">
                  <div className="flex flex-wrap gap-2">
                    {contactTabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`flex items-center px-4 py-3 rounded-lg border transition-all duration-200 ${
                          activeTab === tab.id
                            ? 'bg-primary-500 text-white border-primary-500 shadow-lg'
                            : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 border-gray-300 dark:border-gray-600 hover:border-primary-300 dark:hover:border-primary-600'
                        }`}
                      >
                        <span className="text-lg mr-2">{tab.icon}</span>
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Contact Form */}
                <ContactForm 
                  title={null}
                  subtitle={null}
                  showAdditionalInfo={true}
                  compact={false}
                />
              </div>

              {/* Sidebar */}
              <div className="space-y-8">
                {/* Office Hours */}
                <AnimatedCard className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Office Hours
                  </h3>
                  <div className="space-y-3">
                    {[
                      { day: 'Monday - Friday', hours: '8:00 AM - 6:00 PM' },
                      { day: 'Saturday', hours: '9:00 AM - 2:00 PM' },
                      { day: 'Sunday', hours: 'Closed' }
                    ].map((schedule, index) => (
                      <div key={schedule.day} className="flex justify-between items-center py-2 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                        <span className="text-gray-700 dark:text-gray-300 font-medium">
                          {schedule.day}
                        </span>
                        <span className="text-gray-600 dark:text-gray-400">
                          {schedule.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </AnimatedCard>

                {/* Emergency Support */}
                <AnimatedCard className="p-6 bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800">
                  <div className="text-center">
                    <div className="text-3xl mb-2">🚨</div>
                    <h3 className="text-lg font-bold text-red-800 dark:text-red-200 mb-2">
                      Emergency Support
                    </h3>
                    <p className="text-red-700 dark:text-red-300 text-sm mb-4">
                      24/7 critical system support for existing clients
                    </p>
                    <a 
                      href="tel:+15551234567"
                      className="inline-block bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-200"
                    >
                      Call Emergency Line
                    </a>
                  </div>
                </AnimatedCard>

                {/* FAQ Preview */}
                <AnimatedCard className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Frequently Asked Questions
                  </h3>
                  <div className="space-y-4">
                    {faqs.slice(0, 3).map((faq, index) => (
                      <div key={index} className="border-l-4 border-primary-500 pl-4">
                        <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-1">
                          {faq.question}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400 text-xs line-clamp-2">
                          {faq.answer}
                        </p>
                      </div>
                    ))}
                  </div>
                  <button className="w-full mt-4 text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 font-medium text-sm text-center py-2 border border-gray-200 dark:border-gray-700 rounded-lg transition-colors duration-200">
                    View All FAQs
                  </button>
                </AnimatedCard>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Map Section */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                Our Global Offices
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                With teams around the world, we're always close to serve you better, no matter your timezone.
              </p>
            </div>
            <InteractiveMap />
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <AnimatedCard className="p-12 bg-gradient-to-br from-primary-500 to-accent-500 text-white">
              <h2 className="text-3xl md:text-4xl font-bold mb-4">
                Start Your ERP Journey Today
              </h2>
              <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
                Join 500+ companies that have transformed their operations with our ERP solutions.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <button className="bg-white text-primary-600 hover:bg-gray-100 font-semibold px-8 py-4 rounded-xl transition-colors duration-200">
                  Request a Demo
                </button>
                <button className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-primary-600 font-semibold px-8 py-4 rounded-xl transition-all duration-200">
                  Download Brochure
                </button>
              </div>
            </AnimatedCard>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
};

export default Contact;