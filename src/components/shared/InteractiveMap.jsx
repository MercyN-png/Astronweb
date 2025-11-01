import { useState, useEffect } from 'react';
import AnimatedCard from '../ui/AnimatedCard';

const InteractiveMap = () => {
  const [selectedLocation, setSelectedLocation] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const locations = [
    {
      id: 1,
      name: 'North America HQ',
      address: '123 Business Ave, New York, NY 10001',
      phone: '+1 (555) 123-4567',
      email: 'na@erpsolutions.com',
      coordinates: { x: 25, y: 40 },
      type: 'headquarters',
      hours: 'Mon-Fri: 9AM-6PM EST'
    },
    {
      id: 2,
      name: 'Europe Office',
      address: '456 Innovation St, London, UK EC1A 1BB',
      phone: '+44 20 7946 0958',
      email: 'eu@erpsolutions.com',
      coordinates: { x: 48, y: 35 },
      type: 'regional',
      hours: 'Mon-Fri: 9AM-6PM GMT'
    },
    {
      id: 3,
      name: 'Asia Pacific Office',
      address: '789 Tech Park, Singapore 018989',
      phone: '+65 6123 4567',
      email: 'ap@erpsolutions.com',
      coordinates: { x: 75, y: 55 },
      type: 'regional',
      hours: 'Mon-Fri: 9AM-6PM SGT'
    },
    {
      id: 4,
      name: 'Australia Office',
      address: '321 Digital Lane, Sydney, NSW 2000',
      phone: '+61 2 9876 5432',
      email: 'au@erpsolutions.com',
      coordinates: { x: 85, y: 75 },
      type: 'regional',
      hours: 'Mon-Fri: 9AM-6PM AEST'
    }
  ];

  useEffect(() => {
    // Simulate map loading
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleLocationClick = (location) => {
    setSelectedLocation(location);
  };

  const handleMapClick = (e) => {
    // Close location details if clicking outside
    if (e.target.classList.contains('map-background')) {
      setSelectedLocation(null);
    }
  };

  if (isLoading) {
    return (
      <AnimatedCard className="p-8">
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </AnimatedCard>
    );
  }

  return (
    <AnimatedCard className="p-6">
      <div className="text-center mb-6">
        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Our Global Presence
        </h3>
        <p className="text-gray-600 dark:text-gray-400">
          With offices worldwide, we're always close to serve you better
        </p>
      </div>

      <div className="relative">
        {/* World Map Background */}
        <div 
          className="map-background relative bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-800 dark:to-gray-700 rounded-2xl p-8 cursor-pointer"
          onClick={handleMapClick}
        >
          {/* Simplified World Map SVG */}
          <svg 
            viewBox="0 0 100 100" 
            className="w-full h-64"
          >
            {/* Continents - Simplified shapes */}
            <path
              d="M15,30 Q25,25 35,30 Q40,35 30,40 Q25,45 15,40 Z"
              fill="rgba(34, 197, 94, 0.2)"
              stroke="rgba(34, 197, 94, 0.5)"
              strokeWidth="0.5"
            />
            <path
              d="M40,20 Q50,15 60,20 Q70,25 65,35 Q55,40 45,35 Q40,30 40,20 Z"
              fill="rgba(59, 130, 246, 0.2)"
              stroke="rgba(59, 130, 246, 0.5)"
              strokeWidth="0.5"
            />
            <path
              d="M20,60 Q30,55 40,60 Q50,65 45,75 Q35,80 25,75 Z"
              fill="rgba(249, 115, 22, 0.2)"
              stroke="rgba(249, 115, 22, 0.5)"
              strokeWidth="0.5"
            />
            <path
              d="M60,50 Q70,45 80,50 Q85,60 75,65 Q65,70 55,65 Z"
              fill="rgba(168, 85, 247, 0.2)"
              stroke="rgba(168, 85, 247, 0.5)"
              strokeWidth="0.5"
            />

            {/* Location Markers */}
            {locations.map((location) => (
              <g key={location.id}>
                {/* Pulsing circle effect */}
                <circle
                  cx={location.coordinates.x}
                  cy={location.coordinates.y}
                  r="3"
                  fill="rgba(239, 68, 68, 0.3)"
                  className="animate-ping"
                />
                {/* Main marker */}
                <circle
                  cx={location.coordinates.x}
                  cy={location.coordinates.y}
                  r="2"
                  fill="#EF4444"
                  stroke="#FFFFFF"
                  strokeWidth="1"
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedLocation?.id === location.id ? 'scale-150' : 'hover:scale-125'
                  }`}
                  onClick={() => handleLocationClick(location)}
                />
                {/* Tooltip line */}
                <line
                  x1={location.coordinates.x}
                  y1={location.coordinates.y - 8}
                  x2={location.coordinates.x}
                  y2={location.coordinates.y - 3}
                  stroke="#EF4444"
                  strokeWidth="1"
                  className={selectedLocation?.id === location.id ? 'opacity-100' : 'opacity-0'}
                />
                {/* Location name */}
                <text
                  x={location.coordinates.x}
                  y={location.coordinates.y - 10}
                  textAnchor="middle"
                  className={`text-xs font-semibold transition-opacity duration-200 ${
                    selectedLocation?.id === location.id ? 'opacity-100' : 'opacity-0'
                  } fill-gray-800 dark:fill-white`}
                >
                  {location.name.split(' ')[0]}
                </text>
              </g>
            ))}
          </svg>

          {/* Location Details Panel */}
          {selectedLocation && (
            <div className="absolute top-4 right-4 w-64 bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 border border-gray-200 dark:border-gray-700 animate-slide-up">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white text-sm">
                    {selectedLocation.name}
                  </h4>
                  <span className={`inline-block px-2 py-1 rounded-full text-xs font-medium ${
                    selectedLocation.type === 'headquarters' 
                      ? 'bg-primary-100 text-primary-800 dark:bg-primary-900 dark:text-primary-200'
                      : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
                  }`}>
                    {selectedLocation.type === 'headquarters' ? 'HQ' : 'Regional'}
                  </span>
                </div>
                <button
                  onClick={() => setSelectedLocation(null)}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors duration-200"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="space-y-2 text-sm">
                <div className="flex items-start">
                  <svg className="w-4 h-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                  <span className="text-gray-600 dark:text-gray-400">{selectedLocation.address}</span>
                </div>
                
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                  <a href={`tel:${selectedLocation.phone}`} className="text-primary-600 dark:text-primary-400 hover:underline">
                    {selectedLocation.phone}
                  </a>
                </div>
                
                <div className="flex items-center">
                  <svg className="w-4 h-4 text-gray-400 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href={`mailto:${selectedLocation.email}`} className="text-primary-600 dark:text-primary-400 hover:underline">
                    {selectedLocation.email}
                  </a>
                </div>
                
                <div className="flex items-start">
                  <svg className="w-4 h-4 text-gray-400 mt-0.5 mr-2 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span className="text-gray-600 dark:text-gray-400 text-xs">{selectedLocation.hours}</span>
                </div>
              </div>

              <button className="w-full mt-4 btn-primary py-2 text-sm rounded-lg">
                Get Directions
              </button>
            </div>
          )}
        </div>

        {/* Location List */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          {locations.map((location) => (
            <div
              key={location.id}
              className={`p-4 rounded-lg border transition-all duration-200 cursor-pointer ${
                selectedLocation?.id === location.id
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
              }`}
              onClick={() => handleLocationClick(location)}
            >
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-semibold text-gray-900 dark:text-white text-sm">
                    {location.name}
                  </h4>
                  <p className="text-gray-500 dark:text-gray-400 text-xs mt-1">
                    {location.address.split(',')[0]}
                  </p>
                </div>
                <div className={`w-2 h-2 rounded-full ${
                  location.type === 'headquarters' ? 'bg-primary-500' : 'bg-accent-500'
                }`} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </AnimatedCard>
  );
};

export default InteractiveMap;