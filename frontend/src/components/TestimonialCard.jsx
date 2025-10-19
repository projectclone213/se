import React from 'react';
import { Star } from 'lucide-react';
import { Card, CardContent } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';

const TestimonialCard = ({ testimonial }) => {
  return (
    <Card className="hover:shadow-lg transition-shadow duration-300">
      <CardContent className="p-6">
        {/* Image */}
        <div className="mb-4 h-48 overflow-hidden rounded-lg">
          <img
            src={`https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=800`}
            alt={testimonial.tour}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Author Info */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <Avatar>
              <AvatarImage src={testimonial.image} alt={testimonial.name} />
              <AvatarFallback>{testimonial.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div>
              <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
              <p className="text-sm text-gray-500">{testimonial.role}</p>
            </div>
          </div>
          <span className="text-sm text-gray-500">
            {new Date(testimonial.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        </div>

        {/* Review */}
        <p className="text-gray-600 text-sm mb-4 line-clamp-3">{testimonial.comment}</p>

        {/* Rating */}
        <div className="flex items-center space-x-1">
          {[...Array(testimonial.rating)].map((_, i) => (
            <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default TestimonialCard;