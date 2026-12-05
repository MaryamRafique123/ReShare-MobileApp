
import React, { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet
} from 'react-native';

const donations = [
  {
    id: '1',
    name: 'School Books',
    description: 'Good condition school books for students.',
    category: 'Books',
    condition: 'Good',
    donor: 'Ali',
    area: 'Johar Town'
  },
  {
    id: '2',
    name: 'Winter Clothes',
    description: 'Clean and warm clothes for someone in need.',
    category: 'Clothes',
    condition: 'Very Good',
    donor: 'Sara',
    area: 'Model Town'
  },
  {
    id: '3',
    name: 'Study Table',
    description: 'A wooden study table in usable condition.',
    category: 'Furniture',
    condition: 'Good',
    donor: 'Ahmed',
    area: 'Garden Town'
  },
  {
    id: '4',
    name: 'Kitchen Items',
    description: 'Reusable kitchen utensils.',
    category: 'Household',
    condition: 'Good',
    donor: 'Ayesha',
    area: 'Township'
  }
];

export default function HomeScreen({
  onSelectDonation,
  onAddDonation,
  onActivity
}) {

  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');

  const categories = [
    'All',
    'Books',
    'Clothes',
    'Furniture',
    'Household'
  ];

  const filteredDonations = donations.filter(item => {
    const matchesSearch = item.name
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesCategory =
      category === 'All' || item.category === category;

    return matchesSearch && matchesCategory;
  });

  const renderDonation = ({ item }) => (
    <TouchableOpacity
      style={styles.card}
      onPress={() => onSelectDonation(item)}
    >
      <Text style={styles.itemName}>{item.name}</Text>

      <Text style={styles.itemInfo}>
        Category: {item.category}
      </Text>

      <Text style={styles.itemInfo}>
        Condition: {item.condition}
      </Text>

      <Text style={styles.itemInfo}>
        Pickup Area: {item.area}
      </Text>

      <Text style={styles.viewText}>View Details →</Text>
    </TouchableOpacity>
  );

  return (
    <View style={styles.container}>

      <Text style={styles.logo}>ReShare</Text>
      <Text style={styles.heading}>Browse Donations</Text>

      <TextInput
        style={styles.search}
        placeholder="Search donations..."
        value={search}
        onChangeText={setSearch}
      />

      <Text style={styles.label}>Categories</Text>

      <View style={styles.categoryRow}>
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.categoryButton,
              category === item && styles.selectedCategory
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.selectedText
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <FlatList
        data={filteredDonations}
        renderItem={renderDonation}
        keyExtractor={item => item.id}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            No donations available.
          </Text>
        }
      />

      <View style={styles.navigation}>
        <TouchableOpacity
          style={styles.navButton}
          onPress={onAddDonation}
        >
          <Text style={styles.navText}>Add Donation</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={onActivity}
        >
          <Text style={styles.navText}>My Activity</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F5F8F4',
    padding: 20,
    paddingTop: 45
  },

  logo: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#287A50'
  },

  heading: {
    fontSize: 22,
    fontWeight: 'bold',
    marginVertical: 15,
    color: '#333'
  },

  search: {
    backgroundColor: 'white',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15
  },

  label: {
    fontWeight: 'bold',
    marginBottom: 10
  },

  categoryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 12
  },

  categoryButton: {
    padding: 9,
    borderWidth: 1,
    borderColor: '#287A50',
    borderRadius: 7,
    marginRight: 7,
    marginBottom: 7
  },

  selectedCategory: {
    backgroundColor: '#287A50'
  },

  categoryText: {
    color: '#287A50'
  },

  selectedText: {
    color: 'white'
  },

  card: {
    backgroundColor: 'white',
    padding: 16,
    borderRadius: 10,
    marginBottom: 12,
    elevation: 2
  },

  itemName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#287A50',
    marginBottom: 8
  },

  itemInfo: {
    color: '#555',
    marginBottom: 5
  },

  viewText: {
    color: '#287A50',
    fontWeight: 'bold',
    marginTop: 8
  },

  emptyText: {
    textAlign: 'center',
    marginTop: 25,
    color: '#777'
  },

  navigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 10
  },

  navButton: {
    backgroundColor: '#287A50',
    padding: 12,
    borderRadius: 8,
    flex: 1,
    marginHorizontal: 4,
    alignItems: 'center'
  },

  navText: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 12
  }

});
