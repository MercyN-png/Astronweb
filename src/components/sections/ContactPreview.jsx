import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const ContactPreview = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you can connect to your email service or backend
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you soon.');
    // Reset form
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: '',
      message: ''
    });
  };

  const contactMethods = [
    {
      icon: '✉️',
      title: 'Email Us',
      description: 'Send us a message directly',
      contact: 'nyomendamercy@gmail.com',
      href: 'mailto:nyomendamercy@gmail.com',
      type: 'email'
    },
    {
      icon: '📞',
      title: 'Call Us',
      description: 'Mon-Fri from 8am to 5pm',
      contact: '+254 714 648099',
      href: 'tel:+254714648099',
      type: 'phone'
    },
    {
      icon: '💬',
      title: 'WhatsApp',
      description: 'Message us on WhatsApp',
      contact: '+254 714 648099',
      href: 'https://wa.me/254714648099',
      type: 'whatsapp'
    },
    {
      icon: '📍',
      title: 'Visit Us',
      description: 'Our headquarters',
      contact: 'Nairobi, Kenya',
      href: 'https://www.google.com/maps?q=-1.2921,36.8219',
      type: 'location'
    }
  ];

  return (
    <motion.section 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="py-20 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Get In Touch
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Ready to start your project? We're here to help you succeed.
          </p>
          <div className="mt-6">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-primary-600 hover:bg-primary-700 transition duration-300"
            >
              View Full Contact Page
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Send us a Message
            </h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="your@email.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="+254 XXX XXX XXX"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Subject *
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                    placeholder="What is this regarding?"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Message *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="5"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Tell us about your project..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full btn-primary py-3 px-6 text-lg"
              >
                Send Message
              </button>
            </form>
          </div>

          {/* Contact Methods */}
          <div>
            <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
              Other Ways to Reach Us
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {contactMethods.map((method, index) => (
                <a
                  key={method.title}
                  href={method.href}
                  target={method.type === 'location' || method.type === 'whatsapp' ? '_blank' : undefined}
                  rel={method.type === 'location' || method.type === 'whatsapp' ? 'noopener noreferrer' : undefined}
                  className="bg-gray-50 dark:bg-gray-800 rounded-xl p-6 text-left group hover:shadow-lg hover:scale-105 transition-all duration-300 border border-gray-200 dark:border-gray-700 w-full no-underline"
                >
                  <div className="text-3xl mb-4 group-hover:scale-110 transition-transform duration-300">
                    {method.icon}
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    {method.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 text-sm mb-3">
                    {method.description}
                  </p>
                  <div className={`font-medium ${
                    method.type === 'email' ? 'text-blue-600 dark:text-blue-400' :
                    method.type === 'phone' ? 'text-green-600 dark:text-green-400' :
                    method.type === 'whatsapp' ? 'text-green-500 dark:text-green-400' :
                    'text-gray-700 dark:text-gray-300'
                  } group-hover:underline`}>
                    {method.contact}
                  </div>
                </a>
              ))}
            </div>

            {/* Quick Contact Info */}
            <div className="mt-8 bg-primary-50 dark:bg-primary-900/20 rounded-2xl p-6">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                Quick Contact
              </h4>
              <div className="space-y-3">
                <a 
                  href="mailto:nyomendamercy@gmail.com"
                  className="flex items-center hover:text-primary-600 transition-colors duration-300"
                >
                  <span className="text-gray-600 dark:text-gray-400 mr-3">📧</span>
                  <span className="text-gray-700 dark:text-gray-300">nyomendamercy@gmail.com</span>
                </a>
                <a 
                  href="tel:+254714648099"
                  className="flex items-center hover:text-primary-600 transition-colors duration-300"
                >
                  <span className="text-gray-600 dark:text-gray-400 mr-3">📞</span>
                  <span className="text-gray-700 dark:text-gray-300">+254 714 648099</span>
                </a>
                <div className="flex items-center">
                  <span className="text-gray-600 dark:text-gray-400 mr-3">🕒</span>
                  <span className="text-gray-700 dark:text-gray-300">Mon - Fri: 8:00 AM - 5:00 PM</span>
                </div>
              </div>
              
              {/* Add social media links if available */}
              <div className="mt-4 flex space-x-4">
                <Link
                  to="/contact"
                  className="text-sm text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                >
                  Full Contact Details →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
};

export default ContactPreview;