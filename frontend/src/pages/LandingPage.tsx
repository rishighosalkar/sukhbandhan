import React from 'react';
import {
  HeroSection,
  FeaturedProfiles,
  HowItWorks,
  SuccessStories,
  CTASection,
} from '@/components';

const LandingPage: React.FC = () => {
  return (
    <main className="flex-1">
      {/* Hero Section */}
      <HeroSection />

      {/* Featured Profiles Section */}
      <FeaturedProfiles />

      {/* How It Works Section */}
      <HowItWorks />

      {/* Success Stories Section */}
      <SuccessStories />

      {/* Final CTA Section */}
      <CTASection />
    </main>
  );
};

export default LandingPage;
