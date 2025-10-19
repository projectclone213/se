import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { useToast } from '../hooks/use-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      // Mock subscription (will be connected to backend later)
      localStorage.setItem('newsletter_email', email);
      toast({
        title: 'Subscribed!',
        description: 'Thank you for subscribing to our newsletter.',
      });
      setEmail('');
    }
  };

  const topDestinations = [
    'Indonesia, Jakarta',
    'Maldives, Malé',
    'Australia, Canberra',
    'Thailand, Bangkok',
    'Morocco, Rabat'
  ];

  const categories = [
    'Travel',
    'Lifestyle',
    'Fashion',
    'Education',
    'Food & Drink'
  ];

  const quickLinks = [
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
    { name: 'Tours', path: '/tours' },
    { name: 'Booking', path: '/destinations' },
    { name: 'Terms & Conditions', path: '/terms' }
  ];

  return (
    <footer className="bg-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Top Destinations */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Top destination</h3>
            <ul className="space-y-2">
              {topDestinations.map((dest, index) => (
                <li key={index}>
                  <Link
                    to="/destinations"
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-200"
                  >
                    {dest}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Categories</h3>
            <ul className="space-y-2">
              {categories.map((category, index) => (
                <li key={index}>
                  <Link
                    to="/destinations"
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-200"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Quick links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <Link
                    to={link.path}
                    className="text-gray-300 hover:text-teal-400 transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4">Get a newsletter</h3>
            <p className="text-gray-300 text-sm mb-4">
              For the latest deals and tips, travel no further than your inbox
            </p>
            <form onSubmit={handleSubscribe} className="flex gap-2">
              <Input
                type="email"
                placeholder="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="bg-slate-700 border-slate-600 text-white placeholder:text-gray-400"
                required
              />
              <Button
                type="submit"
                className="bg-teal-600 hover:bg-teal-700 text-white whitespace-nowrap"
              >
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-slate-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            {/* Logo and Copyright */}
            <div className="mb-4 md:mb-0">
              <Link to="/" className="text-2xl font-bold mb-2 block">
                Tourest
              </Link>
              <p className="text-gray-400 text-sm">
                © 2024 Tourest. All Rights Reserved
              </p>
            </div>

            {/* Social Links */}
            <div className="flex space-x-4">
              <a
                href="#"
                className="bg-slate-700 p-2 rounded-full hover:bg-teal-600 transition-colors duration-200"
                aria-label="Facebook"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="bg-slate-700 p-2 rounded-full hover:bg-teal-600 transition-colors duration-200"
                aria-label="Twitter"
              >
                <Twitter size={20} />
              </a>
              <a
                href="#"
                className="bg-slate-700 p-2 rounded-full hover:bg-teal-600 transition-colors duration-200"
                aria-label="Instagram"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="bg-slate-700 p-2 rounded-full hover:bg-teal-600 transition-colors duration-200"
                aria-label="LinkedIn"
              >
                <Linkedin size={20} />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;