import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import FloatingCTAs from '../components/layout/FloatingCTAs';
import ContactForm from '../components/shared/ContactForm';
import AnimatedCard from '../components/ui/AnimatedCard';

const ProductDetail = () => {
  const { productId } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [selectedImage, setSelectedImage] = useState(0);

  // Mock product data - in real app, this would come from an API
  useEffect(() => {
    const fetchProduct = async () => {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      const mockProducts = {
        'manufacturing-erp': {
          id: 'manufacturing-erp',
          title: 'Manufacturing ERP Pro',
          subtitle: 'Complete manufacturing process management solution',
          description: 'Transform your manufacturing operations with our comprehensive ERP solution designed specifically for the manufacturing industry. Streamline production, optimize inventory, and enhance supply chain visibility.',
          category: 'Manufacturing',
          price: 'Custom Pricing',
          rating: 4.8,
          reviewCount: 142,
          status: 'available',
          images: [
            '/images/products/manufacturing-dashboard.jpg',
            '/images/products/manufacturing-analytics.jpg',
            '/images/products/manufacturing-inventory.jpg'
          ],
          features: [
            'Production Planning & Scheduling',
            'Quality Control Management',
            'Supply Chain Optimization',
            'Inventory Management',
            'Real-time Analytics',
            'IoT Integration',
            'Predictive Maintenance',
            'Compliance Management'
          ],
          specifications: {
            'Deployment': 'Cloud, On-premise, Hybrid',
            'Users': 'Unlimited',
            'Support': '24/7 Premium Support',
            'Training': 'Included',
            'Integration': 'API-first Architecture',
            'Security': 'Enterprise-grade'
          },
          benefits: [
            {
              icon: '📈',
              title: 'Increase Efficiency',
              description: 'Automate processes and reduce manual work by up to 70%'
            },
            {
              icon: '💰',
              title: 'Reduce Costs',
              description: 'Optimize inventory and reduce waste with predictive analytics'
            },
            {
              icon: '🚀',
              title: 'Scale Faster',
              description: 'Grow your operations without infrastructure limitations'
            },
            {
              icon: '🛡️',
              title: 'Ensure Compliance',
              description: 'Stay compliant with industry regulations automatically'
            }
          ],
          testimonials: [
            {
              name: 'John Manufacturing',
              role: 'Operations Director',
              company: 'AutoParts Inc',
              content: 'This ERP transformed our production line. We saw a 45% efficiency increase in just 6 months.',
              rating: 5
            },
            {
              name: 'Sarah Chen',
              role: 'CEO',
              company: 'Precision Tools Co',
              content: 'The inventory optimization alone paid for the system in the first year. Incredible ROI.',
              rating: 5
            }
          ]
        }
      };

      setProduct(mockProducts[productId] || mockProducts['manufacturing-erp']);
      setLoading(false);
    };

    fetchProduct();
  }, [productId]);

  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'features', label: 'Features' },
    { id: 'specifications', label: 'Specifications' },
    { id: 'testimonials', label: 'Testimonials' },
    { id: 'pricing', label: 'Pricing' }
  ];

  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) => (
      <svg
        key={index}
        className={`w-5 h-5 ${index < rating ? 'text-yellow-400' : 'text-gray-300'}`}
        fill="currentColor"
        viewBox="0 0 20 20"
      >
        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
      </svg>
    ));
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">Product Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400">The product you're looking for doesn't exist.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors duration-200">
      <Navbar />
      
      {/* Header Section */}
      <section className="pt-32 pb-20 bg-gradient-to-br from-primary-900 to-primary-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-800/50 text-primary-100 text-sm font-medium mb-6">
                {product.category} Solution
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                {product.title}
              </h1>
              <p className="text-xl text-primary-100 mb-6">
                {product.subtitle}
              </p>
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  {renderStars(Math.floor(product.rating))}
                  <span className="ml-2 text-primary-200">({product.reviewCount} reviews)</span>
                </div>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                  product.status === 'available' 
                    ? 'bg-green-500 text-white' 
                    : 'bg-yellow-500 text-white'
                }`}>
                  {product.status === 'available' ? 'Available' : 'Coming Soon'}
                </span>
              </div>
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="btn-accent text-lg px-8 py-4 rounded-xl">
                  Request Demo
                </button>
                <button className="bg-white/10 hover:bg-white/20 text-white text-lg px-8 py-4 rounded-xl backdrop-blur-sm border border-white/20">
                  Download Brochure
                </button>
              </div>
            </div>
            
            {/* Product Image */}
            <div className="relative">
              <AnimatedCard className="overflow-hidden">
                <img
                  src={product.images[selectedImage]}
                  alt={product.title}
                  className="w-full h-64 lg:h-80 object-cover"
                />
              </AnimatedCard>
              {/* Image Thumbnails */}
              <div className="flex space-x-2 mt-4">
                {product.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-all duration-200 ${
                      selectedImage === index 
                        ? 'border-primary-500 shadow-lg' 
                        : 'border-gray-300 dark:border-gray-600 hover:border-primary-300'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.title} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Tabs Navigation */}
          <div className="border-b border-gray-200 dark:border-gray-700 mb-12">
            <div className="flex flex-wrap gap-4">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-4 px-1 font-medium text-lg border-b-2 transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'border-primary-500 text-primary-500 dark:text-primary-400'
                      : 'border-transparent text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Tab Content */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Product Overview</h2>
                  <p className="text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
                    {product.description}
                  </p>
                  
                  {/* Benefits Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                    {product.benefits.map((benefit, index) => (
                      <AnimatedCard 
                        key={benefit.title}
                        animation="slide-up"
                        delay={index * 100}
                        className="p-6"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="text-3xl">{benefit.icon}</div>
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                              {benefit.title}
                            </h3>
                            <p className="text-gray-600 dark:text-gray-400">
                              {benefit.description}
                            </p>
                          </div>
                        </div>
                      </AnimatedCard>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'features' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Key Features</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {product.features.map((feature, index) => (
                      <div key={feature} className="flex items-center space-x-3 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <svg className="w-5 h-5 text-green-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'specifications' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Technical Specifications</h2>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6">
                    <div className="space-y-4">
                      {Object.entries(product.specifications).map(([key, value]) => (
                        <div key={key} className="flex justify-between items-center py-3 border-b border-gray-200 dark:border-gray-700 last:border-b-0">
                          <span className="font-semibold text-gray-700 dark:text-gray-300">{key}</span>
                          <span className="text-gray-600 dark:text-gray-400">{value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'testimonials' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Customer Testimonials</h2>
                  <div className="space-y-6">
                    {product.testimonials.map((testimonial, index) => (
                      <AnimatedCard key={index} className="p-6">
                        <div className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                            {testimonial.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex-1">
                            <div className="flex items-center justify-between mb-2">
                              <div>
                                <h4 className="font-semibold text-gray-900 dark:text-white">{testimonial.name}</h4>
                                <p className="text-gray-600 dark:text-gray-400 text-sm">
                                  {testimonial.role}, {testimonial.company}
                                </p>
                              </div>
                              <div className="flex">
                                {renderStars(testimonial.rating)}
                              </div>
                            </div>
                            <p className="text-gray-700 dark:text-gray-300 italic">
                              "{testimonial.content}"
                            </p>
                          </div>
                        </div>
                      </AnimatedCard>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'pricing' && (
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-6">Pricing Options</h2>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[
                      {
                        name: 'Starter',
                        price: '$999',
                        period: 'per month',
                        features: ['Up to 10 users', 'Basic features', 'Email support', 'Standard security']
                      },
                      {
                        name: 'Professional',
                        price: '$2,499',
                        period: 'per month',
                        features: ['Up to 50 users', 'Advanced features', 'Priority support', 'Enhanced security', 'Custom reports'],
                        popular: true
                      },
                      {
                        name: 'Enterprise',
                        price: 'Custom',
                        period: 'tailored pricing',
                        features: ['Unlimited users', 'All features', '24/7 dedicated support', 'Enterprise security', 'Custom development']
                      }
                    ].map((plan, index) => (
                      <AnimatedCard 
                        key={plan.name}
                        animation="slide-up"
                        delay={index * 100}
                        className={`p-6 text-center relative ${
                          plan.popular ? 'ring-2 ring-accent-500' : ''
                        }`}
                      >
                        {plan.popular && (
                          <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <span className="bg-accent-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                              Most Popular
                            </span>
                          </div>
                        )}
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{plan.name}</h3>
                        <div className="mb-4">
                          <span className="text-4xl font-bold text-gray-900 dark:text-white">{plan.price}</span>
                          <span className="text-gray-600 dark:text-gray-400">/{plan.period}</span>
                        </div>
                        <ul className="space-y-2 mb-6">
                          {plan.features.map((feature, idx) => (
                            <li key={idx} className="text-gray-600 dark:text-gray-400 text-sm">
                              {feature}
                            </li>
                          ))}
                        </ul>
                        <button className={`w-full py-3 rounded-lg font-semibold transition-colors duration-200 ${
                          plan.popular 
                            ? 'btn-accent' 
                            : 'btn-primary'
                        }`}>
                          Get Started
                        </button>
                      </AnimatedCard>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar - Contact Form */}
            <div>
              <ContactForm 
                title="Request More Information"
                subtitle="Get detailed pricing and features for your business"
                showAdditionalInfo={false}
                compact={true}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Related Products Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Related Solutions
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400">
              Explore other ERP solutions tailored for different industries
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: 'Retail ERP Suite',
                description: 'Complete retail management with POS and e-commerce integration',
                category: 'Retail',
                price: 'From $799/month'
              },
              {
                title: 'Healthcare ERP',
                description: 'HIPAA-compliant patient and practice management solution',
                category: 'Healthcare',
                price: 'Custom Pricing'
              },
              {
                title: 'Education ERP',
                description: 'Comprehensive management for educational institutions',
                category: 'Education',
                price: 'From $599/month'
              }
            ].map((related, index) => (
              <AnimatedCard 
                key={related.title}
                animation="slide-up"
                delay={index * 100}
                className="p-6 text-center group cursor-pointer hover:shadow-xl transition-all duration-300"
              >
                <div className="text-4xl mb-4">📊</div>
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2 group-hover:text-primary-500 transition-colors duration-200">
                  {related.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  {related.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-medium">
                    {related.category}
                  </span>
                  <span className="text-gray-900 dark:text-white font-semibold">
                    {related.price}
                  </span>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>

      <FloatingCTAs />
      <Footer />
    </div>
  );
};

export default ProductDetail;