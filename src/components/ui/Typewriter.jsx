import { useState, useEffect, useRef } from 'react';

const Typewriter = ({ 
  texts = [], 
  typingSpeed = 50, 
  deletingSpeed = 30, 
  pauseTime = 2000,
  loop = true,
  className = '' 
}) => {
  const [displayText, setDisplayText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const timeoutRef = useRef(null);

  useEffect(() => {
    if (texts.length === 0) return;

    const currentText = texts[currentIndex];
    
    if (isPaused) {
      timeoutRef.current = setTimeout(() => {
        setIsPaused(false);
        setIsDeleting(true);
      }, pauseTime);
      return;
    }

    if (!isDeleting) {
      // Typing phase
      if (displayText.length < currentText.length) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentText.substring(0, displayText.length + 1));
        }, typingSpeed);
      } else {
        // Finished typing, pause before deleting
        setIsPaused(true);
      }
    } else {
      // Deleting phase
      if (displayText.length > 0) {
        timeoutRef.current = setTimeout(() => {
          setDisplayText(currentText.substring(0, displayText.length - 1));
        }, deletingSpeed);
      } else {
        // Finished deleting, move to next text
        setIsDeleting(false);
        if (currentIndex === texts.length - 1) {
          if (loop) {
            setCurrentIndex(0);
          }
        } else {
          setCurrentIndex((prev) => prev + 1);
        }
      }
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [displayText, currentIndex, isDeleting, isPaused, texts, typingSpeed, deletingSpeed, pauseTime, loop]);

  // Default texts if none provided
  const displayTexts = texts.length > 0 ? texts : [
    'ERP Solutions',
    'Business Transformation',
    'Digital Innovation',
    'Growth Acceleration'
  ];

  return (
    <div className={`inline-flex ${className}`}>
      <span className="text-primary-500 dark:text-primary-400 font-semibold">
        {displayText}
      </span>
      {/* Blinking cursor */}
      <span 
        className={`ml-1 w-0.5 bg-current animate-pulse ${
          isPaused ? 'opacity-0' : 'opacity-100'
        }`}
        style={{ animationDuration: '1s' }}
      />
    </div>
  );
};

// Enhanced Typewriter with multiple lines
export const MultiLineTypewriter = ({ 
  lines = [],
  className = '',
  lineDelay = 500 
}) => {
  const [currentLine, setCurrentLine] = useState(0);

  return (
    <div className={`space-y-2 ${className}`}>
      {lines.map((line, index) => (
        <div key={index} className="flex">
          {/* Line number or bullet */}
          <span className="text-accent-500 dark:text-accent-400 mr-3 font-mono">
            {index + 1}.
          </span>
          {/* Typewriter for each line */}
          <Typewriter
            texts={[line]}
            typingSpeed={30}
            pauseTime={index === lines.length - 1 ? 5000 : 2000}
            loop={false}
            className={index <= currentLine ? 'opacity-100' : 'opacity-0'}
          />
        </div>
      ))}
    </div>
  );
};

export default Typewriter;