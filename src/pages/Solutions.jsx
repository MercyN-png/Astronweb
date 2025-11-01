import React from 'react';
import { motion } from 'framer-motion';

const ERPSystems = () => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-7xl mx-auto px-4 py-12"
    >
      <h1 className="text-4xl font-bold mb-8">ERP Systems</h1>
      <div className="grid md:grid-cols-2 gap-8">
        <div className="space-y-4">
          <h2 className="text-2xl font-semibold">Enterprise Resource Planning Solutions</h2>
          <p className="text-gray-600 dark:text-gray-300">
            Our comprehensive ERP solutions help businesses streamline operations,
            integrate departments, and boost productivity through:
          </p>
          <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
            <li>Financial Management</li>
            <li>Inventory Control</li>
            <li>Supply Chain Management</li>
            <li>Human Resources</li>
            <li>Customer Relationship Management</li>
          </ul>
        </div>
        <div className="bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg p-8 text-white">
          <h3 className="text-xl font-semibold mb-4">Why Choose Our ERP?</h3>
          <ul className="space-y-3">
            <li>✓ Scalable Solutions</li>
            <li>✓ Industry-Specific Features</li>
            <li>✓ Cloud-Based Access</li>
            <li>✓ Real-Time Analytics</li>
            <li>✓ 24/7 Support</li>
          </ul>
        </div>
      </div>
    </motion.div>
  );
};

export default ERPSystems;