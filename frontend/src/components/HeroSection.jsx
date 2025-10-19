import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from './ui/button';
import { MapPin, Calendar, Users } from 'lucide-react';

const HeroSection = () => {
  const navigate = useNavigate();

  return (
    <section className="relative bg-gradient-to-br from-slate-50 to-teal-50 pt-24 pb-16 overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-yellow-400 rounded-lg transform rotate-12 opacity-20"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-teal-400 rounded-full opacity-20"></div>
      <div className="absolute bottom-20 left-1/4 w-12 h-12 bg-yellow-300 transform rotate-45 opacity-20"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            <div className="space-y-4">
              <p className="text-yellow-500 font-semibold text-lg" style={{ fontFamily: 'cursive' }}>
                Explore Your Travel
              </p>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Trusted Travel
                <br />
                <span className="text-gray-800">Agency</span>
              </h1>
              <p className="text-gray-600 text-lg max-w-lg">
                I travel not to go anywhere, but to go. I travel for travel's sake the great affair is to move.
              </p>
            </div>

            <div className="flex flex-wrap gap-4">
              <Button
                onClick={() => navigate('/contact')}
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg transition-all duration-200 transform hover:scale-105"
              >
                Contact Us
              </Button>
              <Button
                onClick={() => navigate('/tours')}
                variant="outline"
                className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-8 py-6 text-lg transition-all duration-200"
              >
                Learn More
              </Button>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 pt-8">
              <div>
                <div className="flex items-center space-x-2 text-gray-900">
                  <MapPin className="text-teal-600" size={24} />
                  <span className="text-2xl font-bold">50+</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">Destinations</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 text-gray-900">
                  <Calendar className="text-teal-600" size={24} />
                  <span className="text-2xl font-bold">100+</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">Tours</p>
              </div>
              <div>
                <div className="flex items-center space-x-2 text-gray-900">
                  <Users className="text-teal-600" size={24} />
                  <span className="text-2xl font-bold">10K+</span>
                </div>
                <p className="text-gray-600 text-sm mt-1">Happy Travelers</p>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="absolute -top-4 -right-4 w-full h-full bg-yellow-400 rounded-full opacity-20 blur-3xl"></div>
            <div className="relative">
              <div className="w-96 h-96 mx-auto bg-yellow-400 rounded-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=800"
                  alt="Traveler"
                  className="w-full h-full object-cover"
                />
              </div>
              {/* Decorative Shape */}
              <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-yellow-300 rounded-lg opacity-50"></div>
              <div className="absolute top-10 -right-10 w-24 h-24 border-4 border-teal-400 rounded-lg transform rotate-12"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;