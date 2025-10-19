import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Calendar, MapPin, LogOut, CreditCard } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';

const Dashboard = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [bookings, setBookings] = useState([]);

  useEffect(() => {
    // Check if user is logged in
    const userData = JSON.parse(localStorage.getItem('user') || 'null');
    if (!userData) {
      navigate('/');
      return;
    }
    setUser(userData);

    // Get user's bookings
    const userBookings = JSON.parse(localStorage.getItem('bookings') || '[]');
    setBookings(userBookings);
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen pt-24 pb-16 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-teal-600 to-teal-700 text-white rounded-lg p-8 mb-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Avatar className="w-20 h-20 border-4 border-white">
                <AvatarImage src="" />
                <AvatarFallback className="bg-yellow-400 text-gray-900 text-2xl font-bold">
                  {user.name?.charAt(0) || user.email.charAt(0).toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <div>
                <h1 className="text-3xl font-bold mb-1">Welcome back, {user.name || user.email.split('@')[0]}!</h1>
                <p className="text-teal-100">Manage your bookings and profile</p>
              </div>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-teal-600"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>

        {/* Dashboard Content */}
        <Tabs defaultValue="bookings" className="space-y-6">
          <TabsList className="grid w-full md:w-auto md:inline-grid grid-cols-2 gap-4">
            <TabsTrigger value="bookings">My Bookings</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
          </TabsList>

          {/* Bookings Tab */}
          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Your Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                {bookings.length > 0 ? (
                  <div className="space-y-4">
                    {bookings.map((booking, index) => (
                      <div
                        key={index}
                        className="border rounded-lg p-6 hover:shadow-md transition-shadow"
                      >
                        <div className="flex justify-between items-start mb-4">
                          <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">
                              {booking.tourName}
                            </h3>
                            <div className="space-y-2 text-sm text-gray-600">
                              <div className="flex items-center">
                                <User className="w-4 h-4 mr-2" />
                                <span>{booking.name}</span>
                              </div>
                              <div className="flex items-center">
                                <Mail className="w-4 h-4 mr-2" />
                                <span>{booking.email}</span>
                              </div>
                              <div className="flex items-center">
                                <Calendar className="w-4 h-4 mr-2" />
                                <span>Travel Date: {booking.date}</span>
                              </div>
                            </div>
                          </div>
                          <div className="text-right">
                            <Badge className="mb-2 bg-yellow-400 text-gray-900">
                              {booking.status || 'Pending'}
                            </Badge>
                            <p className="text-2xl font-bold text-teal-600">
                              ${booking.totalPrice}
                            </p>
                            <p className="text-sm text-gray-500">
                              {booking.travelers} {booking.travelers === 1 ? 'traveler' : 'travelers'}
                            </p>
                          </div>
                        </div>
                        {booking.message && (
                          <div className="bg-slate-50 rounded p-4 mt-4">
                            <p className="text-sm text-gray-600">
                              <strong>Special Requests:</strong> {booking.message}
                            </p>
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12">
                    <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500 text-lg mb-4">No bookings yet</p>
                    <Button
                      onClick={() => navigate('/tours')}
                      className="bg-teal-600 hover:bg-teal-700 text-white"
                    >
                      Browse Tours
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          {/* Profile Tab */}
          <TabsContent value="profile" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Full Name
                    </label>
                    <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-md">
                      <User className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-900">{user.name || 'Not provided'}</span>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Email Address
                    </label>
                    <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-md">
                      <Mail className="w-5 h-5 text-gray-400" />
                      <span className="text-gray-900">{user.email}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-6 border-t">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4">Account Statistics</h3>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-teal-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Total Bookings</p>
                      <p className="text-3xl font-bold text-teal-600">{bookings.length}</p>
                    </div>
                    <div className="bg-yellow-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Total Spent</p>
                      <p className="text-3xl font-bold text-yellow-600">
                        ${bookings.reduce((sum, b) => sum + (b.totalPrice || 0), 0)}
                      </p>
                    </div>
                    <div className="bg-slate-50 rounded-lg p-4">
                      <p className="text-sm text-gray-600 mb-1">Member Since</p>
                      <p className="text-xl font-bold text-gray-900">
                        {new Date(user.id).toLocaleDateString('en-US', { year: 'numeric', month: 'short' })}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Dashboard;