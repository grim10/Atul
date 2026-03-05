
import { useState, useEffect, useRef } from 'react';

interface CountUpOptions {
  duration?: number;
  easing?: (t: number) => number;
}

const easeOutExpo = (t: number) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t));

export const useCountUp = (endValue: number, options: CountUpOptions = {}) => {
  const { duration = 2000, easing = easeOutExpo } = options;
  const [count, setCount] = useState(0);
  const frameRef = useRef<number | null>(null);
  
  useEffect(() => {
    const startTime = Date.now();
    
    const animate = () => {
      const currentTime = Date.now();
      const progress = Math.min((currentTime - startTime) / duration, 1);
      const easedProgress = easing(progress);
      
      setCount(easedProgress * endValue);

      if (progress < 1) {
        frameRef.current = requestAnimationFrame(animate);
      } else {
         setCount(endValue); // Ensure it ends on the exact value
      }
    };
    
    frameRef.current = requestAnimationFrame(animate);

    return () => {
      if(frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [endValue, duration, easing]);

  return count;
};