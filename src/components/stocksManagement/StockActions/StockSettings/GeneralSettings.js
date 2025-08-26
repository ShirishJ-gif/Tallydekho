import React, {useState} from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import Feather from 'react-native-vector-icons/Feather';
import Colors from '../../../../utils/Colors';

const GeneralSettings = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [globalReorderBuffer, setGlobalReorderBuffer] = useState('7');
  const [autoArchiveDays, setAutoArchiveDays] = useState('24');
  const [autoArchiveMonths, setAutoArchiveMonths] = useState('24');
  const [defaultUoM, setDefaultUoM] = useState(['Block JBL', 'Kilogram']);
  const [isUoMDropdownOpen, setIsUoMDropdownOpen] = useState(false);

  const toggleExpanded = () => {
    setIsExpanded(!isExpanded);
  };

  const toggleUoMDropdown = () => {
    setIsUoMDropdownOpen(!isUoMDropdownOpen);
  };

  const addUoM = uom => {
    if (!defaultUoM.includes(uom)) {
      setDefaultUoM([...defaultUoM, uom]);
    }
    setIsUoMDropdownOpen(false);
  };

  const removeUoM = uomToRemove => {
    setDefaultUoM(defaultUoM.filter(uom => uom !== uomToRemove));
  };

  const availableUoM = [
    'Pieces',
    'Meters',
    'Liters',
    'Grams',
    'Boxes',
    'Units',
  ];

  return (
    <View style={styles.container}>
      <TouchableOpacity style={styles.header} onPress={toggleExpanded}>
        <View style={styles.headerLeft}>
          <View style={styles.iconContainer}>
            <Feather name="settings" size={20} color="#6F7C97" />
          </View>
          <Text style={styles.headerTitle}>General</Text>
        </View>
        <Feather
          name={isExpanded ? 'chevron-up' : 'chevron-down'}
          size={20}
          color="#8F939E"
        />
      </TouchableOpacity>

      {isExpanded && (
        <View style={styles.content}>
          <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Global Reorder Buffer</Text>
              <View style={styles.combinedInput}>
                <TextInput
                  style={styles.numberInput}
                  value={globalReorderBuffer}
                  onChangeText={setGlobalReorderBuffer}
                  keyboardType="numeric"
                  placeholder="7"
                />
                <Text style={styles.unitText}>Days</Text>
              </View>
            </View>

            <View style={styles.inputGroup}>
              <Text style={styles.label}>Auto-archive ledger after</Text>
              <View style={styles.combinedInput}>
                <TextInput
                  style={styles.numberInput}
                  value={autoArchiveDays}
                  onChangeText={setAutoArchiveDays}
                  keyboardType="numeric"
                  placeholder="24"
                />
                <Text style={styles.unitText}>Months</Text>
              </View>
            </View>
          </View>

          {/* <View style={styles.row}>
            <View style={styles.inputGroup}>
              <Text style={styles.label}>Auto-archive ledger after</Text>
              <View style={styles.combinedInput}>
                <TextInput
                  style={styles.numberInput}
                  value={autoArchiveMonths}
                  onChangeText={setAutoArchiveMonths}
                  keyboardType="numeric"
                  placeholder="24"
                />
                <Text style={styles.unitText}>Months</Text>
              </View>
            </View>
          </View> */}

          <View style={styles.uomSection}>
            <Text style={styles.label}>Default UoM</Text>
            <View style={styles.chipBox}>
              <View style={styles.chipContainer}>
                {defaultUoM.map((uom, index) => (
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
                onPress={toggleUoMDropdown}>
                <Text style={styles.dropdownText}>Add UoM</Text>
                <Feather name="chevron-down" size={16} color="#8F939E" />
              </TouchableOpacity>
            </View>
            {isUoMDropdownOpen && (
              <View style={styles.dropdownOptions}>
                {availableUoM
                  .filter(uom => !defaultUoM.includes(uom))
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
    padding: 12,
    backgroundColor: '#fff',
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
    justifyContent: 'center',
    alignItems: 'center',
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
  row: {
    flexDirection: 'row',
    gap: 16,
  },
  inputGroup: {
    flex: 1,
  },
  label: {
    fontSize: 12,
    fontWeight: '400',
    color: '#8F939E',
    marginBottom: 8,
  },
  combinedInput: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: '#FFFFFF',
  },
  numberInput: {
    flex: 1,
    fontSize: 14,
    color: '#1A1A1A',
    padding: 0,
  },
  unitText: {
    fontSize: 14,
    color: '#8F939E',
    marginLeft: 8,
    paddingLeft: 8,
    borderLeftWidth: 1,
    borderLeftColor: Colors.border,
  },
  uomSection: {
    marginTop: 8,
  },
  chipBox: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 6,
    padding: 12,
  },
  chipContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 12,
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
    backgroundColor: '#fff',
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
    maxHeight: 550,
    overflow: 'hidden',
    marginTop: 4,
  },
  dropdownOption: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  dropdownOptionText: {
    fontSize: 14,
    color: '#1A1A1A',
  },
});

export default GeneralSettings;
