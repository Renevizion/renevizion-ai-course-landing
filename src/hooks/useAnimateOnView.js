import { useEffect, useRef, useState } from 'react';
import { useAnimation } from 'framer-motion';

const useAnimateOnView = (threshold = 0.5, animateOnce = true) => {
  const ref = useRef(null);
  const controls = useAnimation();
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && (!animateOnce || !hasAnimated)) {
          controls.start('visible');
          setHasAnimated(true);
        } else if (!entry.isIntersecting && !animateOnce) {
          // Optionally reset animation when out of view if animateOnce is false
          controls.start('hidden');
        }
      },
      {
        threshold: threshold,
      }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, [controls, hasAnimated, animateOnce, threshold]);

  return [ref, controls];
};

export default useAnimateOnView;
