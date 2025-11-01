import React from 'react';
import { motion } from 'framer-motion';

export default function HardwareSolutions() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-4">Hardware Solutions</h1>
        <p className="text-gray-600 mb-6">Custom applications, integrations, and SaaS to accelerate your business.</p>
        <div className="bg-white/5 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Capabilities</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Custom Web & Mobile Apps</li>
            <li>Third-party Integrations</li>
            <li>API Design & Automation</li>
          </ul>
        </div>
      </div>
    </motion.main>
  );
}