import React from 'react';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Sarah Johnson',
      score: '8.5',
      country: 'Canada',
      image: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg?auto=compress&cs=tinysrgb&w=300',
      quote: 'Elite IELTS transformed my preparation strategy. The personalized coaching and AI-powered practice tests helped me achieve my dream score for Canadian immigration.',
      course: 'General Training'
    },
    {
      name: 'Yuva',
      score: '9.0',
      country: 'India',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300',
      quote: 'The speaking practice sessions were incredibly helpful. I went from being nervous about speaking to confidently achieving a perfect score in just 6 weeks.',
      course: 'Academic Module'
    },
    {
      name: 'Rahul',
      score: '8.0',
      country: 'UK',
      image: 'https://images.pexels.com/photos/415829/pexels-photo-415829.jpeg?auto=compress&cs=tinysrgb&w=300',
      quote: 'The mock tests were exactly like the real exam. The detailed feedback helped me identify my weak areas and improve systematically. Highly recommended!',
      course: 'General Training'
    }
  ];

  const renderStars = (count: number) => {
    return Array.from({ length: count }, (_, i) => (
      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
    ));
  };

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Success Stories
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Hear from our students who achieved their dream IELTS scores and are now pursuing their goals worldwide.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-soft p-8 relative transform hover:-translate-y-2 transition-all duration-300 group"
            >
              {/* Quote Icon */}
              <div className="absolute top-6 right-6">
                <Quote className="h-8 w-8 text-blue-200 group-hover:text-blue-300 transition-colors" />
              </div>

              {/* Content */}
              <div className="mb-6">
                <div className="flex mb-4">
                  {renderStars(5)}
                </div>
                <p className="text-gray-700 italic leading-relaxed mb-6">
                  "{testimonial.quote}"
                </p>
              </div>

              {/* Student Info */}
              <div className="flex items-center">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-500">{testimonial.course}</p>
                </div>
                <div className="text-right">
                  <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                    Band {testimonial.score}
                  </div>
                  <p className="text-xs text-gray-500 mt-1">{testimonial.country}</p>
                </div>
              </div>

              {/* Hover Effect */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent group-hover:border-blue-200 transition-all duration-300"></div>
            </div>
          ))}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-16">
          <div className="bg-gradient-to-r from-blue-600 to-teal-500 text-white rounded-2xl p-8 shadow-soft">
            <h3 className="text-2xl font-bold mb-4">Ready to Join Our Success Stories?</h3>
            <p className="text-blue-100 mb-6 max-w-2xl mx-auto">
              Start your IELTS preparation today with our expert guidance and proven methodology.
            </p>
            <button className="bg-white text-blue-600 px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all duration-200">
              Get Started Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;