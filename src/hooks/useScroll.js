import { useState, useEffect, useRef } from 'react';

export const useScroll = () => {
  const [scrollY, setScrollY] = useState(0);
  const [scrollDirection, setScrollDirection] = useState('up');
  const [isAtTop, setIsAtTop] = useState(true);
  const [isAtBottom, setIsAtBottom] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Set scroll direction
      if (currentScrollY > lastScrollY.current) {
        setScrollDirection('down');
      } else {
        setScrollDirection('up');
      }
      
      lastScrollY.current = currentScrollY;
      setScrollY(currentScrollY);
      
      // Check if at top
      setIsAtTop(currentScrollY === 0);
      
      // Check if at bottom
      const windowHeight = window.innerHeight;
      const documentHeight = document.documentElement.scrollHeight;
      setIsAtBottom(currentScrollY + windowHeight >= documentHeight - 100); // 100px threshold
    };

    // Use requestAnimationFrame for better performance
    let ticking = false;
    const updateScroll = () => {
      handleScroll();
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(updateScroll);
        ticking = true;
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    
    // Initial call
    handleScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Scroll to specific position
  const scrollTo = (position, behavior = 'smooth') => {
    window.scrollTo({
      top: position,
      behavior: behavior
    });
  };

  // Scroll to top
  const scrollToTop = (behavior = 'smooth') => {
    scrollTo(0, behavior);
  };

  // Scroll to bottom
  const scrollToBottom = (behavior = 'smooth') => {
    scrollTo(document.documentElement.scrollHeight, behavior);
  };

  // Scroll to element
  const scrollToElement = (elementId, offset = 0, behavior = 'smooth') => {
    const element = document.getElementById(elementId);
    if (element) {
      const elementPosition = element.offsetTop - offset;
      scrollTo(elementPosition, behavior);
    }
  };

  // Check if element is in viewport
  const isElementInViewport = (element) => {
    if (!element) return false;
    
    const rect = element.getBoundingClientRect();
    return (
      rect.top >= 0 &&
      rect.left >= 0 &&
      rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
      rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
  };

  return {
    scrollY,
    scrollDirection,
    isAtTop,
    isAtBottom,
    scrollTo,
    scrollToTop,
    scrollToBottom,
    scrollToElement,
    isElementInViewport
  };
};

// Hook for detecting when element comes into viewport
export const useInView = (options = {}) => {
  const [ref, setRef] = useState(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    if (!ref) return;

    const observer = new IntersectionObserver(([entry]) => {
      setInView(entry.isIntersecting);
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
      ...options
    });

    observer.observe(ref);

    return () => {
      observer.unobserve(ref);
    };
  }, [ref, options]);

  return [setRef, inView];
};