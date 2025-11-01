import { useState } from 'react';

const FloatingCTAs = () => {
  const [isVisible, setIsVisible] = useState(true);

  const actions = [
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
        </svg>
      ),
      label: 'Call Us',
      href: 'tel:+1234567890',
      color: 'bg-green-500 hover:bg-green-600'
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      label: 'Email',
      href: 'mailto:info@erpsolutions.com',
      color: 'bg-blue-500 hover:bg-blue-600'
    },
    {
      icon: (
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 10h.01M12 10h.01M16 10h.01M9 16H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-5l-5 5v-5z" />
        </svg>
      ),
      label: 'Chat',
      href: '#chat',
      color: 'bg-purple-500 hover:bg-purple-600'
    }
  ];

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-40 space-y-3">
      {actions.map((action, index) => (
        <div key={action.label} className="flex items-center space-x-3">
          {/* Label */}
          <span className="bg-gray-800 dark:bg-gray-700 text-white text-sm font-medium px-3 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
            {action.label}
          </span>
          
          {/* Action Button */}
          <a
            href={action.href}
            className={`${action.color} text-white p-4 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 transform hover:scale-110 group animate-float`}
            style={{ animationDelay: `${index * 0.1}s` }}
            aria-label={action.label}
          >
            {action.icon}
          </a>
        </div>
      ))}
      
      {/* Close Button */}
      <button
        onClick={() => setIsVisible(false)}
        className="bg-gray-500 hover:bg-gray-600 text-white p-3 rounded-full shadow-lg transition-all duration-200 mt-2"
        aria-label="Hide floating buttons"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>
    </div>
  );
};

export default FloatingCTAs;