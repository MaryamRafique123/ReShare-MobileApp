
import React, { useState } from 'react';

import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import HomeScreen from './components/HomeScreen';
import DonationDetailsScreen from './components/DonationDetailsScreen';
import AddDonationScreen from './components/AddDonationScreen';
import MyActivityScreen from './components/MyActivityScreen';

export default function App() {

  const [screen, setScreen] = useState('login');
  const [selectedDonation, setSelectedDonation] = useState(null);

  // Login Screen
  if (screen === 'login') {
    return (
      <LoginScreen
        onSignup={() => setScreen('signup')}
        onLogin={() => setScreen('home')}
      />
    );
  }

  // Signup Screen
  if (screen === 'signup') {
    return (
      <SignupScreen
        onLogin={() => setScreen('login')}
      />
    );
  }

  // Home Screen
  if (screen === 'home') {
    return (
      <HomeScreen
        onSelectDonation={(item) => {
          setSelectedDonation(item);
          setScreen('details');
        }}
        onAddDonation={() => setScreen('addDonation')}
        onActivity={() => setScreen('activity')}
      />
    );
  }

  // Donation Details Screen
  if (screen === 'details') {
    return (
      <DonationDetailsScreen
        donation={selectedDonation}
        onBack={() => setScreen('home')}
      />
    );
  }

  // Add Donation Screen
  if (screen === 'addDonation') {
    return (
      <AddDonationScreen
        onBack={() => setScreen('home')}
      />
    );
  }

  // My Activity Screen
  if (screen === 'activity') {
    return (
      <MyActivityScreen
        onBack={() => setScreen('home')}
      />
    );
  }

  return null;
}
