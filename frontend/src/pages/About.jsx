import React from 'react';
import { Shield, Heart, MessageCircle, Users, Award, Star } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { aboutContent, businessInfo } from '../mock';

export const About = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              About <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">NYC Petcare</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              A women-owned, LGBTQ+ friendly pet care service dedicated to providing exceptional care for your beloved companions
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/1174081/pexels-photo-1174081.jpeg"
                alt="Pet care professional"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-xl shadow-xl">
                <div className="flex items-center space-x-2 mb-2">
                  <Star className="h-6 w-6 fill-current text-yellow-400" />
                  <span className="text-3xl font-bold">{businessInfo.rating}</span>
                </div>
                <p className="text-sm text-blue-100">{businessInfo.reviewCount} Happy Clients</p>
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">Our Story</h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                {aboutContent.story}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {aboutContent.mission}
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                {aboutContent.philosophy}
              </p>
              <div className="flex flex-wrap gap-3 pt-4">
                {businessInfo.badges.map((badge, index) => (
                  <span key={index} className="inline-flex items-center px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-sm font-medium">
                    <Award className="h-4 w-4 mr-2" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600">What makes NYC Petcare different</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {aboutContent.values.map((value, index) => {
              const icons = [Shield, Heart, MessageCircle, Users];
              const Icon = icons[index];
              return (
                <Card key={index} className="text-center hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                  <CardContent className="p-8">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-emerald-400 rounded-full mb-6">
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-4xl font-bold text-gray-900">Why Choose NYC Petcare?</h2>
              <div className="space-y-4">
                {[
                  {
                    title: 'Private Apartment Boarding',
                    description: 'Exclusive accommodations in Chelsea, Hell\'s Kitchen, and Upper West Side. Your pet has the entire apartment - no crates, no other pets.'
                  },
                  {
                    title: 'Artists Who Work From Home',
                    description: 'Our team consists of passionate artists who work from home, providing quality time and attention throughout the day.'
                  },
                  {
                    title: 'Sleep in Bed With Us',
                    description: 'Your pet is welcome to sleep beside us in our bed, helping them truly relax and feel at home during their stay.'
                  },
                  {
                    title: 'Solo Dog Walks',
                    description: 'Private, individual walks with no group settings. Perfect for dogs who aren\'t comfortable with other animals.'
                  },
                  {
                    title: 'Experienced with Special Needs',
                    description: 'Professional medication administration, shots, senior pet care, and expertise with exotic animals.'
                  },
                  {
                    title: 'Outstanding Communication',
                    description: 'Daily photo updates, call anytime to check in, we even put the phone to your pet\'s ear if you want!'
                  }
                ].map((item, index) => (
                  <div key={index} className="flex items-start space-x-4 p-4 rounded-lg hover:bg-blue-50 transition-colors duration-200">
                    <div className="flex-shrink-0 w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-blue-600 font-bold">{index + 1}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900 mb-1">{item.title}</h3>
                      <p className="text-gray-600 text-sm">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1415369629372-26f2fe60c467"
                alt="Cat care at NYC Petcare"
                className="rounded-2xl shadow-2xl w-full h-[600px] object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-gradient-to-r from-blue-600 to-emerald-500">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Experience the NYC Petcare Difference
          </h2>
          <p className="text-xl text-blue-50 mb-8">
            Let us show you why pet owners trust us with their beloved companions
          </p>
          <a
            href="tel:+13472480276"
            className="inline-block bg-white text-blue-600 font-semibold px-8 py-4 rounded-lg hover:bg-gray-100 transition-colors duration-200"
          >
            Call Us Today: +1 347-248-0276
          </a>
        </div>
      </section>
    </div>
  );
};