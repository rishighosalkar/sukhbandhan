import React from 'react';
import { VERIFICATION_BADGES } from '@/constants';

const VerificationBadges: React.FC = () => {
  return (
    <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
      {VERIFICATION_BADGES.map((badge, index) => (
        <div
          key={index}
          className="flex items-center gap-2 bg-white px-4 py-3 rounded-full shadow-md hover:shadow-lg transition-shadow"
        >
          <span className="text-primary text-xl">✓</span>
          <span className="text-sm sm:text-base font-semibold text-text-primary">{badge}</span>
        </div>
      ))}
    </div>
  );
};

export default VerificationBadges;
