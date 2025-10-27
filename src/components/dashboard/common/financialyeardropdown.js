import React, {useState} from 'react';
import {View, Text, TouchableOpacity, FlatList, StyleSheet} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../utils/Colors';

const FinancialYearDropdown = () => {
  const financialYears = [
    {id: '1', name: 'FY 2023-2024'},
    {id: '2', name: 'FY 2024-2025'},
    {id: '3', name: 'FY 2025-2026'},
  ];

  const [fyDropdownVisible, setFyDropdownVisible] = useState(false);
  const [selectedFY, setSelectedFY] = useState(financialYears[2]);

  const toggleFYDropdown = () => setFyDropdownVisible(!fyDropdownVisible);

  const selectFY = fy => {
    setSelectedFY(fy);
    setFyDropdownVisible(false);
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.fyContainer}>
        <TouchableOpacity onPress={toggleFYDropdown} style={styles.fyWrapper}>
          {/* calendar icon */}
          <Feather
            name="calendar"
            size={14}
            color={Colors.black}
            style={{marginRight: 6}}
          />
          {/* selected year */}
          <Text style={styles.fyText}>
            {selectedFY.name.replace('FY ', '')}
          </Text>
          {/* chevron */}
          <Feather
            name={fyDropdownVisible ? 'chevron-up' : 'chevron-down'}
            size={16}
            color="#898E9A"
            style={{marginLeft: 6}}
          />
        </TouchableOpacity>

        {fyDropdownVisible && (
          <View style={styles.dropdown}>
            <FlatList
              data={financialYears}
              scrollEnabled={false}
              keyExtractor={item => item.id}
              renderItem={({item}) => (
                <TouchableOpacity
                  style={styles.dropdownItem}
                  onPress={() => selectFY(item)}>
                  <Text
                    style={[
                      styles.dropdownText,
                      item.id === selectedFY.id && {fontWeight: 'bold'},
                    ]}
                    numberOfLines={1}
                    ellipsizeMode="tail">
                    {item.name.replace('FY ', '')}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    alignSelf: 'flex-end', // keep it at the right end inside a row
  },
  fyContainer: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    backgroundColor: Colors.white,
  },
  fyWrapper: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  fyText: {
    fontSize: 12,
    fontWeight: '800',
    color: Colors.black,
  },
  dropdown: {
    position: 'absolute',
    top: 35,
    right: 0,
    backgroundColor: Colors.white,
    borderRadius: 8,
    paddingVertical: 5,
    zIndex: 10,
    elevation: 5,
  },
  dropdownItem: {
    paddingVertical: 10,
    paddingHorizontal: 12,
  },
  dropdownText: {
    fontSize: 14,
    color: Colors.black,
  },
});

export default FinancialYearDropdown;
