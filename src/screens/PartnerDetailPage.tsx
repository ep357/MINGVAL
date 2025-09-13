import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, MapPin, Calendar, Briefcase, GraduationCap, Phone, Mail, Star, Clock, Award, MessageCircle, Heart } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { PartnerProfile } from '../types';

const PartnerDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  // Mock data - in real app, fetch based on id
  const partner: PartnerProfile = {
    id: '1',
    name: 'Ananya Pandey',
    age: 19,
    distance: '2.5 km',
    rating: '4.8',
    image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
    description: 'Passionate about traditional dance and festivals. Looking for someone to share the joy of Navratri.',
    location: 'Mayur Vihar, Delhi',
    college: 'Delhi University',
    job: 'Student',
    interests: ['Garba', 'Dandiya', 'Traditional'],
    availableDays: ['Friday', 'Saturday', 'Sunday'],
    contactInfo: {
      phone: '+91 98765 43210',
      email: 'ananya@example.com'
    },
    stats: {
      sessions: 24,
      rating: 4.8,
      experience: '3+ years'
    },
    pricing: {
      perHour: 500,
      currency: '₹'
    },
    verified: true
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 min-h-screen">
        {/* Header with Banner */}
        <div className="relative">
          <div className="h-48 bg-gradient-to-br from-purple-600 to-purple-800">
            <img
              src={partner.bannerImage}
              alt="Banner"
              className="w-full h-full object-cover opacity-30"
            />
          </div>
          
          {/* Back Button */}
          <Button
            variant="ghost"
            size="sm"
            className="absolute top-4 left-4 bg-black/20 text-white hover:bg-black/40"
            onClick={() => navigate(-1)}
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>

          {/* Profile Image */}
          <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2">
            <div className="relative">
              <img
                src={partner.image}
                alt={partner.name}
                className="w-24 h-24 rounded-full border-4 border-white object-cover"
              />
              {partner.verified && (
                <div className="absolute -bottom-1 -right-1 bg-green-500 rounded-full p-1">
                  <span className="text-white text-xs">✓</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Profile Info */}
        <div className="pt-16 px-4">
          <div className="text-center mb-6">
            <h1 className="text-2xl font-black text-purple-600 mb-1">{partner.name}</h1>
            <p className="text-gray-600 dark:text-gray-300">{partner.age} years old • {partner.stats.experience}</p>
            <div className="flex items-center justify-center gap-4 mt-2">
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                <span className="font-bold text-purple-600">{partner.rating}</span>
              </div>
              <span className="text-gray-400">•</span>
              <span className="text-sm text-gray-600 dark:text-gray-300">{partner.stats.sessions} sessions</span>
            </div>
          </div>

          {/* About Me */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h2 className="font-bold text-gray-800 dark:text-white mb-2">About Me</h2>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                {partner.description}
              </p>
            </CardContent>
          </Card>

          {/* Details */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h2 className="font-bold text-gray-800 dark:text-white mb-3">Details</h2>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-gray-500" />
                  <div>
                    <p className="font-medium text-gray-800 dark:text-white">Location</p>
                    <p className="text-sm text-gray-600 dark:text-gray-300">{partner.location}</p>
                  </div>
                </div>
                
                {partner.college && (
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">College</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{partner.college}</p>
                    </div>
                  </div>
                )}

                {partner.job && (
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-gray-500" />
                    <div>
                      <p className="font-medium text-gray-800 dark:text-white">Job</p>
                      <p className="text-sm text-gray-600 dark:text-gray-300">{partner.job}</p>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Dance Styles */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h2 className="font-bold text-gray-800 dark:text-white mb-3">Dance Styles</h2>
              <div className="flex gap-2 flex-wrap">
                {partner.interests.map((interest, index) => (
                  <Badge key={index} className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                    {interest}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Available Days */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h2 className="font-bold text-gray-800 dark:text-white mb-3">Available Days</h2>
              <div className="flex gap-2 flex-wrap">
                {partner.availableDays.map((day, index) => (
                  <Badge key={index} variant="outline" className="border-purple-600 text-purple-600">
                    {day}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* My Stats */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h2 className="font-bold text-gray-800 dark:text-white mb-3">My Stats</h2>
              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-purple-600">{partner.stats.sessions}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">Sessions</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">{partner.stats.rating}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">Rating</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">{partner.stats.experience.split('+')[0]}</div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">Years Exp</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Pricing */}
          <Card className="mb-6">
            <CardContent className="p-4">
              <h2 className="font-bold text-gray-800 dark:text-white mb-3">Pricing</h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5 text-gray-500" />
                  <span className="text-gray-600 dark:text-gray-300">Per Hour Rate</span>
                </div>
                <div className="text-right">
                  <div className="text-2xl font-bold text-purple-600">
                    {partner.pricing.currency}{partner.pricing.perHour}
                  </div>
                  <div className="text-xs text-gray-500">/hour</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3 mb-6">
            <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white">
              <MessageCircle className="w-4 h-4 mr-2" />
              Contact Partner
            </Button>
            <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
              <Heart className="w-4 h-4" />
            </Button>
          </div>

          <Button className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3">
            Book Session
          </Button>
        </div>
      </div>
    </div>
  );
};

export default PartnerDetailPage;