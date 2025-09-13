import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Heart, User, Settings } from 'lucide-react';
import { cn } from '../lib/utils';

const Navigation: React.FC = () => {
  const navItems = [
    { to: '/', icon: Home, label: 'Home' },
    { to: '/discover', icon: Compass, label: 'Discover' },
    { to: '/match', icon: Heart, label: 'Match' },
    { to: '/profile', icon: User, label: 'Profile' },
    { to: '/settings', icon: Settings, label: 'Settings' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-700 z-50">
      <div className="flex justify-around items-center py-2 px-4 max-w-md mx-auto">
        {navItems.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 hover:bg-purple-50 dark:hover:bg-purple-900/20 group",
                isActive && "bg-purple-100 dark:bg-purple-900/30"
              )
            }
          >
            {({ isActive }) => (
              <>
                <Icon
                  className={cn(
                    "w-6 h-6 transition-colors duration-200 group-hover:text-purple-600",
                    isActive ? "text-purple-600" : "text-gray-600 dark:text-gray-400"
                  )}
                />
                <span
                  className={cn(
                    "text-xs mt-1 transition-colors duration-200 group-hover:text-purple-600",
                    isActive ? "text-purple-600 font-medium" : "text-gray-600 dark:text-gray-400"
                  )}
                >
                  {label}
                </span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navigation;