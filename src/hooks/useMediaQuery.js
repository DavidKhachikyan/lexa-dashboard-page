import { useState, useEffect } from 'react';

/**
 * Custom hook to track media query matches
 * @param {number} minWidth - Minimum width in pixels
 * @returns {boolean} - Whether the viewport matches the media query
 */
export const useMediaQuery = (minWidth) => {
  const [matches, setMatches] = useState(window.innerWidth >= minWidth);

  useEffect(() => {
    const handleResize = () => {
      setMatches(window.innerWidth >= minWidth);
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [minWidth]);

  return matches;
};
