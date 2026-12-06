
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView
} from 'react-native';

export default function AddDonationScreen({ onBack }) {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [condition, setCondition] = useState('');
  const [location, setLocation] = useState('');

  const submitDonation = () => {

    if (
      title === '' ||
      description === '' ||
      category === '' ||
      condition === '' ||
      location === ''
    ) {
      Alert.alert('Error', 'Please fill all fields');
      return;
    }

    Alert.alert(
      'Success',
      'Your donation has been added successfully!',
      [
        {
          text: 'OK',
          onPress: onBack
        }
      ]
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.heading}>Add Donation</Text>
      <Text style={styles.subtitle}>
        Share an item with someone in need
      </Text>

      <Text style={styles.label}>Item Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter item name"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Describe your donation"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Category</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Books, Clothes, Furniture"
        value={category}
        onChangeText={setCategory}
      />

      <Text style={styles.label}>Condition</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. Good, Very Good"
        value={condition}
        onChangeText={setCondition}
      />

      <Text style={styles.label}>Pickup Location</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter your area"
        value={location}
        onChangeText={setLocation}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={submitDonation}
      >
        <Text style={styles.buttonText}>Submit Donation</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.backButton}
        onPress={onBack}
      >
        <Text style={styles.backText}>Back to Home</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8F4',
    padding: 22
  },

  heading: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#287A50',
    marginTop: 35
  },

  subtitle: {
    color: '#777',
    marginBottom: 25,
    marginTop: 5
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 7,
    color: '#333'
  },

  input: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 13,
    marginBottom: 18
  },

  textArea: {
    height: 90,
    textAlignVertical: 'top'
  },

  button: {
    backgroundColor: '#287A50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 5
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  },

  backButton: {
    alignItems: 'center',
    marginVertical: 20
  },

  backText: {
    color: '#287A50',
    fontWeight: 'bold'
  }

});
