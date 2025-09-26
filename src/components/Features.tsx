import React from 'react';
import { MessageSquare, FileText, Brain, Trophy } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: MessageSquare,
      title: 'Speaking Practice',
      description: 'One-on-one speaking sessions with certified trainers. Practice real IELTS scenarios and get instant feedback.',
      color: 'blue',
      gradient: 'from-blue-500 to-blue-600'
    },
    {
      icon: FileText,
      title: 'Mock Tests',
      description: 'Full-length practice tests that mirror the actual IELTS exam. Get detailed performance analysis.',
      color: 'teal',
      gradient: 'from-teal-500 to-teal-600'
    },
    {
      icon: Brain,
      title: 'AI Band Score',
      description: 'AI-powered assessment system that predicts your band score and identifies areas for improvement.',
      color: 'purple',
      gradient: 'from-purple-500 to-purple-600'
    },
    {
      icon: Trophy,
      title: 'Expert Coaching',
      description: 'Learn from IELTS experts with 10+ years of experience. Personalized study plans for guaranteed results.',
      color: 'orange',
      gradient: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Why Choose Elite IELTS?
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive approach combines proven teaching methods with cutting-edge technology to ensure your success.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={index}
                className="group relative bg-gradient-to-br from-white to-gray-50 p-8 rounded-2xl shadow-sm hover:shadow-soft transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
              >
                {/* Icon */}
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-r ${feature.gradient} text-white mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <IconComponent className="h-8 w-8" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>

                {/* Hover Effect Border */}
                <div className={`absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-${feature.color}-200 transition-all duration-300`}></div>
              </div>
            );
          })}
        </div>

        {/* Additional Info Section */}
        <div className="mt-20 grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-100 to-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-blue-600">24/7</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Round-the-Clock Support</h4>
            <p className="text-gray-600">Get help whenever you need it with our dedicated support team.</p>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-100 to-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-teal-600">100%</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Money-Back Guarantee</h4>
            <p className="text-gray-600">If you don't achieve your target score, we'll refund your fee.</p>
          </div>
          <div className="text-center">
            <div className="bg-gradient-to-r from-blue-100 to-teal-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl font-bold text-purple-600">30+</span>
            </div>
            <h4 className="font-semibold text-gray-900 mb-2">Study Materials</h4>
            <p className="text-gray-600">Access to comprehensive study materials and practice tests.</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;