import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../utils/Colors';

const DefaultUoMSettings = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [selectedUoMs, setSelectedUoMs] = useState(['Pieces', 'Meters']);

  const availableUoMs = [
    'Pieces',
    'Meters',
    'Liters',
    'Grams',
    'Boxes',
    'Units',
  ];

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const addUoM = uom => {
    if (!selectedUoMs.includes(uom)) {
      setSelectedUoMs([...selectedUoMs, uom]);
    }
    setIsDropdownOpen(false);
  };

  const removeUoM = uomToRemove => {
    setSelectedUoMs(selectedUoMs.filter(uom => uom !== uomToRemove));
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpanded}>
        <Text style={styles.headerTitle}>Default UoM</Text>
        <Feather
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#8F939E"
        />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          <View style={styles.chipContainer}>
            {selectedUoMs.map((uom, index) => (
              <View key={index} style={styles.chip}>
                <Text style={styles.chipText}>{uom}</Text>
                <TouchableOpacity
                  style={styles.chipRemove}
                  onPress={() => removeUoM(uom)}>
                  <Feather name="x" size={12} color="#1A1A1A" />
                </TouchableOpacity>
              </View>
            ))}
          </View>

          <TouchableOpacity
            style={styles.dropdownButton}
            onPress={toggleDropdown}>
            <Text style={styles.dropdownText}>Add UoM</Text>
            <Feather
              name={isDropdownOpen ? 'chevron-up' : 'chevron-down'}
              size={16}
              color="#8F939E"
            />
          </TouchableOpacity>

          {isDropdownOpen && (
            <View style={styles.dropdownOptions}>
              {availableUoMs
                .filter(uom => !selectedUoMs.includes(uom))
                .map((uom, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.dropdownOption}
                    onPress={() => addUoM(uom)}>
                    <Text style={styles.dropdownOptionText}>{uom}</Text>
                  </TouchableOpacity>
                ))}
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.border,
    marginBottom: 16,
    overflow: 'hidden',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 16,
    backgroundColor: '#F8F9FA',
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1A1A1A',
  },
  content: {
    padding: 16,
    gap: 16,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F0F4F9',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 6,
  },
  chipText: {
    fontSize: 12,
    color: '#1A1A1A',
  },
  chipRemove: {
    padding: 2,
  },
  dropdownButton: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#F8F9FA',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  dropdownText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
  dropdownOptions: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    maxHeight: 150,
    overflow: 'hidden',
  },
  dropdownOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: '#F0F2F9',
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
});

export default DefaultUoMSettings;
