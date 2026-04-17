import React from 'react';
import { HOW_IT_WORKS_STEPS } from '@/constants';

const HowItWorks: React.FC = () => {
  return (
    <section className="py-16 sm:py-24 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary mb-4">
            How It <span className="text-primary">Works</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto">
            Follow these simple steps to find your perfect life partner
          </p>
        </div>

        {/* Steps Container */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-6">
          {HOW_IT_WORKS_STEPS.map((item, index) => (
            <div key={item.id} className="relative">
              {/* Card */}
              <div className="bg-gradient-to-br from-primary-light to-white rounded-2xl p-8 h-full shadow-md hover:shadow-lg transition-shadow">
                {/* Step Number Circle */}
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center text-3xl font-bold mb-6 shadow-lg">
                  {item.step}
                </div>

                {/* Title */}
                <h3 className="text-2xl font-bold text-text-primary mb-4">{item.title}</h3>

                {/* Description */}
                <p className="text-text-secondary leading-relaxed">{item.description}</p>
              </div>

              {/* Connector Line (Desktop Only) */}
              {index < HOW_IT_WORKS_STEPS.length - 1 && (
                <div className="hidden md:block absolute top-20 -right-4 w-8 h-1 bg-gradient-to-r from-primary to-transparent"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
