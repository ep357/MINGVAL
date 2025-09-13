import React, { useState } from 'react';
import { Search, MapPin, Calendar, Users, Star, Bookmark } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import FilterSlider from '../components/FilterSlider';
import { Event } from '../types';

const DiscoverPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState([
    { id: 'all', label: 'All Events', active: true },
    { id: 'navratri', label: 'navratri', icon: '🪔', active: false },
    { id: 'dandiya', label: 'dandiya', icon: '🥢', active: false },
    { id: 'garba', label: 'garba', icon: '💃', active: false },
  ]);

  const events: Event[] = [
    {
      id: '1',
      title: 'Grand Navratri Celebration',
      image: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
      distance: '2.5 km',
      rating: '4.5',
      location: 'Pragati Maidan, Delhi',
      date: '23-09-2025 at 7:00pm',
      attending: '293 attending',
      description: 'Traditional Garba and Dandiya with live music and authentic Gujarati food',
      tags: ['Garba', 'Dandiya', 'Traditional'],
      price: 500,
      organizer: 'Delhi Cultural Society'
    },
    {
      id: '2',
      title: 'Modern Fusion Dandiya Night',
      image: 'https://images.pexels.com/photos/1763075/pexels-photo-1763075.jpeg?auto=compress&cs=tinysrgb&w=800',
      distance: '1.8 km',
      rating: '4.7',
      location: 'CP Central Park, Delhi',
      date: '24-09-2025 at 8:00pm',
      attending: '156 attending',
      description: 'Contemporary Dandiya with DJ music and modern choreography',
      tags: ['Dandiya', 'Modern', 'DJ'],
      price: 750,
      organizer: 'Youth Cultural Club'
    }
  ];

  const handleFilterChange = (filterId: string) => {
    setFilters(filters.map(filter => ({
      ...filter,
      active: filter.id === filterId
    })));
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 min-h-screen">
        {/* Header */}
        <div className="p-4 bg-white dark:bg-gray-800 sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-black text-purple-600 mb-4 text-center">
            Discover Events
          </h1>
          
          {/* Search Bar */}
          <div className="relative mb-4">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Search events, venues..."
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

        {/* Events List */}
        <div className="p-4 space-y-6 overflow-y-auto">
          {events.map((event) => (
            <Card key={event.id} className="overflow-hidden border border-purple-200 shadow-lg">
              <CardContent className="p-0">
                {/* Event Image */}
                <div className="relative h-48">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge className="bg-purple-600/80 text-white">
                      {event.distance}
                    </Badge>
                  </div>
                  <div className="absolute top-3 right-3 bg-purple-600/80 rounded-lg px-2 py-1 flex items-center gap-1">
                    <Star className="w-3 h-3 text-white fill-white" />
                    <span className="text-white text-sm font-bold">{event.rating}</span>
                  </div>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute bottom-3 right-3 bg-white/80 hover:bg-white text-purple-600"
                  >
                    <Bookmark className="w-4 h-4" />
                  </Button>
                </div>

                {/* Event Details */}
                <div className="p-4">
                  <h3 className="text-xl font-black text-purple-600 mb-3 text-center">
                    {event.title}
                  </h3>

                  <div className="space-y-2 mb-4">
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <MapPin className="w-4 h-4" />
                      <span className="text-sm">{event.location}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <Calendar className="w-4 h-4" />
                      <span className="text-sm">{event.date}</span>
                    </div>
                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-300">
                      <Users className="w-4 h-4" />
                      <span className="text-sm">{event.attending}</span>
                    </div>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 text-sm mb-4">
                    {event.description}
                  </p>

                  <div className="flex gap-2 mb-4">
                    {event.tags.map((tag, index) => (
                      <Badge key={index} className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300">
                        {tag}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex gap-2">
                    <Button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white">
                      Join Event
                    </Button>
                    <Button variant="outline" className="border-purple-600 text-purple-600 hover:bg-purple-50">
                      Save
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiscoverPage;