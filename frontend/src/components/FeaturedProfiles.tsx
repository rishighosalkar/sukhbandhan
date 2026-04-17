import React from 'react';
import { FEATURED_PROFILES } from '@/constants';
import ProfileCard from './ProfileCard';

const FeaturedProfiles: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-neutral">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            Featured <span className="text-primary">Profiles</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Meet verified members from our community looking for their perfect match
          </p>
        </div>

        {/* Profiles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURED_PROFILES.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} />
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-12">
          <button className="inline-block px-10 py-3 text-primary font-semibold border-2 border-primary rounded-lg hover:bg-primary-light transition-colors">
            View All Profiles
          </button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProfiles;
