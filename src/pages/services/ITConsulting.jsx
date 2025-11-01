import React from 'react';
import { motion } from 'framer-motion';

export default function ITConsulting() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-4">IT Consulting</h1>
        <p className="text-gray-600 mb-6">Strategic IT advisory to align technology with business goals.</p>
        <div className="bg-white/5 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Consulting Areas</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Digital Transformation</li>
            <li>Security Assessments</li>
            <li>Roadmapping & Architecture</li>
          </ul>
        </div>
      </div>
    </motion.main>
  );
}