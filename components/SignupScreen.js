
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function SignupScreen({ onLogin }) {

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('Donor');

  const signup = () => {
    if (name === '' || email === '' || password === '') {
      Alert.alert('Error', 'Please fill all fields');
    } else {
      Alert.alert('Success', 'Account created successfully!');
      onLogin();
    }
  };

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>ReShare</Text>
      <Text style={styles.tagline}>Share More. Waste Less.</Text>

      <Text style={styles.heading}>Create Account</Text>
      <Text style={styles.subtitle}>Join the ReShare community</Text>

      <Text style={styles.label}>Full Name</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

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
        placeholder="Create a password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry={true}
      />

      <Text style={styles.label}>Select Your Role</Text>

      <View style={styles.roleRow}>

        <TouchableOpacity
          style={[
            styles.roleButton,
            role === 'Donor' && styles.selectedRole
          ]}
          onPress={() => setRole('Donor')}
        >
          <Text style={[
            styles.roleText,
            role === 'Donor' && styles.selectedText
          ]}>
            Donor
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.roleButton,
            role === 'Recipient' && styles.selectedRole
          ]}
          onPress={() => setRole('Recipient')}
        >
          <Text style={[
            styles.roleText,
            role === 'Recipient' && styles.selectedText
          ]}>
            Recipient
          </Text>
        </TouchableOpacity>

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={signup}
      >
        <Text style={styles.buttonText}>Create Account</Text>
      </TouchableOpacity>

      <View style={styles.row}>
        <Text>Already have an account? </Text>

        <Text style={styles.link} onPress={onLogin}>
          Login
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
    marginBottom: 25
  },

  heading: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#287A50'
  },

  subtitle: {
    color: '#777',
    marginBottom: 20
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
    padding: 12,
    marginBottom: 13
  },

  roleRow: {
    flexDirection: 'row',
    marginBottom: 18
  },

  roleButton: {
    flex: 1,
    padding: 12,
    borderWidth: 1,
    borderColor: '#287A50',
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8
  },

  selectedRole: {
    backgroundColor: '#287A50'
  },

  roleText: {
    color: '#287A50',
    fontWeight: 'bold'
  },

  selectedText: {
    color: 'white'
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
    marginTop: 20
  },

  link: {
    color: '#287A50',
    fontWeight: 'bold'
  }

});
