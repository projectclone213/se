import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Users, Star, MapPin } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const TourCard = ({ tour }) => {
  const navigate = useNavigate();

  return (
    <Card className="group cursor-pointer overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative overflow-hidden h-64">
        <img
          src={tour.image}
          alt={tour.name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 bg-yellow-400 text-gray-900 px-3 py-2 rounded-lg flex items-center space-x-2">
          <Clock className="w-4 h-4" />
          <span className="text-sm font-semibold">{tour.duration} Days</span>
        </div>
        <Badge className="absolute top-4 right-4 bg-teal-600 text-white">
          {tour.difficulty}
        </Badge>
      </div>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-2">
          <div className="flex-1">
            <div className="flex items-center text-gray-500 text-sm mb-2">
              <MapPin className="w-4 h-4 mr-1" />
              <span>{tour.destination}</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-1">{tour.name}</h3>
          </div>
        </div>
        
        <p className="text-gray-600 text-sm mb-4 line-clamp-2">{tour.description}</p>
        
        <div className="flex items-center justify-between mb-4 text-sm text-gray-500">
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400 mr-1" />
              <span className="font-medium">{tour.rating}</span>
              <span className="ml-1">({tour.reviews})</span>
            </div>
            <div className="flex items-center">
              <Users className="w-4 h-4 mr-1" />
              <span>{tour.maxGroupSize} max</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-4 border-t">
          <div>
            <span className="text-2xl font-bold text-teal-600">${tour.price}</span>
            <span className="text-gray-500 text-sm ml-1">/person</span>
          </div>
          <Button
            onClick={() => navigate(`/tours/${tour.id}`)}
            className="bg-teal-600 hover:bg-teal-700 text-white"
          >
            Book Now
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default TourCard;