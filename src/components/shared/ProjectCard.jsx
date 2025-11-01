import { useState } from 'react';
import AnimatedCard from '../ui/AnimatedCard';

const ProjectCard = ({ 
  project,
  variant = 'default',
  onViewDetails,
  onContact
}) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const {
    id,
    title,
    description,
    image,
    category,
    technologies = [],
    status = 'completed',
    duration,
    client,
    results = [],
    featured = false
  } = project;

  const statusColors = {
    completed: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    inProgress: 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
    planned: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    onHold: 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
  };

  const statusIcons = {
    completed: '✅',
    inProgress: '🔄',
    planned: '📅',
    onHold: '⏸️'
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  const handleImageError = () => {
    setImageError(true);
    setImageLoaded(true);
  };

  const getPlaceholderImage = (category) => {
    const placeholders = {
      manufacturing: '/images/placeholders/manufacturing.jpg',
      retail: '/images/placeholders/retail.jpg',
      healthcare: '/images/placeholders/healthcare.jpg',
      education: '/images/placeholders/education.jpg',
      default: '/images/placeholders/project.jpg'
    };
    return placeholders[category] || placeholders.default;
  };

  const renderResults = () => {
    if (variant === 'compact') return null;
    
    return (
      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
        <h4 className="text-sm font-semibold text-gray-900 dark:text-white mb-2">Key Results:</h4>
        <ul className="space-y-1">
          {results.slice(0, 3).map((result, index) => (
            <li key={index} className="flex items-center text-sm text-gray-600 dark:text-gray-400">
              <svg className="w-4 h-4 text-green-500 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              {result}
            </li>
          ))}
        </ul>
      </div>
    );
  };

  const renderCompact = () => (
    <AnimatedCard 
      className="p-4 cursor-pointer group"
      onClick={onViewDetails}
    >
      <div className="flex items-start space-x-4">
        {/* Project Image */}
        <div className="flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden bg-gray-200 dark:bg-gray-700">
          {!imageError ? (
            <img
              src={image || getPlaceholderImage(category)}
              alt={title}
              className={`w-full h-full object-cover transition-opacity duration-300 ${
                imageLoaded ? 'opacity-100' : 'opacity-0'
              }`}
              onLoad={handleImageLoad}
              onError={handleImageError}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-lg">
              {category?.charAt(0).toUpperCase()}
            </div>
          )}
        </div>

        {/* Project Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between mb-1">
            <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-primary-500 transition-colors duration-200 truncate">
              {title}
            </h3>
            <span className="flex items-center text-xs font-medium px-2 py-1 rounded-full ml-2 flex-shrink-0">
              <span className="mr-1">{statusIcons[status]}</span>
              <span className="capitalize">{status}</span>
            </span>
          </div>
          
          <p className="text-gray-600 dark:text-gray-400 text-sm line-clamp-2 mb-2">
            {description}
          </p>

          <div className="flex items-center justify-between">
            <span className="inline-block bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-2 py-1 rounded text-xs font-medium">
              {category}
            </span>
            <span className="text-xs text-gray-500 dark:text-gray-400">
              {duration}
            </span>
          </div>
        </div>
      </div>
    </AnimatedCard>
  );

  const renderDefault = () => (
    <AnimatedCard 
      className="overflow-hidden group cursor-pointer"
      onClick={onViewDetails}
    >
      {/* Featured Badge */}
      {featured && (
        <div className="absolute top-4 left-4 z-10">
          <span className="bg-accent-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-lg">
            ⭐ Featured
          </span>
        </div>
      )}

      {/* Project Image */}
      <div className="relative h-48 bg-gray-200 dark:bg-gray-700 overflow-hidden">
        {!imageError ? (
          <img
            src={image || getPlaceholderImage(category)}
            alt={title}
            className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-110 ${
              imageLoaded ? 'opacity-100' : 'opacity-0'
            }`}
            onLoad={handleImageLoad}
            onError={handleImageError}
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-white text-4xl">
            {category?.charAt(0).toUpperCase()}
          </div>
        )}
        
        {/* Overlay */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />
        
        {/* Status Badge */}
        <div className="absolute top-4 right-4">
          <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
            <span className="mr-1">{statusIcons[status]}</span>
            {status.charAt(0).toUpperCase() + status.slice(1)}
          </span>
        </div>
      </div>

      {/* Project Content */}
      <div className="p-6">
        {/* Category */}
        <div className="flex items-center justify-between mb-3">
          <span className="inline-block bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 px-3 py-1 rounded-full text-sm font-medium">
            {category}
          </span>
          {duration && (
            <span className="text-sm text-gray-500 dark:text-gray-400">
              {duration}
            </span>
          )}
        </div>

        {/* Title & Description */}
        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-primary-500 transition-colors duration-200">
          {title}
        </h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
          {description}
        </p>

        {/* Client Info */}
        {client && (
          <div className="flex items-center mb-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white font-bold text-sm mr-3">
              {client.name?.split(' ').map(n => n[0]).join('') || 'C'}
            </div>
            <div>
              <div className="text-sm font-medium text-gray-900 dark:text-white">
                {client.name}
              </div>
              {client.industry && (
                <div className="text-xs text-gray-500 dark:text-gray-400">
                  {client.industry}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Technologies */}
        {technologies.length > 0 && (
          <div className="mb-4">
            <div className="flex flex-wrap gap-2">
              {technologies.slice(0, 4).map((tech, index) => (
                <span
                  key={index}
                  className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-1 rounded text-xs font-medium"
                >
                  {tech}
                </span>
              ))}
              {technologies.length > 4 && (
                <span className="inline-block bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-400 px-2 py-1 rounded text-xs font-medium">
                  +{technologies.length - 4} more
                </span>
              )}
            </div>
          </div>
        )}

        {/* Results */}
        {renderResults()}

        {/* Actions */}
        <div className="flex items-center justify-between mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onViewDetails?.();
            }}
            className="text-primary-500 dark:text-primary-400 hover:text-primary-600 dark:hover:text-primary-300 font-medium text-sm flex items-center transition-colors duration-200"
          >
            View Case Study
            <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              onContact?.();
            }}
            className="btn-primary text-sm px-4 py-2 rounded-lg"
          >
            Similar Project
          </button>
        </div>
      </div>
    </AnimatedCard>
  );

  return variant === 'compact' ? renderCompact() : renderDefault();
};

export default ProjectCard;