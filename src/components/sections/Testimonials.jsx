import { useState } from 'react';
import AnimatedCard from '../ui/AnimatedCard';
import LogoCarousel from '../ui/LogoCarousel';

const Testimonials = () => {
  const [activeTestimonial, setActiveTestimonial] = useState(0);

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'CEO',
      company: 'TechInnovate',
      avatar: '/images/avatars/avatar1.jpg',
      content: 'The ERP implementation transformed our manufacturing processes. We saw a 40% increase in efficiency within the first quarter.',
      rating: 5,
      industry: 'Manufacturing'
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Operations Director',
      company: 'RetailPlus',
      avatar: '/images/avatars/avatar2.jpg',
      content: 'Outstanding support and a robust system. The retail-specific features helped us streamline inventory across 50+ locations.',
      rating: 5,
      industry: 'Retail'
    },
    {
      id: 3,
      name: 'Dr. Emily Rodriguez',
      position: 'Hospital Administrator',
      company: 'MediCare Group',
      avatar: '/images/avatars/avatar3.jpg',
      content: 'HIPAA compliance was our major concern. Their healthcare ERP not only met but exceeded all compliance requirements.',
      rating: 4,
      industry: 'Healthcare'
    },
    {
      id: 4,
      name: 'James Wilson',
      position: 'IT Director',
      company: 'Global Edu Inc',
      avatar: '/images/avatars/avatar4.jpg',
      content: 'The scalability of their education ERP allowed us to seamlessly manage 10,000+ students across multiple campuses.',
      rating: 5,
      industry: 'Education'
    }
  ];

  const stats = [
    { number: '98%', label: 'Client Satisfaction' },
    { number: '40%', label: 'Average Efficiency Gain' },
    { number: '500+', label: 'Successful Implementations' },
    { number: '24/7', label: 'Support Availability' }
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

  return (
    <section id="testimonials" className="py-20 bg-white dark:bg-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Discover how businesses across various industries are transforming their operations with our ERP solutions.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={stat.label} className="text-center">
              <div className="text-3xl md:text-4xl font-bold text-primary-500 dark:text-primary-400 mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600 dark:text-gray-400 font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {/* Main Testimonial */}
          <div className="lg:col-span-1">
            <AnimatedCard className="h-full p-8">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-xl mr-4">
                  {testimonials[activeTestimonial].name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white">
                    {testimonials[activeTestimonial].name}
                  </h4>
                  <p className="text-gray-600 dark:text-gray-400">
                    {testimonials[activeTestimonial].position}, {testimonials[activeTestimonial].company}
                  </p>
                  <div className="flex items-center mt-1">
                    {renderStars(testimonials[activeTestimonial].rating)}
                  </div>
                </div>
              </div>
              <blockquote className="text-gray-700 dark:text-gray-300 text-lg italic mb-6">
                "{testimonials[activeTestimonial].content}"
              </blockquote>
              <div className="flex items-center justify-between">
                <span className="inline-block bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-medium">
                  {testimonials[activeTestimonial].industry}
                </span>
                <div className="flex space-x-2">
                  {testimonials.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveTestimonial(index)}
                      className={`w-3 h-3 rounded-full transition-colors duration-200 ${
                        index === activeTestimonial 
                          ? 'bg-primary-500' 
                          : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </AnimatedCard>
          </div>

          {/* Additional Testimonials */}
          <div className="lg:col-span-1 space-y-6">
            {testimonials.filter((_, index) => index !== activeTestimonial).slice(0, 2).map((testimonial, index) => (
              <AnimatedCard 
                key={testimonial.id}
                className="p-6 cursor-pointer transform hover:scale-105 transition-transform duration-200"
                onClick={() => setActiveTestimonial(testimonials.findIndex(t => t.id === testimonial.id))}
              >
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-400 to-accent-400 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0">
                    {testimonial.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-2">
                      <h5 className="font-semibold text-gray-900 dark:text-white">
                        {testimonial.name}
                      </h5>
                      <div className="flex">
                        {renderStars(testimonial.rating)}
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2">
                      {testimonial.content}
                    </p>
                    <div className="text-xs text-primary-500 dark:text-primary-400 font-medium mt-2">
                      {testimonial.industry}
                    </div>
                  </div>
                </div>
              </AnimatedCard>
            ))}
          </div>
        </div>

        {/* Trusted Companies */}
        <div className="text-center">
          <p className="text-gray-600 dark:text-gray-400 mb-8 text-lg">
            Trusted by 500+ companies worldwide
          </p>
          <LogoCarousel autoPlay={true} speed={3000} />
        </div>
      </div>
    </section>
  );
};

export default Testimonials;