import { useState, useEffect } from 'react';

const useScrollDirection = () => {
  const [scrollDirection, setScrollDirection] = useState(null);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const updateScrollDirection = () => {
      const scrollY = window.pageYOffset;

      if (scrollY > lastScrollY) {
        setScrollDirection('down');
      } else if (scrollY < lastScrollY) {
        setScrollDirection('up');
      } else { // Handle no scroll movement (initial load or very small movement)
        setScrollDirection(null);
      }
      setLastScrollY(scrollY > 0 ? scrollY : 0); // Ensure lastScrollY doesn't go negative
    };

    // Add event listener
    window.addEventListener('scroll', updateScrollDirection);

    // Clean up event listener
    return () => {
      window.removeEventListener('scroll', updateScrollDirection);
    };
  }, [lastScrollY]); // Re-run effect only if lastScrollY changes

  return scrollDirection;
};

export default useScrollDirection;
