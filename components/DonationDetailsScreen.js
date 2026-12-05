
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function DonationDetailsScreen({
  donation,
  onBack
}) {

  const requestItem = () => {
    Alert.alert(
      'Request Submitted',
      'Your donation request has been submitted successfully!'
    );
  };

  return (
    <View style={styles.container}>

      <TouchableOpacity onPress={onBack}>
        <Text style={styles.back}>← Back to Donations</Text>
      </TouchableOpacity>

      <Text style={styles.logo}>ReShare</Text>

      <Text style={styles.heading}>Donation Details</Text>

      <View style={styles.card}>

        <Text style={styles.itemName}>
          {donation.name}
        </Text>

        <Text style={styles.label}>Description</Text>
        <Text style={styles.value}>
          {donation.description}
        </Text>

        <Text style={styles.label}>Category</Text>
        <Text style={styles.value}>
          {donation.category}
        </Text>

        <Text style={styles.label}>Condition</Text>
        <Text style={styles.value}>
          {donation.condition}
        </Text>

        <Text style={styles.label}>Donor Name</Text>
        <Text style={styles.value}>
          {donation.donor}
        </Text>

        <Text style={styles.label}>Pickup Area</Text>
        <Text style={styles.value}>
          {donation.area}
        </Text>

      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={requestItem}
      >
        <Text style={styles.buttonText}>Request Item</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8F4',
    padding: 25,
    paddingTop: 50
  },

  back: {
    color: '#287A50',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 25
  },

  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#287A50'
  },

  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    marginVertical: 20
  },

  card: {
    backgroundColor: 'white',
    padding: 20,
    borderRadius: 10,
    elevation: 2
  },

  itemName: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#287A50',
    marginBottom: 20
  },

  label: {
    fontWeight: 'bold',
    color: '#333',
    marginTop: 12,
    marginBottom: 5
  },

  value: {
    color: '#666',
    fontSize: 15
  },

  button: {
    backgroundColor: '#287A50',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 25
  },

  buttonText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 16
  }

});
