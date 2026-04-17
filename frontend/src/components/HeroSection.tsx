import React from 'react';
import Button from './Button';
import VerificationBadges from './VerificationBadges';

const HeroSection: React.FC = () => {
  return (
    <section className="relative min-h-screen bg-gradient-to-br from-background via-white to-blue-50 flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary opacity-5 rounded-full -mr-48 -mt-48 blur-3xl"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary opacity-5 rounded-full -ml-48 -mb-48 blur-3xl"></div>

      <div className="relative max-w-4xl mx-auto text-center">
        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-text-primary mb-6 leading-tight">
          Find Your <span className="text-primary">Life Partner</span> in
          <br className="hidden sm:block" /> Chiplun & Khed
        </h1>

        {/* Subtext */}
        <p className="text-lg sm:text-xl text-text-secondary mb-10 max-w-2xl mx-auto leading-relaxed">
          Trusted matrimonial platform for Konkan families. Verified profiles, secure connections,
          and meaningful relationships.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <Button size="lg" variant="primary">
            Register Free
          </Button>
          <Button size="lg" variant="outline">
            Browse Profiles
          </Button>
        </div>

        {/* Verification Badges */}
        <VerificationBadges />
      </div>
    </section>
  );
};

export default HeroSection;
