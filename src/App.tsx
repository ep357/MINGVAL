import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Navigation from './components/Navigation';
import HomePage from './screens/HomePage';
import DiscoverPage from './screens/DiscoverPage';
import MatchPage from './screens/MatchPage';
import PartnerDetailPage from './screens/PartnerDetailPage';
import ProfilePage from './screens/ProfilePage';
import SettingsPage from './screens/SettingsPage';

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/discover" element={<DiscoverPage />} />
          <Route path="/match" element={<MatchPage />} />
          <Route path="/partner/:id" element={<PartnerDetailPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/settings" element={<SettingsPage />} />
        </Routes>
        <Navigation />
      </div>
    </ThemeProvider>
  );
};

export default App;