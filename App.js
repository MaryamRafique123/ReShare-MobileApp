
import React, { useState } from 'react';
import { Alert } from 'react-native';

import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';
import HomeScreen from './components/HomeScreen';
import DonationDetailsScreen from './components/DonationDetailsScreen';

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
        onAddDonation={() => {
          Alert.alert('Coming Soon', 'Add Donation screen is not connected yet.');
        }}
        onActivity={() => {
          Alert.alert('Coming Soon', 'My Activity screen is not connected yet.');
        }}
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

  return null;
}
