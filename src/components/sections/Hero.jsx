import Typewriter from '../ui/Typewriter';
import ParallaxBackground from '../ui/ParallaxBackground';

const Hero = () => {
  const heroTexts = [
    'ERP Solutions',
    'Business Transformation',
    'Digital Innovation',
    'Growth Acceleration'
  ];

  const features = [
    {
      icon: '🚀',
      title: 'Fast Implementation',
      description: 'Quick deployment with minimal disruption'
    },
    {
      icon: '💡',
      title: 'Smart Automation',
      description: 'Automate repetitive tasks and workflows'
    },
    {
      icon: '📊',
      title: 'Real-time Analytics',
      description: 'Make data-driven decisions instantly'
    }
  ];

  return (
    <ParallaxBackground
      speed={0.3}
      minHeight="90vh"
      className="relative"
      overlay={true}
      overlayOpacity={0.6}
      backgroundImage="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Main Content */}
          <div className="text-center lg:text-left space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 text-sm font-medium">
              <span className="w-2 h-2 bg-primary-500 rounded-full mr-2 animate-pulse"></span>
              Trusted by 500+ Companies
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              Transform Your
              <br />
              <Typewriter 
                texts={heroTexts}
                typingSpeed={80}
                deletingSpeed={50}
                pauseTime={2000}
                className="block text-accent-400 mt-2"
              />
            </h1>

            {/* Subtitle */}
            <p className="text-xl text-gray-200 max-w-2xl">
              Streamline your business operations with our cutting-edge ERP solutions. 
              Increase efficiency, reduce costs, and drive growth with our comprehensive platform.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button className="btn-primary text-lg px-8 py-4 rounded-xl transform hover:scale-105 transition-transform duration-200">
                Get Started Free
                <span className="ml-2">→</span>
              </button>
              <button className="bg-white/10 hover:bg-white/20 text-white text-lg px-8 py-4 rounded-xl backdrop-blur-sm border border-white/20 transform hover:scale-105 transition-all duration-200">
                Watch Demo
                <span className="ml-2">▶</span>
              </button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 pt-8 border-t border-white/20">
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-white">99%</div>
                <div className="text-gray-300 text-sm">Uptime</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-gray-300 text-sm">Support</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-2xl font-bold text-white">500+</div>
                <div className="text-gray-300 text-sm">Clients</div>
              </div>
            </div>
          </div>

          {/* Right Column - Features Cards */}
          <div className="space-y-6">
            {features.map((feature, index) => (
              <div 
                key={feature.title}
                className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 transform hover:scale-105 transition-all duration-300 group"
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-2xl group-hover:scale-110 transition-transform duration-200">
                    {feature.icon}
                  </div>
                  <div>
                    <h3 className="text-white font-semibold text-lg mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-200 text-sm">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="animate-bounce">
            <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </div>
        </div>
      </div>
    </ParallaxBackground>
  );
};

export default Hero;