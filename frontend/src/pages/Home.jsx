import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import HeroSection from '../components/HeroSection';
import DestinationCard from '../components/DestinationCard';
import TourCard from '../components/TourCard';
import TestimonialCard from '../components/TestimonialCard';
import BlogCard from '../components/BlogCard';
import { Button } from '../components/ui/button';
import { destinationAPI, tourAPI, testimonialAPI, blogAPI } from '../utils/api';
import { ArrowRight, Award, Shield, Headphones, DollarSign } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();
  const [destinations, setDestinations] = useState([]);
  const [tours, setTours] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [blogPosts, setBlogPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [destRes, tourRes, testRes, blogRes] = await Promise.all([
          destinationAPI.getAll({ limit: 6 }),
          tourAPI.getAll({ limit: 3 }),
          testimonialAPI.getAll({ limit: 3 }),
          blogAPI.getAll({ limit: 3 })
        ]);

        setDestinations(destRes.data);
        setTours(tourRes.data);
        setTestimonials(testRes.data);
        setBlogPosts(blogRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const features = [
    {
      icon: Award,
      title: 'Best Price Guarantee',
      description: 'We guarantee the best prices for all our tours and packages'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: 'Your safety is our priority with comprehensive travel insurance'
    },
    {
      icon: Headphones,
      title: '24/7 Support',
      description: 'Round-the-clock customer support for all your travel needs'
    },
    {
      icon: DollarSign,
      title: 'Easy Booking',
      description: 'Simple and hassle-free booking process with flexible payment'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <HeroSection />

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div
                  key={index}
                  className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow duration-300 group"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-teal-100 text-teal-600 rounded-full mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors duration-300">
                    <Icon size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600 text-sm">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Destinations */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-500 font-semibold text-lg mb-2" style={{ fontFamily: 'cursive' }}>
              Top Destinations
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Explore Top Destinations</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover amazing places around the world with our carefully curated destination guides
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.slice(0, 6).map((destination) => (
              <DestinationCard key={destination.id} destination={destination} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              onClick={() => navigate('/destinations')}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg group"
            >
              View All Destinations
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Tours */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-500 font-semibold text-lg mb-2" style={{ fontFamily: 'cursive' }}>
              Featured Tours
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Most Popular Tours</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience unforgettable adventures with our handpicked tour packages
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tours.slice(0, 3).map((tour) => (
              <TourCard key={tour.id} tour={tour} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button
              onClick={() => navigate('/tours')}
              className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-6 text-lg group"
            >
              View All Tours
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-gradient-to-b from-white to-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-500 font-semibold text-lg mb-2" style={{ fontFamily: 'cursive' }}>
              Testimonials
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Travelers Say</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Read reviews from our happy customers who have experienced amazing journeys with us
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="text-yellow-500 font-semibold text-lg mb-2" style={{ fontFamily: 'cursive' }}>
              Travel Blog
            </p>
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Travel Stories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Get inspired with our travel tips, guides, and stories from around the world
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-teal-600 to-teal-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Ready to Start Your Adventure?</h2>
          <p className="text-xl text-teal-100 mb-8">
            Join thousands of happy travelers and create memories that last a lifetime
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              onClick={() => navigate('/tours')}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 px-8 py-6 text-lg font-semibold"
            >
              Browse Tours
            </Button>
            <Button
              onClick={() => navigate('/contact')}
              variant="outline"
              className="bg-transparent border-2 border-white text-white hover:bg-white hover:text-teal-600 px-8 py-6 text-lg"
            >
              Contact Us
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;