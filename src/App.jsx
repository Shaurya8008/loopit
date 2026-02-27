import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ClerkProvider } from '@clerk/clerk-react';
import { DataProvider } from './context/DataContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import { ToastProvider } from './context/ToastContext';
import { AuthProvider, useAuth } from './context/AuthContext';

import Navbar from './components/Navbar';
import SpiralBackground from './components/SpiralBackground';
import ProtectedRoute from './components/ProtectedRoute';
import Landing from './pages/Landing';
import LoginPage from './pages/Auth/LoginPage';
import SignUpPage from './pages/Auth/SignUpPage';
import RoleSelect from './pages/Auth/RoleSelect';
import ProfilePage from './pages/Profile/ProfilePage';
import ListWaste from './pages/Seller/ListWaste';
import MyListings from './pages/Seller/MyListings';
import WasteFeed from './pages/Recycler/WasteFeed';
import MyPickups from './pages/Recycler/MyPickups';
import CreateProduct from './pages/Recycler/CreateProduct';
import Marketplace from './pages/Marketplace';
import NGOPanel from './pages/NGOPanel';
import ImpactDashboard from './pages/ImpactDashboard';
import CarbonCredits from './pages/CarbonCredits';
import CorporatePartners from './pages/CorporatePartners';
import TrackWaste from './pages/TrackWaste';

const CLERK_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

function AppContent() {
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen font-sans relative transition-colors duration-300 ${isDark ? 'bg-[#0a0a0a] text-white selection:bg-teal-500/30 selection:text-teal-100' : 'bg-stone-50 text-stone-900 selection:bg-emerald-100 selection:text-emerald-900'}`}>
      <SpiralBackground
        totalDots={350} dotRadius={1.2} duration={5}
        dotColor={isDark ? '#16a34a' : '#d1fae5'}
        minOpacity={isDark ? 0.06 : 0.3}
        maxOpacity={isDark ? 0.18 : 0.6}
        className="!fixed z-0"
      />
      <div className="relative z-10">
        <Navbar />
        <main className="max-w-7xl mx-auto py-8 px-4 md:px-6">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Landing />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/role-select" element={<RoleSelect />} />
            <Route path="/marketplace" element={<Marketplace />} />
            <Route path="/impact" element={<ImpactDashboard />} />
            <Route path="/partners" element={<CorporatePartners />} />
            <Route path="/track" element={<TrackWaste />} />
            <Route path="/track/:code" element={<TrackWaste />} />

            {/* Protected Routes */}
            <Route path="/profile" element={<ProtectedRoute><ProfilePage /></ProtectedRoute>} />
            <Route path="/carbon-credits" element={<ProtectedRoute><CarbonCredits /></ProtectedRoute>} />

            {/* Seller Routes */}
            <Route path="/seller/list" element={<ProtectedRoute allowedRoles={['seller']}><ListWaste /></ProtectedRoute>} />
            <Route path="/seller/listings" element={<ProtectedRoute allowedRoles={['seller']}><MyListings /></ProtectedRoute>} />

            {/* Recycler Routes */}
            <Route path="/recycler/feed" element={<ProtectedRoute allowedRoles={['recycler']}><WasteFeed /></ProtectedRoute>} />
            <Route path="/recycler/pickups" element={<ProtectedRoute allowedRoles={['recycler']}><MyPickups /></ProtectedRoute>} />
            <Route path="/recycler/create" element={<ProtectedRoute allowedRoles={['recycler']}><CreateProduct /></ProtectedRoute>} />

            {/* NGO Routes */}
            <Route path="/ngo" element={<ProtectedRoute allowedRoles={['ngo']}><NGOPanel /></ProtectedRoute>} />

            {/* Catch-all */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
    </div>
  );
}

function App() {
  return (
    <ClerkProvider publishableKey={CLERK_KEY} afterSignOutUrl="/">
      <ThemeProvider>
        <ToastProvider>
          <AuthProvider>
            <DataProvider>
              <Router>
                <AppContent />
              </Router>
            </DataProvider>
          </AuthProvider>
        </ToastProvider>
      </ThemeProvider>
    </ClerkProvider>
  );
}

export default App;
