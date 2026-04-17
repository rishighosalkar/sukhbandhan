import React, { useState } from 'react';
import Button from './Button';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white shadow-md border-b border-gray-100'
          : 'bg-gradient-to-b from-background to-white'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo Section */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">
              💍
            </div>
            <h1 className="hidden sm:block text-xl font-bold text-text-primary">
              Konkan Matrimony
            </h1>
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-4">
            <button className="text-sm font-semibold text-text-primary hover:text-primary transition-colors px-3 py-2 rounded-lg hover:bg-primary-light">
              मराठी
            </button>
            <Button variant="outline" size="sm" onClick={() => {}}>
              Login
            </Button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
