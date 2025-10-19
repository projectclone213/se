import React, { useState } from 'react';
import { X, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { useToast } from '../hooks/use-toast';

const BookingModal = ({ isOpen, onClose, tour }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    travelers: 1,
    date: '',
    message: ''
  });
  const { toast } = useToast();

  if (!isOpen || !tour) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Mock booking (will be connected to backend later)
    const booking = {
      ...formData,
      tourId: tour.id,
      tourName: tour.name,
      totalPrice: tour.price * formData.travelers,
      bookingDate: new Date().toISOString(),
      status: 'pending'
    };
    
    // Save to localStorage (temporary)
    const existingBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    existingBookings.push(booking);
    localStorage.setItem('bookings', JSON.stringify(existingBookings));
    
    toast({
      title: 'Booking Submitted!',
      description: 'Your booking request has been received. We will contact you soon.'
    });
    
    onClose();
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const totalPrice = tour.price * formData.travelers;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 p-4 overflow-y-auto">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl my-8 relative">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 z-10"
        >
          <X size={24} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* Left - Tour Info */}
          <div className="bg-teal-600 text-white p-8 rounded-l-lg">
            <h3 className="text-2xl font-bold mb-4">Booking Details</h3>
            <div className="space-y-4">
              <div>
                <p className="text-teal-200 text-sm">Tour Package</p>
                <p className="font-semibold text-lg">{tour.name}</p>
              </div>
              <div>
                <p className="text-teal-200 text-sm">Duration</p>
                <p className="font-semibold">{tour.duration} Days</p>
              </div>
              <div>
                <p className="text-teal-200 text-sm">Price per Person</p>
                <p className="font-semibold text-2xl">${tour.price}</p>
              </div>
              <div className="pt-4 border-t border-teal-500">
                <p className="text-teal-200 text-sm">Total Price</p>
                <p className="font-bold text-3xl text-yellow-400">${totalPrice}</p>
              </div>
              
              <div className="pt-4 space-y-2">
                <p className="font-semibold mb-2">Included:</p>
                {tour.included?.map((item, index) => (
                  <div key={index} className="flex items-center space-x-2 text-sm">
                    <Check size={16} className="text-yellow-400" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right - Form */}
          <div className="p-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Your Information</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name *</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="email">Email Address *</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  className="mt-1"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="travelers">Travelers *</Label>
                  <Input
                    id="travelers"
                    name="travelers"
                    type="number"
                    min="1"
                    max={tour.maxGroupSize}
                    value={formData.travelers}
                    onChange={handleChange}
                    required
                    className="mt-1"
                  />
                </div>
                <div>
                  <Label htmlFor="date">Preferred Date *</Label>
                  <Input
                    id="date"
                    name="date"
                    type="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="mt-1"
                    min={new Date().toISOString().split('T')[0]}
                  />
                </div>
              </div>

              <div>
                <Label htmlFor="message">Special Requests</Label>
                <Textarea
                  id="message"
                  name="message"
                  rows="3"
                  value={formData.message}
                  onChange={handleChange}
                  className="mt-1"
                  placeholder="Any special requirements..."
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-teal-600 hover:bg-teal-700 text-white py-6"
              >
                Confirm Booking
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingModal;