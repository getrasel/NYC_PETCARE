import React from 'react';
import { Star, ThumbsUp, MessageCircle } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { reviews, businessInfo } from '../mock';
import { Link } from 'react-router-dom';

export const Reviews = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 via-white to-emerald-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-yellow-100 text-yellow-700 px-4 py-2 rounded-full text-sm font-medium mb-6">
              <Star className="h-4 w-4 fill-current" />
              <span>Top-Rated Pet Care in NYC</span>
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              What Pet Parents <span className="bg-gradient-to-r from-blue-600 to-emerald-500 bg-clip-text text-transparent">Are Saying</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
              Don't just take our word for it - hear from the NYC pet owners who trust us with their beloved companions
            </p>
            
            {/* Rating Stats */}
            <div className="flex items-center justify-center space-x-8 mt-8">
              <div className="text-center">
                <div className="flex items-center justify-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-8 w-8 text-yellow-400 fill-current" />
                  ))}
                </div>
                <div className="text-4xl font-bold text-gray-900">{businessInfo.rating}</div>
                <div className="text-sm text-gray-600">Average Rating</div>
              </div>
              <div className="h-16 w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">{businessInfo.reviewCount}</div>
                <div className="text-sm text-gray-600">Total Reviews</div>
              </div>
              <div className="h-16 w-px bg-gray-300"></div>
              <div className="text-center">
                <div className="text-4xl font-bold text-gray-900">100%</div>
                <div className="text-sm text-gray-600">Would Recommend</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {reviews.map((review) => (
              <Card key={review.id} className="hover:shadow-xl transition-all duration-300 border-2 hover:border-blue-200">
                <CardContent className="p-6">
                  {/* Rating */}
                  <div className="flex items-center space-x-1 mb-4">
                    {[...Array(review.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  
                  {/* Review Text */}
                  <p className="text-gray-700 mb-6 leading-relaxed">
                    "{review.text}"
                  </p>
                  
                  {/* Reviewer Info */}
                  <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                    <div>
                      <p className="font-semibold text-gray-900">{review.name}</p>
                      <p className="text-sm text-gray-500">{review.petType} owner</p>
                    </div>
                    <span className="text-xs text-gray-400">{review.date}</span>
                  </div>
                  
                  {/* Actions */}
                  <div className="flex items-center space-x-4 mt-4 pt-4 border-t border-gray-100">
                    <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200">
                      <ThumbsUp className="h-4 w-4" />
                      <span>Helpful</span>
                    </button>
                    <button className="flex items-center space-x-1 text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200">
                      <MessageCircle className="h-4 w-4" />
                      <span>Reply</span>
                    </button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Review Highlights */}
      <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">What Our Clients Love Most</h2>
            <p className="text-xl text-gray-600">Common themes from our reviews</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Excellent Communication',
                percentage: '100%',
                description: 'Daily photo and video updates keep pet parents connected and at ease'
              },
              {
                title: 'Professional Care',
                percentage: '100%',
                description: 'Experienced handling of pets with special needs and medications'
              },
              {
                title: 'Peace of Mind',
                percentage: '100%',
                description: 'Reliable, trustworthy service that makes travel worry-free'
              }
            ].map((item, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow duration-200">
                <CardContent className="p-8">
                  <div className="text-5xl font-bold text-blue-600 mb-2">{item.percentage}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{item.title}</h3>
                  <p className="text-gray-600">{item.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="bg-gradient-to-r from-blue-600 to-emerald-500 text-white border-0">
            <CardContent className="p-12 text-center">
              <h2 className="text-3xl font-bold mb-4">Join Our Happy Pet Parent Community</h2>
              <p className="text-xl text-blue-50 mb-8">
                Experience the 5-star care that NYC pet owners trust
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/contact">
                  <Button size="lg" className="bg-white text-blue-600 hover:bg-gray-100 px-8">
                    Book Your Pet's Stay
                  </Button>
                </Link>
                <a href="tel:+13472480276">
                  <Button size="lg" variant="outline" className="border-2 border-white text-white hover:bg-white/10 px-8">
                    Call for Availability
                  </Button>
                </a>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};