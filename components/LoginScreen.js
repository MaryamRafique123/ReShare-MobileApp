import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function LoginScreen({ onSignup, onLogin })  {

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  
   

  const login = () => {
  if (email === '' || password === '') {
    Alert.alert('Error', 'Please enter email and password');
  } else {
    Alert.alert('Test', 'Login button is working!');
    onLogin();
  }

};
  return (
    <View style={styles.container}>

      <Text style={styles.logo}>ReShare</Text>
      <Text style={styles.tagline}>Share More. Waste Less.</Text>

      <Text style={styles.heading}>Welcome Back!</Text>
      <Text style={styles.subtitle}>Login to your account</Text>

      <Text style={styles.label}>Email Address</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <Text style={styles.label}>Password</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={login}
      >
        <Text style={styles.buttonText}>Login</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <Text>Don't have an account? </Text>

        <Text style={styles.link} onPress={onSignup}>
          Sign Up
        </Text>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 25,
    backgroundColor: '#F5F8F4'
  },

  logo: {
    fontSize: 35,
    fontWeight: 'bold',
    color: '#287A50',
    textAlign: 'center'
  },

  tagline: {
    textAlign: 'center',
    color: '#777',
    marginBottom: 40
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#287A50'
  },

  subtitle: {
    color: '#777',
    marginBottom: 25
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 7
  },

  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 13,
    marginBottom: 18
  },

  button: {
    backgroundColor: '#287A50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center'
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginTop: 25
  },

  link: {
    color: '#287A50',
    fontWeight: 'bold'
  }

});
