import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useScrollToHash() {
  const { hash, pathname, search } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }

    const elementId = hash.replace('#', '');
    let attempts = 0;
    const maxAttempts = 40;

    const executeScroll = () => {
      const scrollInterval = setInterval(() => {
        const element = document.getElementById(elementId);
        attempts++;

        if (element) {
          const worksLoader = document.querySelector('.ball-pulse-sync');
          
          if (!worksLoader || attempts > 15) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start',
            });
            clearInterval(scrollInterval);
          }
        } else if (attempts >= maxAttempts) {
          clearInterval(scrollInterval);
        }
      }, 150);

      return scrollInterval;
    };

    const intervalId = executeScroll();

    return () => clearInterval(intervalId);
  }, [hash, pathname, search, Date.now()]);
}
