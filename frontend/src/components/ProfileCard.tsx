import React, { useState } from 'react';
import { Profile } from '@/types';
import Button from './Button';

interface ProfileCardProps {
  profile: Profile;
}

const ProfileCard: React.FC<ProfileCardProps> = ({ profile }) => {
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      {/* Image Container */}
      <div className="relative h-80 overflow-hidden bg-gradient-to-br from-gray-200 to-gray-300">
        <img
          src={profile.image}
          alt={profile.name}
          className="w-full h-full object-cover"
        />

        {/* Verified Badge */}
        {profile.verified && (
          <div className="absolute top-4 right-4 bg-primary text-white px-4 py-2 rounded-full text-sm font-semibold flex items-center gap-2">
            <span>✓</span> Verified
          </div>
        )}

        {/* Favorite Button */}
        <button
          onClick={() => setIsFavorite(!isFavorite)}
          className="absolute top-4 left-4 bg-white rounded-full p-3 hover:bg-primary-light transition-colors shadow-md"
        >
          <span className={`text-2xl ${isFavorite ? 'text-primary' : 'text-gray-400'}`}>
            {isFavorite ? '❤️' : '🤍'}
          </span>
        </button>
      </div>

      {/* Card Content */}
      <div className="p-6">
        {/* Name and Age */}
        <h3 className="text-2xl font-bold text-text-primary mb-1">
          {profile.name}, <span className="text-lg">{profile.age}</span>
        </h3>

        {/* Location */}
        <p className="text-text-secondary text-sm mb-3 flex items-center gap-2">
          <span>📍</span>
          {profile.location}
        </p>

        {/* Profession */}
        <p className="text-text-secondary mb-6 text-sm flex items-center gap-2">
          <span>💼</span>
          {profile.profession}
        </p>

        {/* View Profile Button */}
        <Button variant="primary" fullWidth size="md">
          View Profile
        </Button>
      </div>
    </div>
  );
};

export default ProfileCard;
