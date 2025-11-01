import React from 'react';
import { motion } from 'framer-motion';

export default function CloudServices() {
  return (
    <motion.main initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="min-h-screen py-12">
      <div className="max-w-6xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-4">Cloud Services</h1>
        <p className="text-gray-600 mb-6">Cloud migration, managed cloud platforms and secure hosting.</p>
        <div className="bg-white/5 rounded-xl p-6 shadow-lg">
          <h2 className="text-2xl font-semibold mb-2">Cloud Capabilities</h2>
          <ul className="list-disc list-inside space-y-2 text-gray-600">
            <li>Cloud Migration & Architecture</li>
            <li>Managed Kubernetes & Containers</li>
            <li>Backup & Disaster Recovery</li>
          </ul>
        </div>
      </div>
    </motion.main>
  );
}