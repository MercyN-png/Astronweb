import { useState } from 'react';

const AnimatedCard = ({ 
  children, 
  className = '', 
  hoverEffect = true,
  animation = 'slide-up',
  delay = 0 
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const baseClasses = `
    bg-white dark:bg-gray-800 
    rounded-xl 
    shadow-lg 
    border border-gray-200 dark:border-gray-700
    transition-all duration-300
    overflow-hidden
    ${animation === 'slide-up' ? 'animate-slide-up' : ''}
    ${animation === 'fade-in' ? 'animate-fade-in' : ''}
    ${className}
  `;

  const hoverClasses = hoverEffect ? 
    'hover:shadow-xl hover:scale-105 hover:border-primary-300 dark:hover:border-primary-600' : 
    '';

  return (
    <div 
      className={`${baseClasses} ${hoverClasses}`}
      style={{ animationDelay: `${delay}ms` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated border effect */}
      <div className={`
        absolute inset-0 rounded-xl bg-gradient-to-r from-primary-500 to-accent-500 
        opacity-0 transition-opacity duration-300
        ${isHovered && hoverEffect ? 'opacity-5' : ''}
      `} />
      
      {/* Content */}
      <div className="relative z-10 h-full">
        {children}
      </div>
    </div>
  );
};

// Card Components for consistent usage
export const CardHeader = ({ children, className = '' }) => (
  <div className={`p-6 pb-4 ${className}`}>
    {children}
  </div>
);

export const CardContent = ({ children, className = '' }) => (
  <div className={`p-6 py-4 ${className}`}>
    {children}
  </div>
);

export const CardFooter = ({ children, className = '' }) => (
  <div className={`p-6 pt-4 ${className}`}>
    {children}
  </div>
);

export default AnimatedCard;