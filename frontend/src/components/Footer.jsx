import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail, Clock, PawPrint, Heart } from 'lucide-react';
import { businessInfo } from '../mock';

export const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="bg-gradient-to-br from-blue-500 to-emerald-400 p-2 rounded-lg">
                <PawPrint className="h-6 w-6 text-white" />
              </div>
              <span className="text-2xl font-bold text-white">NYC Petcare</span>
            </div>
            <p className="text-sm mb-4">
              Keeping Manhattan's most discerning pet owners happy for over 10 years. Private apartment boarding, pet sitting, and dog walking services.
            </p>
            <div className="flex items-center space-x-2">
              {businessInfo.badges.slice(0, 2).map((badge, index) => (
                <span key={index} className="text-xs bg-blue-600/20 text-blue-400 px-2 py-1 rounded">
                  {badge.split(' ')[0]}
                </span>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-white transition-colors duration-200">Home</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white transition-colors duration-200">About Us</Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-white transition-colors duration-200">Services</Link>
              </li>
              <li>
                <Link to="/reviews" className="hover:text-white transition-colors duration-200">Reviews</Link>
              </li>
              <li>
                <Link to="/gallery" className="hover:text-white transition-colors duration-200">Gallery</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white transition-colors duration-200">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-white font-semibold mb-4">Our Services</h3>
            <ul className="space-y-2 text-sm">
              <li>Private Apartment Boarding</li>
              <li>Solo Dog Walking</li>
              <li>In-Home Pet Sitting</li>
              <li>Cat Care Visits</li>
              <li>Medication Administration</li>
              <li>Special Needs Care</li>
              <li>Exotic Pet Care</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-4">Contact Us</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start space-x-2">
                <MapPin className="h-4 w-4 mt-1 flex-shrink-0 text-blue-400" />
                <span>{businessInfo.address}</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="h-4 w-4 flex-shrink-0 text-blue-400" />
                <a href={`tel:${businessInfo.phone}`} className="hover:text-white transition-colors duration-200">
                  {businessInfo.phone}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="h-4 w-4 flex-shrink-0 text-blue-400" />
                <a href={`mailto:${businessInfo.email}`} className="hover:text-white transition-colors duration-200">
                  {businessInfo.email}
                </a>
              </li>
              <li className="flex items-center space-x-2">
                <Clock className="h-4 w-4 flex-shrink-0 text-blue-400" />
                <span>{businessInfo.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
          <p className="flex items-center justify-center space-x-1">
            <span>© 2025 NYC Petcare. Made with</span>
            <Heart className="h-4 w-4 text-red-500 fill-current" />
            <span>for pets in New York City</span>
          </p>
        </div>
      </div>
    </footer>
  );
};