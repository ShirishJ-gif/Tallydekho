import React from 'react';
import {FlatList, TouchableOpacity, Text, StyleSheet} from 'react-native';
import {allItems} from '../../utils/Constants';

const SearchDropdown = ({searchQuery}) => {
  const filteredItems = searchQuery
    ? allItems.filter(item =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()),
      )
    : [];

  return (
    <FlatList
      data={filteredItems}
      keyExtractor={item => item.id}
      style={styles.dropdown}
      renderItem={({item}) => (
        <TouchableOpacity style={styles.dropdownItem}>
          <Text style={styles.dropdownText}>{item.name}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  dropdown: {backgroundColor: '#fff'},
  dropdownItem: {padding: 12, borderBottomWidth: 1, borderColor: '#eee'},
  dropdownText: {fontSize: 16, color: '#333'},
});

export default SearchDropdown;
