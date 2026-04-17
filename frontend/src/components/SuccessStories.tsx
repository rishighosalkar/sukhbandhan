import React from 'react';
import { SUCCESS_STORIES } from '@/constants';

const SuccessStories: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-neutral">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            <span className="text-primary">Success</span> Stories
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Real couples who found their life partners on our platform
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {SUCCESS_STORIES.map((story) => (
            <div
              key={story.id}
              className="bg-white rounded-2xl p-8 shadow-md hover:shadow-xl transition-shadow"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, i) => (
                  <span key={i} className="text-2xl">
                    ⭐
                  </span>
                ))}
              </div>

              {/* Message */}
              <p className="text-text-secondary text-lg leading-relaxed mb-6 italic">
                "{story.message}"
              </p>

              {/* Divider */}
              <div className="border-t border-gray-200 pt-6">
                {/* Couple Names */}
                <p className="text-xl font-bold text-text-primary">{story.coupleNames}</p>

                {/* Location */}
                <p className="text-text-secondary flex items-center gap-2 text-sm">
                  <span>📍</span>
                  {story.location}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SuccessStories;
