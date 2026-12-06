
import React from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView
} from 'react-native';

export default function MyActivityScreen({ onBack }) {

  return (
    <ScrollView style={styles.container}>

      <Text style={styles.heading}>My Activity</Text>
      <Text style={styles.subtitle}>
        Track your donations and requests
      </Text>

      <Text style={styles.sectionTitle}>My Donations</Text>

      <View style={styles.card}>
        <Text style={styles.itemName}>School Books</Text>
        <Text style={styles.detail}>Category: Books</Text>
        <Text style={styles.detail}>Status: Available</Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.itemName}>Winter Clothes</Text>
        <Text style={styles.detail}>Category: Clothes</Text>
        <Text style={styles.detail}>Status: Request Received</Text>
      </View>

      <Text style={styles.sectionTitle}>Received Requests</Text>

      <View style={styles.card}>
        <Text style={styles.itemName}>School Books</Text>
        <Text style={styles.detail}>Requested by: Ahmed</Text>
        <Text style={styles.status}>Status: Pending</Text>
      </View>

      <Text style={styles.sectionTitle}>Requested Items</Text>

      <View style={styles.card}>
        <Text style={styles.itemName}>Study Table</Text>
        <Text style={styles.detail}>Donor: Ali</Text>
        <Text style={styles.status}>Request Status: Approved</Text>
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={onBack}
      >
        <Text style={styles.buttonText}>Back to Home</Text>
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

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#287A50',
    marginTop: 15,
    marginBottom: 10
  },

  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e5e5'
  },

  itemName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 7
  },

  detail: {
    color: '#666',
    marginBottom: 5
  },

  status: {
    color: '#287A50',
    fontWeight: 'bold',
    marginTop: 3
  },

  button: {
    backgroundColor: '#287A50',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 20,
    marginBottom: 30
  },

  buttonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: 'bold'
  }

});
