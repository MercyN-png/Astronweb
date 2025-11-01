import { useState, useEffect } from 'react';

const LogoCarousel = ({ 
  logos = [], 
  autoPlay = true, 
  speed = 5000,
  pauseOnHover = true 
}) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Default logos if none provided
  const defaultLogos = [
    { name: 'Microsoft', src: '/images/logos/microsoft.svg', color: 'text-blue-600' },
    { name: 'Google', src: '/images/logos/google.svg', color: 'text-red-500' },
    { name: 'Amazon', src: '/images/logos/amazon.svg', color: 'text-orange-500' },
    { name: 'IBM', src: '/images/logos/ibm.svg', color: 'text-blue-500' },
    { name: 'Oracle', src: '/images/logos/oracle.svg', color: 'text-red-600' },
    { name: 'SAP', src: '/images/logos/sap.svg', color: 'text-blue-400' },
  ];

  const displayLogos = logos.length > 0 ? logos : defaultLogos;

  // Auto-play functionality
  useEffect(() => {
    if (!autoPlay || isPaused) return;

    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % displayLogos.length);
    }, speed);

    return () => clearInterval(interval);
  }, [autoPlay, speed, isPaused, displayLogos.length]);

  const handleMouseEnter = () => {
    if (pauseOnHover) setIsPaused(true);
  };

  const handleMouseLeave = () => {
    if (pauseOnHover) setIsPaused(false);
  };

  const goToSlide = (index) => {
    setCurrentIndex(index);
  };

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % displayLogos.length);
  };

  const goToPrev = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + displayLogos.length) % displayLogos.length);
  };

  return (
    <div 
      className="relative w-full max-w-6xl mx-auto px-4"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Carousel Container */}
      <div className="overflow-hidden rounded-lg">
        <div className="relative h-32">
          {/* Current Logo Display */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center transform transition-all duration-500 ease-in-out">
              {/* You can replace this with actual logo images */}
              <div className={`text-4xl font-bold ${displayLogos[currentIndex]?.color || 'text-gray-600'}`}>
                {displayLogos[currentIndex]?.name}
              </div>
              <p className="text-gray-500 dark:text-gray-400 mt-2 text-sm">
                Trusted Partner
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Dots */}
      <div className="flex justify-center space-x-2 mt-6">
        {displayLogos.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentIndex 
                ? 'bg-primary-500' 
                : 'bg-gray-300 dark:bg-gray-600 hover:bg-gray-400'
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrev}
        className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
        aria-label="Previous logo"
      >
        <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      <button
        onClick={goToNext}
        className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-white dark:bg-gray-800 p-2 rounded-full shadow-lg hover:shadow-xl transition-all duration-200 hover:scale-110"
        aria-label="Next logo"
      >
        <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
        </svg>
      </button>

      {/* Auto-play indicator */}
      {autoPlay && (
        <div className="flex justify-center items-center mt-4 space-x-2">
          <div className={`w-2 h-2 rounded-full ${isPaused ? 'bg-yellow-500' : 'bg-green-500'}`} />
          <span className="text-xs text-gray-500 dark:text-gray-400">
            {isPaused ? 'Paused' : 'Auto-playing'}
          </span>
        </div>
      )}
    </div>
  );
};

export default LogoCarousel;