import React from 'react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Compass, Heart, TrendingUp, Sparkles, Calendar, Users, Star, Award } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const HomePage: React.FC = () => {
  const navigate = useNavigate();

  const actionCards = [
    {
      title: 'DISCOVER EVENTS',
      icon: Compass,
      gradient: 'bg-gradient-to-br from-purple-600 to-purple-700',
      onClick: () => navigate('/discover')
    },
    {
      title: 'FIND MATCH',
      icon: Heart,
      gradient: 'bg-gradient-to-br from-purple-600 to-purple-800',
      onClick: () => navigate('/match')
    },
    {
      title: 'TRENDING',
      icon: TrendingUp,
      gradient: 'bg-gradient-to-br from-purple-600 to-purple-700',
      onClick: () => {}
    },
    {
      title: 'AI MATCH',
      icon: Sparkles,
      gradient: 'bg-gradient-to-br from-purple-600 to-purple-800',
      onClick: () => {}
    }
  ];

  const statsCards = [
    {
      title: 'Featured Events',
      value: '12',
      icon: Calendar,
      color: 'text-purple-600'
    },
    {
      title: 'Active Partners',
      value: '248',
      icon: Users,
      color: 'text-green-600'
    },
    {
      title: 'Events This Week',
      value: '8',
      icon: Star,
      color: 'text-orange-600'
    },
    {
      title: 'Avg Rating',
      value: '4.8',
      icon: Award,
      color: 'text-blue-600'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 min-h-screen overflow-hidden">
        {/* More Features Banner */}
        <div className="bg-gradient-to-r from-purple-600 to-purple-700 p-4 text-center">
          <p className="text-white font-bold text-sm mb-2">
            More features and mobile app coming soon !
          </p>
          <Button 
            className="bg-white text-purple-600 hover:bg-gray-100 font-bold px-6 py-2 rounded-lg"
            onClick={() => {}}
          >
            STAY UPDATED!
          </Button>
        </div>

        {/* Welcome Card */}
        <div className="p-4">
          <Card className="bg-gradient-to-br from-purple-600 to-purple-800 text-white overflow-hidden relative">
            <CardContent className="p-6">
              <div className="relative z-10">
                <h1 className="text-2xl font-black mb-2">
                  Welcome to<br />Mingval !
                </h1>
                <p className="text-sm font-bold mb-4 opacity-90">
                  Find the partner you desire
                </p>
              </div>

              {/* Character Illustrations */}
              <div className="absolute top-0 right-0 opacity-20">
                <div className="flex flex-wrap">
                  <div className="w-16 h-16 bg-white/10 rounded-full m-1"></div>
                  <div className="w-12 h-16 bg-white/10 rounded-full m-1"></div>
                  <div className="w-16 h-16 bg-white/10 rounded-full m-1"></div>
                  <div className="w-12 h-16 bg-white/10 rounded-full m-1"></div>
                </div>
              </div>

              {/* Festival Countdown */}
              <div className="bg-white/20 rounded-2xl p-4 mt-4 relative z-10">
                <div className="flex justify-between items-center">
                  <div>
                    <h3 className="font-black text-lg">Upcoming Festival: Navratri</h3>
                    <p className="font-bold">September 21, 2025</p>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-black">15</div>
                    <div className="text-xs text-gray-200">days left</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Action Cards */}
        <div className="px-4 mb-6">
          <div className="grid grid-cols-2 gap-4">
            {actionCards.map((card, index) => (
              <Card 
                key={index}
                className={`${card.gradient} text-white cursor-pointer hover:scale-105 transition-transform duration-200`}
                onClick={card.onClick}
              >
                <CardContent className="flex flex-col items-center justify-center h-32 p-4">
                  <card.icon className="w-8 h-8 mb-3" />
                  <span className="font-black text-sm text-center leading-tight">
                    {card.title}
                  </span>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="px-4">
          <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-4">Quick Stats</h2>
          <div className="grid grid-cols-2 gap-4">
            {statsCards.map((stat, index) => (
              <Card key={index} className="bg-white dark:bg-gray-700 shadow-sm">
                <CardContent className="p-4 text-center">
                  <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl font-bold text-gray-800 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-600 dark:text-gray-300">
                    {stat.title}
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

export default HomePage;