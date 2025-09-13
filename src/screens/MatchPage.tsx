import React, { useState } from 'react';
import { Search, MapPin, Star, Calendar, Briefcase } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import FilterSlider from '../components/FilterSlider';
import { PartnerProfile } from '../types';
import { useNavigate } from 'react-router-dom';

const MatchPage: React.FC = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState([
    { id: 'all', label: 'All Partners', active: true },
    { id: 'garba', label: 'garba', icon: '💃', active: false },
    { id: 'dandiya', label: 'dandiya', icon: '🥢', active: false },
    { id: 'beginner', label: 'beginner', icon: '🌟', active: false },
  ]);

  const partners: PartnerProfile[] = [
    {
      id: '1',
      name: 'Ananya Pandey',
      age: 19,
      distance: '2.5 km',
      rating: '4.5',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
      bannerImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Passionate about traditional dance and festivals. Looking for someone to share the joy of Navratri.',
      location: 'Mayur Vihar',
      college: 'Delhi University',
      job: 'Student',
      interests: ['Garba', 'Dandiya'],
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
    },
    {
      id: '2',
      name: 'Priya Sharma',
      age: 22,
      distance: '1.8 km',
      rating: '4.7',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=400',
      bannerImage: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      description: 'Professional dancer with expertise in folk dance forms. Love to teach and learn new moves.',
      location: 'Lajpat Nagar',
      college: 'Jamia Millia Islamia',
      job: 'Dance Instructor',
      interests: ['Garba', 'Folk Dance'],
      availableDays: ['Monday', 'Wednesday', 'Friday', 'Saturday'],
      contactInfo: {
        phone: '+91 87654 32109',
        email: 'priya@example.com'
      },
      stats: {
        sessions: 45,
        rating: 4.9,
        experience: '5+ years'
      },
      pricing: {
        perHour: 750,
        currency: '₹'
      },
      verified: true
    }
  ];

  const handleFilterChange = (filterId: string) => {
    setFilters(filters.map(filter => ({
      ...filter,
      active: filter.id === filterId
    })));
  };

  const handleEngageClick = (partnerId: string) => {
    navigate(`/partner/${partnerId}`);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 min-h-screen">
        {/* Header */}
        <div className="p-4 bg-white dark:bg-gray-800 sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-black text-purple-600 mb-4 text-center">
            Partner Match
          </h1>
          
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search partners, skills..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 border-2 border-purple-200 focus:border-purple-500 rounded-xl"
            />
          </div>

          {/* Filter Slider */}
          <FilterSlider
            filters={filters}
            onFilterChange={handleFilterChange}
          />
        </div>

        {/* Partners Grid */}
        <div className="p-4 overflow-y-auto">
          <div className="grid grid-cols-1 gap-4">
            {partners.map((partner) => (
              <Card key={partner.id} className="overflow-hidden border border-purple-200 shadow-lg">
                <CardContent className="p-0">
                  {/* Partner Image */}
                  <div className="relative h-32">
                    <img
                      src={partner.image}
                      alt={partner.name}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-purple-600/80 text-white">
                        {partner.distance}
                      </Badge>
                    </div>
                    <div className="absolute top-3 right-3 bg-purple-600/80 rounded-lg px-2 py-1 flex items-center gap-1">
                      <Star className="w-3 h-3 text-white fill-white" />
                      <span className="text-white text-sm font-bold">{partner.rating}</span>
                    </div>
                    {partner.verified && (
                      <div className="absolute bottom-3 right-3 bg-green-500 rounded-full p-1">
                        <span className="text-white text-xs">✓</span>
                      </div>
                    )}
                  </div>

                  {/* Partner Details */}
                  <div className="p-4">
                    <h3 className="text-lg font-black text-purple-600 mb-2">
                      {partner.name}
                    </h3>

                    <div className="bg-gray-100 dark:bg-gray-700 rounded-xl p-3 mb-3">
                      <div className="space-y-2 text-sm">
                        <p className="text-gray-600 dark:text-gray-300">
                          {partner.description}
                        </p>
                        
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                          <Calendar className="w-4 h-4" />
                          <span>Age: {partner.age} years old</span>
                        </div>
                        
                        <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                          <MapPin className="w-4 h-4" />
                          <span>Location: {partner.location}</span>
                        </div>

                        {partner.job && (
                          <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400">
                            <Briefcase className="w-4 h-4" />
                            <span>{partner.job}</span>
                          </div>
                        )}

                        <div className="flex gap-2 mt-3">
                          {partner.interests.map((interest, index) => (
                            <Badge key={index} className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                              {interest}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <Button 
                      className="w-full bg-purple-600 hover:bg-purple-700 text-white font-bold"
                      onClick={() => handleEngageClick(partner.id)}
                    >
                      Engage!
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchPage;