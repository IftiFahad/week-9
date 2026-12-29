import { useState, useEffect } from 'react';

/**
 * Floating Back to Top button shown after scrolling down the page.
 */
function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setVisible(window.scrollY > 320);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      className="fixed right-5 bottom-5 z-35 w-11 h-11 rounded-full bg-ysse-flag hover:bg-ysse-flag-dark text-white text-lg font-bold shadow-lg flex items-center justify-center cursor-pointer transition-all duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ysse-parrot"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      title="Back to top"
    >
      &uarr;
    </button>
  );
}

export default BackToTop;
