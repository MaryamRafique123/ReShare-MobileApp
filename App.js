
import React, { useState } from 'react';

import LoginScreen from './components/LoginScreen';
import SignupScreen from './components/SignupScreen';

export default function App() {

  const [screen, setScreen] = useState('login');

  if (screen === 'login') {
    return (
      <LoginScreen
        onSignup={() => setScreen('signup')}
      />
    );
  }

  return (
    <SignupScreen
      onLogin={() => setScreen('login')}
    />
  );
}
