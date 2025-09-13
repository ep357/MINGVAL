import React, { useState } from 'react';
import { Moon, Sun, HelpCircle, Shield, Info, LogOut, Trash2, ChevronRight, Mail } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useTheme } from '../context/ThemeContext';

const SettingsPage: React.FC = () => {
  const { isDark, toggleTheme } = useTheme();
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showSignOutConfirm, setShowSignOutConfirm] = useState(false);

  const handleSignOut = () => {
    // Handle sign out logic
    console.log('Signing out...');
    setShowSignOutConfirm(false);
  };

  const handleDeleteAccount = () => {
    // Handle account deletion logic
    console.log('Deleting account...');
    setShowDeleteConfirm(false);
  };

  const settingsItems = [
    {
      title: 'Theme',
      description: isDark ? 'Dark mode' : 'Light mode',
      icon: isDark ? Moon : Sun,
      action: toggleTheme,
      showChevron: false
    },
    {
      title: 'Support',
      description: 'Contact us for help',
      icon: Mail,
      action: () => window.open('mailto:support@mingval.com'),
      showChevron: true
    },
    {
      title: 'Community Guidelines',
      description: 'Rules and guidelines',
      icon: Shield,
      action: () => {},
      showChevron: true
    },
    {
      title: 'About the App',
      description: 'Learn more about Mingval',
      icon: Info,
      action: () => {},
      showChevron: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 pb-20">
      <div className="max-w-md mx-auto bg-white dark:bg-gray-800 min-h-screen">
        {/* Header */}
        <div className="p-4 bg-white dark:bg-gray-800 sticky top-0 z-10 border-b border-gray-200 dark:border-gray-700">
          <h1 className="text-2xl font-black text-purple-600">Settings</h1>
        </div>

        <div className="p-4 overflow-y-auto">
          {/* Settings Items */}
          <div className="space-y-3 mb-8">
            {settingsItems.map((item, index) => (
              <Card key={index} className="cursor-pointer hover:shadow-md transition-shadow">
                <CardContent className="p-4" onClick={item.action}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                        <item.icon className="w-5 h-5 text-purple-600" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-800 dark:text-white">
                          {item.title}
                        </h3>
                        <p className="text-sm text-gray-600 dark:text-gray-300">
                          {item.description}
                        </p>
                      </div>
                    </div>
                    {item.showChevron && (
                      <ChevronRight className="w-5 h-5 text-gray-400" />
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Account Actions */}
          <div className="space-y-3">
            <h2 className="text-lg font-bold text-gray-800 dark:text-white mb-3">Account</h2>
            
            {/* Sign Out */}
            <Card className="cursor-pointer hover:shadow-md transition-shadow">
              <CardContent className="p-4" onClick={() => setShowSignOutConfirm(true)}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-orange-100 dark:bg-orange-900/30 rounded-lg">
                    <LogOut className="w-5 h-5 text-orange-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-800 dark:text-white">Sign Out</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Sign out of your account
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Delete Account */}
            <Card className="cursor-pointer hover:shadow-md transition-shadow border-red-200 dark:border-red-800">
              <CardContent className="p-4" onClick={() => setShowDeleteConfirm(true)}>
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-100 dark:bg-red-900/30 rounded-lg">
                    <Trash2 className="w-5 h-5 text-red-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-red-600">Delete Account</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-300">
                      Permanently delete your account
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* App Info */}
          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-2">
              Mingval - Festival Social Matching
            </p>
            <p className="text-xs text-gray-400 dark:text-gray-500">
              Version 1.0.0
            </p>
          </div>
        </div>

        {/* Sign Out Confirmation Modal */}
        {showSignOutConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-sm">
              <CardContent className="p-6 text-center">
                <LogOut className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                  Sign Out
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  Are you sure you want to sign out of your account?
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowSignOutConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-orange-600 hover:bg-orange-700"
                    onClick={handleSignOut}
                  >
                    Sign Out
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* Delete Account Confirmation Modal */}
        {showDeleteConfirm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-sm">
              <CardContent className="p-6 text-center">
                <Trash2 className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <h3 className="text-lg font-bold text-gray-800 dark:text-white mb-2">
                  Delete Account
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-6">
                  This action cannot be undone. All your data will be permanently deleted.
                </p>
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="flex-1"
                    onClick={() => setShowDeleteConfirm(false)}
                  >
                    Cancel
                  </Button>
                  <Button
                    className="flex-1 bg-red-600 hover:bg-red-700"
                    onClick={handleDeleteAccount}
                  >
                    Delete
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default SettingsPage;