import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { destinations } from '../data/mockData';
import DestinationCard from '../components/DestinationCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Search, MapPin, Filter } from 'lucide-react';

const Destinations = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [priceFilter, setPriceFilter] = useState('all');

  // If viewing single destination
  if (id) {
    const destination = destinations.find(d => d.id === parseInt(id));
    
    if (!destination) {
      return (
        <div className="min-h-screen pt-24 pb-16">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-2xl font-bold">Destination not found</h2>
            <Button onClick={() => navigate('/destinations')} className="mt-4">
              Back to Destinations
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
            src={destination.image}
            alt={destination.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
          <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
            <div className="max-w-7xl mx-auto">
              <p className="text-yellow-400 font-semibold text-lg mb-2" style={{ fontFamily: 'cursive' }}>
                {destination.tagline}
              </p>
              <h1 className="text-5xl font-bold mb-4">{destination.name}</h1>
              <div className="flex items-center space-x-4">
                <div className="flex items-center">
                  <MapPin className="w-5 h-5 mr-2" />
                  <span>{destination.country}</span>
                </div>
                <span className="text-2xl font-bold text-yellow-400">${destination.price}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="grid lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              <h2 className="text-3xl font-bold text-gray-900 mb-6">About {destination.name}</h2>
              <p className="text-gray-600 text-lg mb-8">{destination.description}</p>
              <p className="text-gray-600 text-lg mb-8">
                {destination.name} is one of the most sought-after destinations in the world. With its stunning natural beauty, 
                rich cultural heritage, and warm hospitality, it offers an unforgettable experience for every traveler. Whether you're 
                looking for adventure, relaxation, or cultural immersion, {destination.name} has something special to offer.
              </p>
              <Button
                onClick={() => navigate('/tours')}
                className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6"
              >
                View Tours to {destination.name}
              </Button>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-slate-50 rounded-lg p-6 sticky top-24">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Quick Facts</h3>
                <div className="space-y-4">
                  <div>
                    <p className="text-gray-500 text-sm">Starting From</p>
                    <p className="text-2xl font-bold text-teal-600">${destination.price}</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Rating</p>
                    <p className="text-lg font-semibold">{destination.rating} / 5.0</p>
                  </div>
                  <div>
                    <p className="text-gray-500 text-sm">Reviews</p>
                    <p className="text-lg font-semibold">{destination.reviews} reviews</p>
                  </div>
                  <Button
                    onClick={() => navigate('/contact')}
                    className="w-full bg-yellow-400 hover:bg-yellow-500 text-gray-900"
                  >
                    Get Custom Quote
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // List all destinations
  const filteredDestinations = destinations.filter(dest => {
    const matchesSearch = dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         dest.country.toLowerCase().includes(searchTerm.toLowerCase());
    
    let matchesPrice = true;
    if (priceFilter === 'low') matchesPrice = dest.price < 1500;
    else if (priceFilter === 'medium') matchesPrice = dest.price >= 1500 && dest.price < 2500;
    else if (priceFilter === 'high') matchesPrice = dest.price >= 2500;
    
    return matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Explore Destinations</h1>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Discover amazing places around the world and plan your next adventure
          </p>
        </div>

        {/* Filters */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Search destinations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex items-center space-x-2">
            <Filter size={20} className="text-gray-500" />
            <select
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value)}
              className="px-4 py-2 border rounded-md bg-white"
            >
              <option value="all">All Prices</option>
              <option value="low">Under $1500</option>
              <option value="medium">$1500 - $2500</option>
              <option value="high">Above $2500</option>
            </select>
          </div>
        </div>

        {/* Destinations Grid */}
        {filteredDestinations.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredDestinations.map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No destinations found matching your criteria</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Destinations;