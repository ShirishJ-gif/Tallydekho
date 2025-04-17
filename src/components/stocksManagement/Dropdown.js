import React, {useState} from 'react';
import {View, Text, TouchableOpacity, ScrollView} from 'react-native';
import Ionicons from 'react-native-vector-icons/Ionicons';
import Colors from '../../utils/Colors';

const DropdownButton = ({title}) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <TouchableOpacity
      style={{
        flexDirection: 'row',
        alignItems: 'center',
        paddingHorizontal: 6,
        paddingVertical: 8,
        borderRadius: 8,
        backgroundColor: Colors.white,
        marginRight: 8,
      }}
      onPress={() => setIsOpen(!isOpen)}>
      <Text style={{color: Colors.secondaryText, marginRight: 4}}>{title}</Text>
      <Ionicons name="chevron-down" size={16} color="#A0A3B1" />
    </TouchableOpacity>
  );
};

const FilterBar = () => {
  return (
    <ScrollView style={{flex: 1}} nestedScrollEnabled={true}>
      <ScrollView
        horizontal={true}
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{padding: 10}}>
        <DropdownButton title="Category" />
        <DropdownButton title="Warehouse Location" />
        <DropdownButton title="Low stock" />
        <DropdownButton title="Availability" />
        <DropdownButton title="Supplier" />
        <DropdownButton title="Brand" />
      </ScrollView>
    </ScrollView>
  );
};

export default FilterBar;
