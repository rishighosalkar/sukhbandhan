import React from 'react';
import Button from './Button';

const CTASection: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-primary via-primary to-secondary relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full -ml-32 -mb-32 blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Heading */}
        <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight">
          Ready to Find Your <span className="text-yellow-300">Partner?</span>
        </h2>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-yellow-50 mb-10 max-w-2xl mx-auto leading-relaxed">
          Join thousands of happy couples who found their soulmate on Konkan Matrimony. Your
          journey to happiness starts here.
        </p>

        {/* CTA Button */}
        <Button
          size="lg"
          variant="outline"
          className="border-white text-white hover:bg-white hover:text-primary"
        >
          Get Started Now
        </Button>

        {/* Trust Info */}
        <p className="text-yellow-50 text-sm mt-8">
          ✓ 100% Safe & Secure • ✓ Privacy Protected • ✓ 24/7 Support
        </p>
      </div>
    </section>
  );
};

export default CTASection;
