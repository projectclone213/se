import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { tours } from '../data/mockData';
import TourCard from '../components/TourCard';
import BookingModal from '../components/BookingModal';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Badge } from '../components/ui/badge';
import { Search, MapPin, Clock, Users, Star, Check, Calendar, Filter } from 'lucide-react';

const Tours = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedTour, setSelectedTour] = useState(null);

  // If viewing single tour
  if (id) {
    const tour = tours.find(t => t.id === parseInt(id));
    
    if (!tour) {
      return (
        <div className="min-h-screen pt-24 pb-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold">Tour not found</h2>
            <Button onClick={() => navigate('/tours')} className="mt-4">
              Back to Tours
            </Button>
          </div>
        </div>
      );
    }

    return (
      <div className="min-h-screen pt-16">
        {/* Hero Image */}
        <div className="relative h-96 overflow-hidden">
          <img
            src={tour.image}
            alt={tour.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="max-w-7xl mx-auto">
              <div className="flex items-center space-x-4 mb-4">
                <Badge className="bg-yellow-400 text-gray-900">
                  <Clock className="w-4 h-4 mr-1" />
                  {tour.duration} Days
                </Badge>
                <Badge className="bg-teal-600 text-white">{tour.difficulty}</Badge>
              </div>
              <h1 className="text-5xl font-bold mb-4">{tour.name}</h1>
              <div className="flex items-center space-x-6">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span>{tour.destination}</span>
                </div>
                <div className="flex items-center">
                  <Star className="w-5 h-5 mr-2 fill-yellow-400 text-yellow-400" />
                  <span>{tour.rating} ({tour.reviews} reviews)</span>
                </div>
                <div className="flex items-center">
                  <Users className="w-5 h-5 mr-2" />
                  <span>Max {tour.maxGroupSize} people</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {/* About */}
              <section className="mb-12">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">About This Tour</h2>
                <p className="text-gray-600 text-lg mb-6">{tour.description}</p>
                <p className="text-gray-600 text-lg">
                  This {tour.duration}-day adventure is perfect for {tour.difficulty.toLowerCase()} travelers. 
                  Experience the beauty of {tour.destination} with our expert guides and carefully planned itinerary. 
                  Create memories that will last a lifetime as you explore some of the most stunning locations 
                  and immerse yourself in local culture.
                </p>
              </section>

              {/* Highlights */}
              <section className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Tour Highlights</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  {tour.highlights?.map((highlight, index) => (
                    <div key={index} className="flex items-start space-x-3">
                      <Check className="w-5 h-5 text-teal-600 mt-1 flex-shrink-0" />
                      <span className="text-gray-700">{highlight}</span>
                    </div>
                  ))}
                </div>
              </section>

              {/* What's Included */}
              <section className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">What's Included</h3>
                <div className="bg-slate-50 rounded-lg p-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    {tour.included?.map((item, index) => (
                      <div key={index} className="flex items-center space-x-3">
                        <Check className="w-5 h-5 text-teal-600 flex-shrink-0" />
                        <span className="text-gray-700">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            </div>

            {/* Booking Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-white border-2 border-teal-600 rounded-lg p-6 sticky top-24">
                <div className="text-center mb-6">
                  <p className="text-gray-500 text-sm mb-2">Starting From</p>
                  <p className="text-4xl font-bold text-teal-600">${tour.price}</p>
                  <p className="text-gray-500 text-sm">per person</p>
                </div>

                <div className="space-y-4 mb-6">
                  <div className="flex items-center justify-between py-3 border-b">
                    <div className="flex items-center text-gray-600">
                      <Clock className="w-5 h-5 mr-2" />
                      <span>Duration</span>
                    </div>
                    <span className="font-semibold">{tour.duration} Days</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b">
                    <div className="flex items-center text-gray-600">
                      <Users className="w-5 h-5 mr-2" />
                      <span>Max Group</span>
                    </div>
                    <span className="font-semibold">{tour.maxGroupSize} People</span>
                  </div>
                  <div className="flex items-center justify-between py-3 border-b">
                    <div className="flex items-center text-gray-600">
                      <Star className="w-5 h-5 mr-2" />
                      <span>Rating</span>
                    </div>
                    <span className="font-semibold">{tour.rating} / 5.0</span>
                  </div>
                </div>

                <Button
                  onClick={() => {
                    setSelectedTour(tour);
                    setShowBookingModal(true);
                  }}
                  className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6 text-lg"
                >
                  Book Now
                </Button>

                <Button
                  onClick={() => navigate('/contact')}
                  variant="outline"
                  className="w-full mt-3 py-6"
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Booking Modal */}
        <BookingModal
          isOpen={showBookingModal}
          onClose={() => setShowBookingModal(false)}
          tour={selectedTour}
        />
      </div>
    );
  }

  // List all tours
  const filteredTours = tours.filter(tour => {
    const matchesSearch = tour.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         tour.destination.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesDifficulty = difficultyFilter === 'all' || tour.difficulty === difficultyFilter;
    
    return matchesSearch && matchesDifficulty;
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Tours & Packages</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Choose from our wide selection of tour packages designed for every type of traveler
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Search tours..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-500" />
            <select
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="px-4 py-2 border rounded-md bg-white"
            >
              <option value="all">All Difficulties</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
            </select>
          </div>
        </div>

        {/* Tours Grid */}
        {filteredTours.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTours.map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No tours found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Tours;