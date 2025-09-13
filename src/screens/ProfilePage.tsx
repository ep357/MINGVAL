import React, { useState } from 'react';
import { Camera, Edit3, MapPin, GraduationCap, Briefcase, Calendar, Plus, X } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Textarea } from '../components/ui/textarea';
import { User } from '../types';

const ProfilePage: React.FC = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [newInterest, setNewInterest] = useState('');
  const [user, setUser] = useState<User>({
    id: '1',
    name: 'Ananya Pandey',
    age: 19,
    location: 'Mayur Vihar, Delhi',
    profileImage: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=400',
    bannerImage: 'https://images.pexels.com/photos/1190297/pexels-photo-1190297.jpeg?auto=compress&cs=tinysrgb&w=800',
    bio: 'Passionate about traditional dance and festivals. Looking for someone to share the joy of Navratri.',
    interests: ['Garba', 'Dandiya', 'Traditional'],
    college: 'Delhi University',
    job: 'Student',
    availableDays: ['Friday', 'Saturday', 'Sunday'],
    stats: {
      sessions: 24,
      rating: 4.8,
      experience: '3+ years'
    }
  });

  const handleSave = () => {
    setIsEditing(false);
    // Here you would typically save to backend
  };

  const addInterest = () => {
    if (newInterest.trim() && !user.interests.includes(newInterest.trim())) {
      setUser({
        ...user,
        interests: [...user.interests, newInterest.trim()]
      });
      setNewInterest('');
    }
  };

  const removeInterest = (interest: string) => {
    setUser({
      ...user,
      interests: user.interests.filter(i => i !== interest)
    });
  };

  const toggleAvailableDay = (day: string) => {
    const days = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    if (user.availableDays.includes(day)) {
      setUser({
        ...user,
        availableDays: user.availableDays.filter(d => d !== day)
      });
    } else {
      setUser({
        ...user,
        availableDays: [...user.availableDays, day]
      });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 min-h-screen">
        {/* Header */}
        <div className="p-4 bg-white dark:bg-gray-800 sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-black text-purple-600">My Profile</h1>
            <Button
              variant={isEditing ? "default" : "outline"}
              size="sm"
              onClick={isEditing ? handleSave : () => setIsEditing(true)}
              className={isEditing ? "bg-purple-600 hover:bg-purple-700" : "border-purple-600 text-purple-600"}
            >
              <Edit3 className="w-4 h-4 mr-1" />
              {isEditing ? 'Save' : 'Edit'}
            </Button>
          </div>
        </div>

        <div className="overflow-y-auto">
          {/* Banner and Profile Image */}
          <div className="relative">
            <div className="h-32 bg-gradient-to-br from-purple-600 to-purple-800 relative">
              <img
                src={user.bannerImage}
                alt="Banner"
                className="w-full h-full object-cover opacity-30"
              />
              {isEditing && (
                <Button
                  size="sm"
                  variant="ghost"
                  className="absolute top-2 right-2 bg-black/20 text-white hover:bg-black/40"
                >
                  <Camera className="w-4 h-4" />
                </Button>
              )}
            </div>
            
            <div className="absolute -bottom-8 left-4">
              <div className="relative">
                <img
                  src={user.profileImage}
                  alt={user.name}
                  className="w-16 h-16 rounded-full border-4 border-white object-cover"
                />
                {isEditing && (
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute -bottom-1 -right-1 bg-purple-600 text-white hover:bg-purple-700 rounded-full w-6 h-6 p-0"
                  >
                    <Camera className="w-3 h-3" />
                  </Button>
                )}
              </div>
            </div>

            <div className="absolute -bottom-2 right-4 flex items-center gap-2">
              <div className="text-right">
                <div className="text-lg font-bold text-purple-600">{user.stats.rating}</div>
                <div className="text-xs text-gray-500">{user.stats.sessions} sessions</div>
              </div>
            </div>
          </div>

          {/* Basic Info */}
          <div className="pt-12 px-4">
            <div className="mb-6">
              {isEditing ? (
                <Input
                  value={user.name}
                  onChange={(e) => setUser({ ...user, name: e.target.value })}
                  className="text-xl font-black text-purple-600 border-none p-0 mb-2"
                />
              ) : (
                <h1 className="text-xl font-black text-purple-600 mb-2">{user.name}</h1>
              )}
              <p className="text-gray-600 dark:text-gray-300">
                {user.age} years old • {user.stats.experience}
              </p>
            </div>

            {/* About Me */}
            <Card className="mb-4">
              <CardContent className="p-4">
                <h2 className="font-bold text-gray-800 dark:text-white mb-2">About Me</h2>
                {isEditing ? (
                  <Textarea
                    value={user.bio}
                    onChange={(e) => setUser({ ...user, bio: e.target.value })}
                    className="min-h-[80px]"
                    placeholder="Tell others about yourself..."
                  />
                ) : (
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {user.bio}
                  </p>
                )}
              </CardContent>
            </Card>

            {/* Details */}
            <Card className="mb-4">
              <CardContent className="p-4">
                <h2 className="font-bold text-gray-800 dark:text-white mb-3">Details</h2>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-gray-500" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 dark:text-white">Location</p>
                      {isEditing ? (
                        <Input
                          value={user.location}
                          onChange={(e) => setUser({ ...user, location: e.target.value })}
                          className="mt-1"
                        />
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-300">{user.location}</p>
                      )}
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <GraduationCap className="w-5 h-5 text-gray-500" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 dark:text-white">College</p>
                      {isEditing ? (
                        <Input
                          value={user.college || ''}
                          onChange={(e) => setUser({ ...user, college: e.target.value })}
                          className="mt-1"
                          placeholder="Your college"
                        />
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-300">{user.college}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Briefcase className="w-5 h-5 text-gray-500" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 dark:text-white">Job</p>
                      {isEditing ? (
                        <Input
                          value={user.job || ''}
                          onChange={(e) => setUser({ ...user, job: e.target.value })}
                          className="mt-1"
                          placeholder="Your job"
                        />
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-300">{user.job}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <Calendar className="w-5 h-5 text-gray-500" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-800 dark:text-white">Age</p>
                      {isEditing ? (
                        <Input
                          type="number"
                          value={user.age}
                          onChange={(e) => setUser({ ...user, age: parseInt(e.target.value) || 0 })}
                          className="mt-1"
                          min="18"
                          max="100"
                        />
                      ) : (
                        <p className="text-sm text-gray-600 dark:text-gray-300">{user.age} years old</p>
                      )}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Dance Styles */}
            <Card className="mb-4">
              <CardContent className="p-4">
                <h2 className="font-bold text-gray-800 dark:text-white mb-3">Dance Styles</h2>
                <div className="flex gap-2 flex-wrap mb-3">
                  {user.interests.map((interest, index) => (
                    <Badge 
                      key={index} 
                      className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-300 relative group"
                    >
                      {interest}
                      {isEditing && (
                        <button
                          onClick={() => removeInterest(interest)}
                          className="ml-2 text-red-500 hover:text-red-700 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      )}
                    </Badge>
                  ))}
                </div>
                {isEditing && (
                  <div className="flex gap-2">
                    <Input
                      value={newInterest}
                      onChange={(e) => setNewInterest(e.target.value)}
                      placeholder="Add new interest"
                      className="flex-1"
                      onKeyPress={(e) => e.key === 'Enter' && addInterest()}
                    />
                    <Button size="sm" onClick={addInterest} className="bg-purple-600 hover:bg-purple-700">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Available Days */}
            <Card className="mb-4">
              <CardContent className="p-4">
                <h2 className="font-bold text-gray-800 dark:text-white mb-3">Available Days</h2>
                <div className="grid grid-cols-2 gap-2">
                  {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map((day) => (
                    <Badge
                      key={day}
                      variant={user.availableDays.includes(day) ? "default" : "outline"}
                      className={`cursor-pointer text-center justify-center ${
                        isEditing ? 'hover:scale-105 transition-transform' : ''
                      } ${
                        user.availableDays.includes(day)
                          ? 'bg-purple-600 text-white'
                          : 'border-purple-600 text-purple-600'
                      }`}
                      onClick={isEditing ? () => toggleAvailableDay(day) : undefined}
                    >
                      {day}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* My Stats */}
            <Card className="mb-6">
              <CardContent className="p-4">
                <h2 className="font-bold text-gray-800 dark:text-white mb-3">My Stats</h2>
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <div className="text-2xl font-bold text-purple-600">{user.stats.sessions}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Sessions</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-green-600">{user.stats.rating}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Rating</div>
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-orange-600">{user.stats.experience.split('+')[0]}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-300">Years Exp</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;