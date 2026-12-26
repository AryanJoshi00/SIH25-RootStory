import { useState, useEffect } from 'react';
import LoaderVideo from '../assets/Loader.mp4';

const SEEN_KEY = 'rootstory-intro-seen';

const shouldShow = () => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  try {
    return !sessionStorage.getItem(SEEN_KEY);
  } catch {
    return true;
  }
};

// Short intro over the page, shown once per visit
const Loader = () => {
  const [isVisible, setIsVisible] = useState(shouldShow);

  useEffect(() => {
    if (!isVisible) return;
    const timer = setTimeout(() => {
      setIsVisible(false);
      try {
        sessionStorage.setItem(SEEN_KEY, '1');
      } catch {
        // Storage can be blocked; the intro then simply plays again
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div
      className="fixed inset-0 bg-white z-[100] flex items-center justify-center"
      aria-hidden="true"
    >
      <video autoPlay muted loop playsInline className="w-32 h-32">
        <source src={LoaderVideo} type="video/mp4" />
      </video>
    </div>
  );
};

export default Loader;
