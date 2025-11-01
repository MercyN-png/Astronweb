import { useState, useEffect, useRef } from 'react';

const ParallaxBackground = ({
  children,
  backgroundImage = '',
  speed = 0.5,
  minHeight = '400px',
  className = '',
  overlay = true,
  overlayOpacity = 0.3
}) => {
  const [offset, setOffset] = useState(0);
  const parallaxRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => {
      if (parallaxRef.current) {
        const elementTop = parallaxRef.current.getBoundingClientRect().top;
        const elementHeight = parallaxRef.current.offsetHeight;
        const scrollY = window.scrollY;
        
        // Calculate parallax effect
        const newOffset = (scrollY - elementTop) * speed;
        setOffset(newOffset);
      }
    };

    // Use requestAnimationFrame for smoother performance
    let animationFrameId;
    const scrollListener = () => {
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', scrollListener, { passive: true });
    handleScroll(); // Initial calculation

    return () => {
      window.removeEventListener('scroll', scrollListener);
      cancelAnimationFrame(animationFrameId);
    };
  }, [speed]);

  // Default background styles
  const backgroundStyle = backgroundImage 
    ? { 
        backgroundImage: `url(${backgroundImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }
    : { 
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)'
      };

  return (
    <div 
      ref={parallaxRef}
      className={`relative overflow-hidden ${className}`}
      style={{ minHeight }}
    >
      {/* Parallax Background */}
      <div 
        className="absolute inset-0"
        style={{
          ...backgroundStyle,
          transform: `translateY(${offset}px)`,
          transition: 'transform 0.1s ease-out',
          willChange: 'transform'
        }}
      />
      
      {/* Overlay */}
      {overlay && (
        <div 
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
        />
      )}
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        {children}
      </div>

      {/* Animated elements for visual interest */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Floating shapes */}
        <div 
          className="absolute top-1/4 left-1/4 w-8 h-8 bg-white rounded-full opacity-20 animate-float"
          style={{ animationDelay: '0s' }}
        />
        <div 
          className="absolute top-1/3 right-1/4 w-6 h-6 bg-accent-300 rounded-lg opacity-30 animate-float"
          style={{ animationDelay: '2s', animationDuration: '8s' }}
        />
        <div 
          className="absolute bottom-1/4 left-1/3 w-10 h-10 bg-primary-200 rounded-full opacity-25 animate-float"
          style={{ animationDelay: '4s', animationDuration: '10s' }}
        />
      </div>
    </div>
  );
};

export default ParallaxBackground;